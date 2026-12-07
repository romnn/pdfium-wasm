//! Measures what the criterion bench (`benches/pages.rs`) cannot, and compares pdfium-wasm's
//! output with native pdfium's (pdfium-embed).
//!
//! bench memory <out.jsonl> <pdf>...         peak linear memory of an instance per document
//! bench startup <out.jsonl> <runs>          module compile, cache load and per-request open
//! bench compare <out.jsonl> <diffs> <pdf>... text equality and pixel differences per page
//! bench parallel <threads> <pdf> [round]     pages rendered per second: native in-process,
//!                                            native in a process per request, and wasm
//! bench native-render <pdf>                  renders page 1 natively, for the hostile files

use color_eyre::eyre::{self, OptionExt as _, WrapErr as _};
use pdfium_wasm::{Limits, Sandbox};
use serde_json::json;
use std::io::Write as _;
use std::path::Path;
use std::time::{Duration, Instant};

/// What code-review asks of pdfium: 144 DPI within a 2048-pixel edge, 100k characters a page.
const DPI: u16 = 144;
const MAX_EDGE: u32 = 2048;
const MAX_PAGE_CHARS: usize = 100_000;
/// Pages sampled evenly from longer documents.
const TEXT_PAGES: u32 = 200;
const RENDER_PAGES: u32 = 20;

const USAGE: &str = "usage: bench memory|startup|compare|parallel|native-render ...";

fn main() -> eyre::Result<()> {
    color_eyre::install()?;
    let args: Vec<String> = std::env::args().skip(1).collect();
    let arg = |index: usize| args.get(index).ok_or_eyre(USAGE);
    match args.first().map(String::as_str) {
        Some("memory") => memory(Path::new(arg(1)?), args.get(2..).unwrap_or_default()),
        Some("startup") => startup(Path::new(arg(1)?), arg(2)?.parse()?),
        Some("startup-once") => startup_once(),
        Some("compare") => compare(
            Path::new(arg(1)?),
            Path::new(arg(2)?),
            args.get(3..).unwrap_or_default(),
        ),
        Some("parallel") => parallel(
            arg(1)?.parse()?,
            arg(2)?,
            args.get(3).map_or(Ok(0), |round| round.parse())?,
        ),
        Some("native-render-page") => native_render_page(arg(1)?, arg(2)?.parse()?),
        Some("native-render") => {
            let bytes = std::fs::read(arg(1)?)?;
            let page = pdfium_embed::Pdfium::instance()?.render_page(&bytes, 0, DPI, MAX_EDGE);
            println!("{:?}", page.map(|page| page.image.dimensions()));
            Ok(())
        }
        _ => eyre::bail!(USAGE),
    }
}

/// Up to `most` page indices spread evenly over `count` pages.
fn sample(count: u32, most: u32) -> Vec<u32> {
    let taken = count.min(most);
    (0..taken)
        .map(|i| u32::try_from(u64::from(i) * u64::from(count) / u64::from(taken)).unwrap_or(i))
        .collect()
}

/// wasmtime's error, which is no `std::error::Error`, as a report.
fn wasmtime_error(err: &pdfium_wasm::wasmtime::Error) -> eyre::Report {
    eyre::eyre!("{err:#}")
}

fn ms(duration: Duration) -> f64 {
    duration.as_secs_f64() * 1000.0
}

/// The 1-, 5- and 15-minute load averages, or nothing where `/proc` has none.
fn load_average() -> String {
    std::fs::read_to_string("/proc/loadavg")
        .unwrap_or_default()
        .trim()
        .to_owned()
}

fn append_to(path: &Path) -> eyre::Result<std::fs::File> {
    std::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(path)
        .wrap_err_with(|| format!("open {}", path.display()))
}

fn append(out: &mut std::fs::File, value: &serde_json::Value) -> eyre::Result<()> {
    writeln!(out, "{value}")?;
    out.flush()?;
    Ok(())
}

fn name(path: &str) -> String {
    Path::new(path).file_name().map_or_else(
        || path.to_owned(),
        |name| name.to_string_lossy().into_owned(),
    )
}

/// The sandbox, with the fallback font that `PDFIUM_WASM_FALLBACK_FONT` names, if any.
fn sandbox() -> eyre::Result<Sandbox> {
    let builder = Sandbox::builder();
    let builder = match std::env::var_os("PDFIUM_WASM_FALLBACK_FONT") {
        Some(path) => builder.fallback_font(std::fs::read(path)?),
        None => builder,
    };
    Ok(builder.build()?)
}

fn wasm_limits() -> Limits {
    Limits {
        memory_bytes: 2 << 30,
        timeout: Duration::from_secs(600),
        ..Limits::default()
    }
}

/// Writes each document's peak linear memory in a wasm instance after reading the text of its
/// sampled pages, and again after rendering them.
fn memory(out: &Path, pdfs: &[String]) -> eyre::Result<()> {
    let mut out = append_to(out)?;
    let sandbox = sandbox()?;
    for pdf in pdfs {
        let mut document = sandbox.open(&std::fs::read(pdf)?, wasm_limits())?;
        let pages = document.page_count()?;
        for page in sample(pages, TEXT_PAGES) {
            // A page pdfium cannot read, or with too much text, still counts towards the memory
            // it took to find out.
            match document.page_text(page, MAX_PAGE_CHARS) {
                Ok(_)
                | Err(pdfium_wasm::Error::TextTooLong { .. } | pdfium_wasm::Error::Text { .. }) => {
                }
                Err(err) => return Err(err).wrap_err_with(|| format!("{pdf} page {page}")),
            }
        }
        let after_text = document.memory_bytes();
        for page in sample(pages, RENDER_PAGES) {
            document.render_page(page, DPI, MAX_EDGE)?;
        }
        append(
            &mut out,
            &json!({"doc": name(pdf), "memory_after_text": after_text,
                    "memory_after_render": document.memory_bytes()}),
        )?;
    }
    Ok(())
}

/// Times compiling the module into an empty cache, loading it from that cache, and opening a
/// small document, then prints them as one JSON line; also native pdfium's first use, which
/// extracts and loads its shared library.
fn startup_once() -> eyre::Result<()> {
    use pdfium_wasm::wasmtime::{Cache, CacheConfig, Config, Engine};
    let manifest = Path::new(env!("CARGO_MANIFEST_DIR"));
    // A directory of its own, created here, so the first build is a miss and the second a hit.
    let dir = manifest.join(format!("../../target/bench-cache-{}", std::process::id()));
    std::fs::create_dir(&dir)?;
    let mut config = CacheConfig::new();
    config.with_directory(dir.canonicalize()?);
    let cache = Cache::new(config).map_err(|err| wasmtime_error(&err))?;
    let cached = || Sandbox::builder().cache(Some(cache.clone())).build();
    let started = Instant::now();
    drop(cached()?);
    let compile = ms(started.elapsed());
    eyre::ensure!(
        (cache.cache_misses(), cache.cache_hits()) == (1, 0),
        "the compile was not a miss"
    );
    let started = Instant::now();
    let sandbox = cached()?;
    let load = ms(started.elapsed());
    eyre::ensure!(cache.cache_hits() == 1, "the load was not a cache hit");
    std::fs::remove_dir_all(&dir)?;

    let bytes = std::fs::read(manifest.join("../pdfium-wasm/tests/fixtures/text.pdf"))?;
    let mut open = Vec::new();
    let mut drop_ms = Vec::new();
    for _ in 0..200 {
        let started = Instant::now();
        let document = sandbox.open(&bytes, Limits::default())?;
        open.push(ms(started.elapsed()));
        let started = Instant::now();
        drop(document);
        drop_ms.push(ms(started.elapsed()));
    }
    let started = Instant::now();
    pdfium_embed::Pdfium::instance()?;
    let native_load = ms(started.elapsed());
    let mut config = Config::new();
    config.wasm_exceptions(true).epoch_interruption(true);
    let compiled = Engine::new(&config)
        .and_then(|engine| engine.precompile_module(pdfium_wasm::MODULE))
        .map_err(|err| wasmtime_error(&err))?
        .len();
    println!(
        "{}",
        json!({"compile_ms": compile, "load_ms": load, "open_ms": open, "drop_ms": drop_ms,
               "native_load_ms": native_load, "wasm_bytes": pdfium_wasm::MODULE.len(),
               "compiled_bytes": compiled})
    );
    Ok(())
}

/// Runs `startup-once` in `runs` fresh processes and appends their lines to `out`.
fn startup(out: &Path, runs: u32) -> eyre::Result<()> {
    let mut out = append_to(out)?;
    let exe = std::env::current_exe()?;
    for run in 1..=runs {
        let load = load_average();
        let output = std::process::Command::new(&exe)
            .arg("startup-once")
            .output()?;
        eyre::ensure!(
            output.status.success(),
            "startup-once failed: {}",
            String::from_utf8_lossy(&output.stderr)
        );
        let mut value: serde_json::Value = serde_json::from_slice(&output.stdout)?;
        let line = value
            .as_object_mut()
            .ok_or_eyre("startup-once printed no object")?;
        line.insert("run".into(), json!(run));
        line.insert("load".into(), json!(load));
        append(&mut out, &value)?;
    }
    Ok(())
}

/// Renders every page of `pdf` on `threads` threads, each page as one request, and prints pages
/// per second for three ways to serve a request:
///
/// - native: pdfium-embed in this process, open, render, close, behind its process-wide lock;
/// - native-process: a child of this binary per request that renders natively and sends the
///   RGBA pixels back over a pipe, as a worker process would;
/// - wasm: open, render and close in a new instance.
///
/// The order of the three rotates with `round`, so none always runs first.
fn parallel(threads: usize, pdf: &str, round: usize) -> eyre::Result<()> {
    let bytes = std::fs::read(pdf)?;
    let sandbox = sandbox()?;
    let pdfium = pdfium_embed::Pdfium::instance()?;
    let exe = std::env::current_exe()?;
    let pages = pdfium.num_pages(&bytes)?;
    let rounds = 4;
    let mut engines = ["native", "native-process", "wasm"];
    engines.rotate_left(round % 3);
    for engine in engines {
        let next = std::sync::atomic::AtomicU32::new(0);
        let started = Instant::now();
        std::thread::scope(|scope| -> eyre::Result<()> {
            let workers: Vec<_> = (0..threads)
                .map(|_| {
                    let (bytes, sandbox, next, exe) = (&bytes, &sandbox, &next, &exe);
                    scope.spawn(move || -> eyre::Result<()> {
                        loop {
                            let request = next.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
                            if request >= pages * rounds {
                                return Ok(());
                            }
                            let page = request % pages;
                            match engine {
                                "native" => drop(pdfium.render_page(bytes, page, DPI, MAX_EDGE)?),
                                "native-process" => {
                                    let output = std::process::Command::new(exe)
                                        .args(["native-render-page", pdf, &page.to_string()])
                                        .output()?;
                                    eyre::ensure!(
                                        output.status.success() && !output.stdout.is_empty(),
                                        "the child failed to render page {page}"
                                    );
                                }
                                _ => {
                                    let mut document = sandbox.open(bytes, wasm_limits())?;
                                    drop(document.render_page(page, DPI, MAX_EDGE)?);
                                }
                            }
                        }
                    })
                })
                .collect();
            for worker in workers {
                worker
                    .join()
                    .map_err(|_| eyre::eyre!("a worker panicked"))??;
            }
            Ok(())
        })?;
        let seconds = started.elapsed().as_secs_f64();
        println!(
            "{}",
            json!({"engine": engine, "threads": threads, "round": round, "doc": name(pdf),
                   "requests": pages * rounds, "pages_per_second": f64::from(pages * rounds) / seconds,
                   "load": load_average()})
        );
    }
    Ok(())
}

/// The child side of the native-process engine: renders one page and writes its RGBA pixels to
/// stdout.
fn native_render_page(pdf: &str, page: u32) -> eyre::Result<()> {
    let bytes = std::fs::read(pdf)?;
    let rendered = pdfium_embed::Pdfium::instance()?.render_page(&bytes, page, DPI, MAX_EDGE)?;
    std::io::stdout().write_all(rendered.image.as_raw())?;
    Ok(())
}

/// Compares text and pixels per page, and writes PNG files of the pages whose pixels differ.
fn compare(out: &Path, diffs: &Path, pdfs: &[String]) -> eyre::Result<()> {
    let mut out = append_to(out)?;
    std::fs::create_dir_all(diffs)?;
    let sandbox = sandbox()?;
    let pdfium = pdfium_embed::Pdfium::instance()?;
    for pdf in pdfs {
        let bytes = std::fs::read(pdf)?;
        let doc = name(pdf);
        let mut wasm = sandbox.open(&bytes, wasm_limits())?;
        let pages = wasm.page_count()?;
        let compared = pdfium.with_document(&bytes, |native| {
            Ok::<_, pdfium_embed::DocumentError>(compare_document(
                &mut CompareContext {
                    out: &mut out,
                    diffs,
                    doc: &doc,
                    pages,
                },
                native,
                &mut wasm,
            ))
        })?;
        compared?;
        eprintln!("compared {doc}");
    }
    Ok(())
}

/// Where one document's comparison writes.
struct CompareContext<'a> {
    out: &'a mut std::fs::File,
    diffs: &'a Path,
    doc: &'a str,
    pages: u32,
}

fn compare_document(
    context: &mut CompareContext<'_>,
    native: &pdfium_embed::Document<'_>,
    wasm: &mut pdfium_wasm::Document,
) -> eyre::Result<()> {
    let CompareContext {
        out,
        diffs,
        doc,
        pages,
    } = context;
    let (doc, pages) = (*doc, *pages);
    eyre::ensure!(native.num_pages() == pages, "{doc}: page counts differ");
    eyre::ensure!(
        native.is_encrypted() == wasm.is_encrypted()?,
        "{doc}: encryption differs"
    );
    for page in sample(pages, TEXT_PAGES) {
        let native_size = native.page_dimensions(page)?;
        let wasm_size = wasm.page_size(page)?;
        let native_text = native
            .page_text_limited(page, MAX_PAGE_CHARS)
            .map_err(|err| err.to_string());
        let wasm_text = wasm
            .page_text(page, MAX_PAGE_CHARS)
            .map_err(|err| err.to_string());
        // Identical only when both read the page: two failures are not a match.
        let same = matches!((&native_text, &wasm_text), (Ok(a), Ok(b)) if a == b);
        let mut line = json!({
            "doc": doc, "page": page, "kind": "text", "same": same,
            "same_size": (native_size.width_pts, native_size.height_pts)
                == (wasm_size.width_pts, wasm_size.height_pts),
            "native_chars": native_text.as_ref().map(|text| text.chars().count()).ok(),
            "wasm_chars": wasm_text.as_ref().map(|text| text.chars().count()).ok(),
            "native_error": native_text.as_ref().err(),
            "wasm_error": wasm_text.as_ref().err(),
        });
        if !same && let Some(line) = line.as_object_mut() {
            let other = |text: &Result<String, String>| text.as_deref().unwrap_or("").to_owned();
            line.insert(
                "native".into(),
                json!(
                    native_text
                        .as_ref()
                        .map(|text| first_difference(text, &other(&wasm_text)))
                        .ok()
                ),
            );
            line.insert(
                "wasm".into(),
                json!(
                    wasm_text
                        .as_ref()
                        .map(|text| first_difference(text, &other(&native_text)))
                        .ok()
                ),
            );
        }
        append(out, &line)?;
    }
    for page in sample(pages, RENDER_PAGES) {
        let native_page = native.render_page(page, DPI, MAX_EDGE)?;
        let wasm_page = wasm.render_page(page, DPI, MAX_EDGE)?;
        let (width, height) = (native_page.image.width(), native_page.image.height());
        let native_rgba = native_page.image.as_raw();
        eyre::ensure!(
            (width, height) == (wasm_page.width, wasm_page.height)
                && native_rgba.len() == wasm_page.rgba.len(),
            "{doc} page {page}: the renders differ in size"
        );
        let stats = pixel_stats(native_rgba, &wasm_page.rgba);
        if stats.differing > 0 {
            let stem = diffs.join(format!("{}-p{page}", doc.trim_end_matches(".pdf")));
            let size = ImageSize { width, height };
            write_png(&stem.with_extension("native.png"), size, native_rgba)?;
            write_png(&stem.with_extension("wasm.png"), size, &wasm_page.rgba)?;
            write_png(
                &stem.with_extension("diff.png"),
                size,
                &diff_image(native_rgba, &wasm_page.rgba),
            )?;
        }
        append(
            out,
            &json!({
                "doc": doc, "page": page, "kind": "render", "width": width, "height": height,
                "pixels": stats.pixels, "differing": stats.differing,
                "over_16": stats.over_16, "over_64": stats.over_64,
                "max_diff": stats.max, "mean_abs_diff": stats.mean,
            }),
        )?;
    }
    Ok(())
}

/// The text from the first character where `a` and `b` differ, up to 80 characters.
fn first_difference(a: &str, b: &str) -> String {
    let common = a.chars().zip(b.chars()).take_while(|(x, y)| x == y).count();
    let start = common.saturating_sub(20);
    a.chars().skip(start).take(80).collect()
}

struct PixelStats {
    pixels: usize,
    differing: usize,
    over_16: usize,
    over_64: usize,
    max: u8,
    mean: f64,
}

/// The largest difference between two RGBA pixels in any channel.
fn pixel_diff(x: [u8; 4], y: [u8; 4]) -> u8 {
    x.into_iter()
        .zip(y)
        .map(|(p, q)| p.abs_diff(q))
        .max()
        .unwrap_or(0)
}

fn pixel_stats(a: &[u8], b: &[u8]) -> PixelStats {
    let (a_pixels, _) = a.as_chunks::<4>();
    let (b_pixels, _) = b.as_chunks::<4>();
    let mut stats = PixelStats {
        pixels: a_pixels.len(),
        differing: 0,
        over_16: 0,
        over_64: 0,
        max: 0,
        mean: 0.0,
    };
    let mut total: u64 = 0;
    for (x, y) in a_pixels.iter().zip(b_pixels) {
        let diff = pixel_diff(*x, *y);
        total += x
            .iter()
            .zip(y)
            .map(|(p, q)| u64::from(p.abs_diff(*q)))
            .sum::<u64>();
        stats.max = stats.max.max(diff);
        stats.differing += usize::from(diff > 0);
        stats.over_16 += usize::from(diff > 16);
        stats.over_64 += usize::from(diff > 64);
    }
    #[expect(
        clippy::cast_precision_loss,
        reason = "a mean for a report, far below 2^52"
    )]
    let mean = total as f64 / a.len().max(1) as f64;
    stats.mean = mean;
    stats
}

/// Unchanged pixels faded, changed ones red by how much they changed.
fn diff_image(a: &[u8], b: &[u8]) -> Vec<u8> {
    let (a_pixels, _) = a.as_chunks::<4>();
    let (b_pixels, _) = b.as_chunks::<4>();
    a_pixels
        .iter()
        .zip(b_pixels)
        .flat_map(|(x, y)| match pixel_diff(*x, *y) {
            0 => {
                let [red, ..] = *x;
                let gray = 200 + red / 5;
                [gray, gray, gray, 255]
            }
            diff => [255, 128u8.saturating_sub(diff / 2), 0, 255],
        })
        .collect()
}

#[derive(Clone, Copy)]
struct ImageSize {
    width: u32,
    height: u32,
}

fn write_png(path: &Path, size: ImageSize, rgba: &[u8]) -> eyre::Result<()> {
    let file = std::io::BufWriter::new(std::fs::File::create(path)?);
    let mut encoder = png::Encoder::new(file, size.width, size.height);
    encoder.set_color(png::ColorType::Rgba);
    encoder.set_depth(png::BitDepth::Eight);
    encoder.write_header()?.write_image_data(rgba)?;
    Ok(())
}
