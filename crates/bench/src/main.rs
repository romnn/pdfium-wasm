//! Measures what the criterion bench (`benches/pages.rs`) cannot, and compares pdfium-wasm's
//! output with native pdfium's (pdfium-embed).
//!
//! bench memory <out.jsonl> <pdf>...         peak linear memory of an instance per document
//! bench startup <out.jsonl> <runs>          module load and per-request instantiation
//! bench compare <out.jsonl> <diffs> <pdf>... text equality and pixel differences per page
//! bench parallel <threads> <pdf>             pages rendered per second: native in-process,
//!                                            native in a process per request, and wasm
//! bench native-render <pdf>                  renders page 1 natively, for the hostile files

use pdfium_wasm::{Limits, Sandbox};
use serde_json::json;
use std::io::Write as _;
use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};

/// What code-review asks of pdfium: 144 DPI within a 2048-pixel edge, 100k characters a page.
const DPI: u16 = 144;
const MAX_EDGE: u32 = 2048;
const MAX_PAGE_CHARS: usize = 100_000;
/// Pages sampled evenly from longer documents.
const TEXT_PAGES: u32 = 200;
const RENDER_PAGES: u32 = 20;

fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    match args.first().map(String::as_str) {
        Some("memory") => memory(Path::new(&args[1]), &args[2..]),
        Some("startup") => startup(Path::new(&args[1]), args[2].parse().unwrap()),
        Some("startup-once") => startup_once(),
        Some("compare") => compare(Path::new(&args[1]), Path::new(&args[2]), &args[3..]),
        Some("parallel") => parallel(
            args[1].parse().unwrap(),
            &args[2],
            args.get(3).map_or(0, |r| r.parse().unwrap()),
        ),
        Some("native-render-page") => native_render_page(&args[1], args[2].parse().unwrap()),
        Some("native-render") => {
            let bytes = std::fs::read(&args[1]).unwrap();
            let page = pdfium_embed::Pdfium::instance()
                .unwrap()
                .render_page(&bytes, 0, DPI, MAX_EDGE);
            println!("{:?}", page.map(|page| page.image.dimensions()));
        }
        _ => {
            eprintln!("usage: bench speed|startup|compare ...");
            std::process::exit(2);
        }
    }
}

fn sample(count: u32, most: u32) -> Vec<u32> {
    if count <= most {
        return (0..count).collect();
    }
    (0..most)
        .map(|i| (u64::from(i) * u64::from(count) / u64::from(most)) as u32)
        .collect()
}

fn ms(duration: Duration) -> f64 {
    duration.as_secs_f64() * 1000.0
}

fn load_average() -> String {
    std::fs::read_to_string("/proc/loadavg")
        .unwrap_or_default()
        .trim()
        .to_owned()
}

fn append(out: &mut std::fs::File, value: &serde_json::Value) {
    writeln!(out, "{value}").unwrap();
    out.flush().unwrap();
}

fn name(path: &str) -> String {
    Path::new(path)
        .file_name()
        .unwrap()
        .to_string_lossy()
        .into_owned()
}

/// The sandbox, with the fallback font that `PDFIUM_WASM_FALLBACK_FONT` names, if any.
fn sandbox() -> Sandbox {
    let builder = Sandbox::builder();
    match std::env::var_os("PDFIUM_WASM_FALLBACK_FONT") {
        Some(path) => builder.fallback_font(std::fs::read(path).unwrap()),
        None => builder,
    }
    .build()
    .unwrap()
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
fn memory(out: &Path, pdfs: &[String]) {
    let mut out = std::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(out)
        .unwrap();
    let sandbox = sandbox();
    for pdf in pdfs {
        let mut document = sandbox
            .open(&std::fs::read(pdf).unwrap(), wasm_limits())
            .unwrap();
        let pages = document.page_count().unwrap();
        for page in sample(pages, TEXT_PAGES) {
            let _ = document.page_text(page, MAX_PAGE_CHARS);
        }
        let after_text = document.memory_bytes();
        for page in sample(pages, RENDER_PAGES) {
            document.render_page(page, DPI, MAX_EDGE).unwrap();
        }
        append(
            &mut out,
            &json!({"doc": name(pdf), "memory_after_text": after_text,
                    "memory_after_render": document.memory_bytes()}),
        );
    }
}

/// Times, in a fresh process, loading the precompiled module and then instantiating it per
/// request; and native pdfium's first use, which extracts and loads its shared library.
/// Times compiling the module into an empty cache, loading it from that cache, and opening a
/// small document, then prints them as one JSON line.
fn startup_once() {
    use pdfium_wasm::wasmtime::{Cache, CacheConfig, Config, Engine};
    let manifest = Path::new(env!("CARGO_MANIFEST_DIR"));
    // A directory of its own, created here, so the first build is a miss and the second a hit.
    let dir = manifest.join(format!("../../target/bench-cache-{}", std::process::id()));
    std::fs::create_dir(&dir).unwrap();
    let mut config = CacheConfig::new();
    config.with_directory(dir.canonicalize().unwrap());
    let cache = Cache::new(config).unwrap();
    let cached = || {
        Sandbox::builder()
            .cache(Some(cache.clone()))
            .build()
            .unwrap()
    };
    let started = Instant::now();
    drop(cached());
    let compile = ms(started.elapsed());
    assert_eq!(
        (cache.cache_misses(), cache.cache_hits()),
        (1, 0),
        "the compile was not a miss"
    );
    let started = Instant::now();
    let sandbox = cached();
    let load = ms(started.elapsed());
    assert_eq!(cache.cache_hits(), 1, "the load was not a cache hit");
    std::fs::remove_dir_all(&dir).unwrap();

    let bytes = std::fs::read(manifest.join("../pdfium-wasm/tests/fixtures/text.pdf")).unwrap();
    let mut open = Vec::new();
    let mut drop_ms = Vec::new();
    for _ in 0..200 {
        let started = Instant::now();
        let document = sandbox.open(&bytes, Limits::default()).unwrap();
        open.push(ms(started.elapsed()));
        let started = Instant::now();
        drop(document);
        drop_ms.push(ms(started.elapsed()));
    }
    let started = Instant::now();
    pdfium_embed::Pdfium::instance().unwrap();
    let native_load = ms(started.elapsed());
    let mut config = Config::new();
    config.wasm_exceptions(true).epoch_interruption(true);
    let compiled = Engine::new(&config)
        .unwrap()
        .precompile_module(pdfium_wasm::MODULE)
        .unwrap()
        .len();
    println!(
        "{}",
        json!({"compile_ms": compile, "load_ms": load, "open_ms": open, "drop_ms": drop_ms,
               "native_load_ms": native_load, "wasm_bytes": pdfium_wasm::MODULE.len(), "compiled_bytes": compiled})
    );
}

fn startup(out: &Path, runs: u32) {
    let mut out = std::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(out)
        .unwrap();
    let exe = std::env::current_exe().unwrap();
    for run in 1..=runs {
        let load = load_average();
        let output = std::process::Command::new(&exe)
            .arg("startup-once")
            .output()
            .unwrap();
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        let mut value: serde_json::Value = serde_json::from_slice(&output.stdout).unwrap();
        value["run"] = json!(run);
        value["load"] = json!(load);
        append(&mut out, &value);
    }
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
fn parallel(threads: usize, pdf: &str, round: usize) {
    let bytes = std::fs::read(pdf).unwrap();
    let sandbox = sandbox();
    let pdfium = pdfium_embed::Pdfium::instance().unwrap();
    let exe = std::env::current_exe().unwrap();
    let pages = pdfium.num_pages(&bytes).unwrap();
    let rounds = 4;
    let mut engines = ["native", "native-process", "wasm"];
    engines.rotate_left(round % 3);
    for engine in engines {
        let next = std::sync::atomic::AtomicU32::new(0);
        let started = Instant::now();
        std::thread::scope(|scope| {
            for _ in 0..threads {
                let (bytes, sandbox, next, exe) = (&bytes, &sandbox, &next, &exe);
                scope.spawn(move || {
                    loop {
                        let request = next.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
                        if request >= pages * rounds {
                            break;
                        }
                        let page = request % pages;
                        match engine {
                            "native" => {
                                drop(pdfium.render_page(bytes, page, DPI, MAX_EDGE).unwrap())
                            }
                            "native-process" => {
                                let output = std::process::Command::new(exe)
                                    .args(["native-render-page", pdf, &page.to_string()])
                                    .output()
                                    .unwrap();
                                assert!(output.status.success() && !output.stdout.is_empty());
                            }
                            _ => {
                                let mut document = sandbox.open(bytes, wasm_limits()).unwrap();
                                drop(document.render_page(page, DPI, MAX_EDGE).unwrap());
                            }
                        }
                    }
                });
            }
        });
        let seconds = started.elapsed().as_secs_f64();
        println!(
            "{}",
            json!({"engine": engine, "threads": threads, "round": round, "doc": name(pdf),
                   "requests": pages * rounds, "pages_per_second": f64::from(pages * rounds) / seconds,
                   "load": load_average()})
        );
    }
}

/// The child side of the native-process engine: renders one page and writes its RGBA pixels to
/// stdout.
fn native_render_page(pdf: &str, page: u32) {
    let bytes = std::fs::read(pdf).unwrap();
    let rendered = pdfium_embed::Pdfium::instance()
        .unwrap()
        .render_page(&bytes, page, DPI, MAX_EDGE)
        .unwrap();
    std::io::stdout()
        .write_all(rendered.image.as_raw())
        .unwrap();
}

/// Compares text and pixels per page, and writes PNGs of the pages whose pixels differ.
fn compare(out: &Path, diffs: &Path, pdfs: &[String]) {
    let mut out = std::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(out)
        .unwrap();
    std::fs::create_dir_all(diffs).unwrap();
    let sandbox = sandbox();
    let pdfium = pdfium_embed::Pdfium::instance().unwrap();
    for pdf in pdfs {
        let bytes = std::fs::read(pdf).unwrap();
        let doc = name(pdf);
        let mut wasm = sandbox.open(&bytes, wasm_limits()).unwrap();
        let pages = wasm.page_count().unwrap();
        pdfium
            .with_document(&bytes, |native| {
                assert_eq!(native.num_pages(), pages, "{doc}: page counts differ");
                assert_eq!(native.is_encrypted(), wasm.is_encrypted().unwrap(), "{doc}: encryption");
                for page in sample(pages, TEXT_PAGES) {
                    let native_size = native.page_dimensions(page).unwrap();
                    let wasm_size = wasm.page_size(page).unwrap();
                    let native_text = native.page_text_limited(page, MAX_PAGE_CHARS).map_err(|e| e.to_string());
                    let wasm_text = wasm.page_text(page, MAX_PAGE_CHARS).map_err(|e| e.to_string());
                    // Identical only when both read the page: two failures are not a match.
                    let same = matches!((&native_text, &wasm_text), (Ok(a), Ok(b)) if a == b);
                    let mut line = json!({
                        "doc": doc, "page": page, "kind": "text", "same": same,
                        "same_size": (native_size.width_pts, native_size.height_pts) == (wasm_size.width_pts, wasm_size.height_pts),
                        "native_chars": native_text.as_ref().map(|t| t.chars().count()).ok(),
                        "wasm_chars": wasm_text.as_ref().map(|t| t.chars().count()).ok(),
                        "native_error": native_text.as_ref().err(),
                        "wasm_error": wasm_text.as_ref().err(),
                    });
                    if !same {
                        line["native"] = json!(native_text.as_ref().map(|t| first_difference(t, wasm_text.as_deref().unwrap_or(""))).ok());
                        line["wasm"] = json!(wasm_text.as_ref().map(|t| first_difference(t, native_text.as_deref().unwrap_or(""))).ok());
                    }
                    append(&mut out, &line);
                }
                for page in sample(pages, RENDER_PAGES) {
                    let native_page = native.render_page(page, DPI, MAX_EDGE).unwrap();
                    let wasm_page = wasm.render_page(page, DPI, MAX_EDGE).unwrap();
                    let (width, height) = (native_page.image.width(), native_page.image.height());
                    assert_eq!((width, height), (wasm_page.width, wasm_page.height), "{doc} p{page}");
                    assert_eq!(native_page.image.as_raw().len(), wasm_page.rgba.len(), "{doc} p{page}");
                    let stats = pixel_stats(native_page.image.as_raw(), &wasm_page.rgba);
                    if stats.differing > 0 {
                        let stem = diffs.join(format!("{}-p{page}", doc.trim_end_matches(".pdf")));
                        write_png(&stem.with_extension("native.png"), width, height, native_page.image.as_raw());
                        write_png(&stem.with_extension("wasm.png"), width, height, &wasm_page.rgba);
                        write_png(&stem.with_extension("diff.png"), width, height, &diff_image(native_page.image.as_raw(), &wasm_page.rgba));
                    }
                    append(
                        &mut out,
                        &json!({
                            "doc": doc, "page": page, "kind": "render", "width": width, "height": height,
                            "pixels": stats.pixels, "differing": stats.differing,
                            "over_16": stats.over_16, "over_64": stats.over_64,
                            "max_diff": stats.max, "mean_abs_diff": stats.mean,
                        }),
                    );
                }
                Ok::<_, pdfium_embed::DocumentError>(())
            })
            .unwrap();
        eprintln!("compared {doc}");
    }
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

fn pixel_stats(a: &[u8], b: &[u8]) -> PixelStats {
    let mut stats = PixelStats {
        pixels: a.len() / 4,
        differing: 0,
        over_16: 0,
        over_64: 0,
        max: 0,
        mean: 0.0,
    };
    let mut total: u64 = 0;
    for (x, y) in a.as_chunks::<4>().0.iter().zip(b.as_chunks::<4>().0.iter()) {
        let diff = x
            .iter()
            .zip(y)
            .map(|(p, q)| p.abs_diff(*q))
            .max()
            .unwrap_or(0);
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
    stats.mean = total as f64 / a.len().max(1) as f64;
    stats
}

/// Unchanged pixels faded, changed ones red by how much they changed.
fn diff_image(a: &[u8], b: &[u8]) -> Vec<u8> {
    a.as_chunks::<4>()
        .0
        .iter()
        .zip(b.as_chunks::<4>().0.iter())
        .flat_map(|(x, y)| {
            let diff = x
                .iter()
                .zip(y)
                .map(|(p, q)| p.abs_diff(*q))
                .max()
                .unwrap_or(0);
            if diff == 0 {
                let gray = 200 + x[0] / 5;
                [gray, gray, gray, 255]
            } else {
                [255, 128u8.saturating_sub(diff / 2), 0, 255]
            }
        })
        .collect()
}

fn write_png(path: &PathBuf, width: u32, height: u32, rgba: &[u8]) {
    let file = std::io::BufWriter::new(std::fs::File::create(path).unwrap());
    let mut encoder = png::Encoder::new(file, width, height);
    encoder.set_color(png::ColorType::Rgba);
    encoder.set_depth(png::BitDepth::Eight);
    encoder
        .write_header()
        .unwrap()
        .write_image_data(rgba)
        .unwrap();
}
