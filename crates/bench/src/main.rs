//! Serves fixed requests with native pdfium (pdfium-embed) or pdfium-wasm, for
//! `scripts/bench.py`, which runs it natively for wall times and under valgrind for instruction
//! counts and peak heap.
//!
//! ```text
//! bench request <native|wasm> <text|render> <pdf> <pages> <repeat>
//! bench compile
//! ```
//!
//! `request` serves one request untimed, then a batch of `repeat` timed ones, and prints one JSON
//! object.
//! A request opens the document from memory, reads the text of or renders each page in `pages`
//! (comma-separated, from 0), and closes it, as a service handling one upload does.
//! Only [`measured_requests`] runs the timed requests, so callgrind's
//! `--toggle-collect=*measured_requests*` counts their instructions alone, on the thread that
//! serves them.
//!
//! `compile` times compiling the module without a cache, as the first start on a machine does.

use color_eyre::eyre::{self, OptionExt as _};
use pdfium_wasm::wasmtime::Cache;
use pdfium_wasm::{Limits, Sandbox};
use serde_json::json;
use std::time::{Duration, Instant};

/// A service's settings: 144 DPI within a 2048-pixel edge, and 100 000 characters a page.
const DPI: u16 = 144;
const MAX_EDGE: u32 = 2048;
const MAX_PAGE_CHARS: usize = 100_000;

const USAGE: &str =
    "usage: bench request <native|wasm> <text|render> <pdf> <pages> <repeat> | bench compile";

#[derive(Clone, Copy)]
enum Engine {
    Native,
    Wasm,
}

#[derive(Clone, Copy)]
enum Operation {
    Text,
    Render,
}

/// One request: the work, and the document and pages it does it on.
struct Request<'a> {
    operation: Operation,
    bytes: &'a [u8],
    pages: &'a [u32],
}

/// What one request produced, which must not depend on the engine.
struct Served {
    /// Characters read, or the pixel size of each render, for comparing the engines' output.
    output: String,
    /// The wasm instance's linear memory when the request finished.
    guest_bytes: Option<usize>,
}

fn main() -> eyre::Result<()> {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let arg = |index: usize| args.get(index).map(String::as_str).ok_or_eyre(USAGE);
    match arg(0)? {
        "request" => {
            let engine = match arg(1)? {
                "native" => Engine::Native,
                "wasm" => Engine::Wasm,
                _ => eyre::bail!(USAGE),
            };
            let operation = match arg(2)? {
                "text" => Operation::Text,
                "render" => Operation::Render,
                _ => eyre::bail!(USAGE),
            };
            let bytes = std::fs::read(arg(3)?)?;
            let pages = arg(4)?
                .split(',')
                .map(str::parse)
                .collect::<Result<Vec<u32>, _>>()?;
            let request = Request {
                operation,
                bytes: &bytes,
                pages: &pages,
            };
            serve(engine, &request, arg(5)?.parse()?)
        }
        "compile" => {
            let started = Instant::now();
            drop(Sandbox::builder().cache(None).build()?);
            println!("{}", json!({ "compile_ms": ms(started.elapsed()) }));
            Ok(())
        }
        _ => eyre::bail!(USAGE),
    }
}

/// Serves `request` once untimed and `repeat` times timed, and prints what they took and made.
///
/// The output includes how long the engine took to start: native pdfium extracting and loading
/// its library, or wasm loading the compiled module.
/// For wasm, it also counts the module loads served from wasmtime's cache, since a compile in the
/// process would dwarf the request in a time or memory measurement.
fn serve(engine: Engine, request: &Request<'_>, repeat: u32) -> eyre::Result<()> {
    let started = Instant::now();
    let (served, setup, batch, cache_hits) = match engine {
        Engine::Native => {
            let pdfium = pdfium_embed::Pdfium::instance()?;
            let setup = started.elapsed();
            let serve_once = || serve_native(pdfium, request);
            let first = serve_once()?;
            let (served, batch) = measured_requests(repeat, first, serve_once)?;
            (served, setup, batch, None)
        }
        Engine::Wasm => {
            let cache = Cache::from_file(None).map_err(|err| eyre::eyre!("{err:?}"))?;
            let sandbox = Sandbox::builder().cache(Some(cache.clone())).build()?;
            let setup = started.elapsed();
            let serve_once = || serve_wasm(&sandbox, request);
            let first = serve_once()?;
            let (served, batch) = measured_requests(repeat, first, serve_once)?;
            (served, setup, batch, Some(cache.cache_hits()))
        }
    };
    println!(
        "{}",
        json!({
            "setup_ms": ms(setup),
            "batch_ms": ms(batch),
            "output": served.output,
            "guest_bytes": served.guest_bytes,
            "cache_hits": cache_hits,
        })
    );
    Ok(())
}

/// Serves `repeat` requests and returns the last one's output, or `first` when `repeat` is 0, and
/// the time the whole batch took.
///
/// Every output must equal `first`, so a request that fails halfway or reads differently the
/// second time is not measured as a fast one.
#[inline(never)]
fn measured_requests(
    repeat: u32,
    first: Served,
    mut serve_once: impl FnMut() -> eyre::Result<Served>,
) -> eyre::Result<(Served, Duration)> {
    let started = Instant::now();
    let mut last = first;
    for _ in 0..repeat {
        let served = serve_once()?;
        eyre::ensure!(
            served.output == last.output,
            "a request produced {:?} after {:?}",
            served.output,
            last.output
        );
        last = served;
    }
    Ok((last, started.elapsed()))
}

fn serve_native(pdfium: &pdfium_embed::Pdfium, request: &Request<'_>) -> eyre::Result<Served> {
    let output = pdfium.with_document(request.bytes, |document| {
        let mut output = Vec::with_capacity(request.pages.len());
        for &page in request.pages {
            output.push(match request.operation {
                Operation::Text => document
                    .page_text_limited(page, MAX_PAGE_CHARS)?
                    .chars()
                    .count()
                    .to_string(),
                Operation::Render => {
                    let rendered = document.render_page(page, DPI, MAX_EDGE)?;
                    format!("{}x{}", rendered.image.width(), rendered.image.height())
                }
            });
        }
        Ok::<_, pdfium_embed::DocumentError>(output.join(","))
    })?;
    Ok(Served {
        output,
        guest_bytes: None,
    })
}

fn serve_wasm(sandbox: &Sandbox, request: &Request<'_>) -> eyre::Result<Served> {
    let limits = Limits {
        memory_bytes: 2 << 30,
        // Under valgrind a render can take a minute.
        timeout: Duration::from_secs(600),
        ..Limits::default()
    };
    let mut document = sandbox.open(request.bytes, limits)?;
    let mut output = Vec::with_capacity(request.pages.len());
    for &page in request.pages {
        output.push(match request.operation {
            Operation::Text => document
                .page_text(page, MAX_PAGE_CHARS)?
                .chars()
                .count()
                .to_string(),
            Operation::Render => {
                let rendered = document.render_page(page, DPI, MAX_EDGE)?;
                format!("{}x{}", rendered.width, rendered.height)
            }
        });
    }
    Ok(Served {
        output: output.join(","),
        guest_bytes: Some(document.memory_bytes()),
    })
}

fn ms(duration: Duration) -> f64 {
    duration.as_secs_f64() * 1000.0
}
