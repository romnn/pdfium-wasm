//! Per-page cost of pdfium natively (pdfium-embed) and in wasm (pdfium-wasm), with code-review's
//! settings: text up to 100 000 characters, renders at 144 DPI within a 2048-pixel edge.
//!
//! One group per document: `text`, `render` and `open`, each `native` and `wasm`.
//! Each iteration of `text` and `render` takes the next of up to ten pages sampled evenly from the
//! document, which stays open, as a request reading a document page by page has it.
//! `open` loads the document; in wasm it also instantiates the module and copies the file in.
//!
//! The documents come from corpus/fetch.sh, and one from the crate's test fixtures.
//! `PDFIUM_BENCH_DOCS`, a comma-separated list of file names, narrows them.

use color_eyre::eyre;
use criterion::{Criterion, criterion_group, criterion_main};
use pdfium_wasm::{Limits, Sandbox};
use std::cell::RefCell;
use std::path::PathBuf;
use std::time::Duration;

const DPI: u16 = 144;
const MAX_EDGE: u32 = 2048;
const MAX_PAGE_CHARS: usize = 100_000;
const PAGES: u32 = 10;

const DOCS: &[&str] = &[
    "public/text-arxiv-attention.pdf",
    "public/pages-iso32000-2008.pdf",
    "public/fonts-unicode16-full.pdf",
    "public/fonts-unicode-cyrillic.pdf",
    "public/fonts-unicode-hiragana.pdf",
    "public/scan-naca-tr1135.pdf",
    "public/image-eso-ar2021-p1-30.pdf",
    "../crates/pdfium-wasm/tests/fixtures/fonts-nonembedded.pdf",
    "pdfium-testing/jpx_lzw.pdf",
    "pdfium-testing/bug_631912.pdf",
    "pdfium-testing/bug_1919.pdf",
    "pdfium-testing/text_form_multiple.pdf",
    "pdfium-testing/annotation_stamp_with_ap.pdf",
];

/// The documents to measure that the corpus has; a missing one is reported and skipped, so that
/// a checkout without the corpus still runs the bench, as CI does in test mode.
fn docs() -> Vec<PathBuf> {
    let corpus = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../corpus");
    let only = std::env::var("PDFIUM_BENCH_DOCS").ok();
    DOCS.iter()
        .map(|doc| corpus.join(doc))
        .filter(|path| {
            let name = path.file_name().unwrap_or_default().to_string_lossy();
            only.as_ref()
                .is_none_or(|only| only.split(',').any(|wanted| wanted == name))
        })
        .filter(|path| {
            let exists = path.exists();
            if !exists {
                eprintln!("skipped {}: run corpus/fetch.sh", path.display());
            }
            exists
        })
        .collect()
}

/// Up to [`PAGES`] page indices spread evenly over `count` pages.
fn sample(count: u32) -> Vec<u32> {
    let taken = count.min(PAGES);
    (0..taken).map(|i| i * count / taken).collect()
}

/// A wasm document that stays open for a whole benchmark.
fn limits() -> Limits {
    Limits {
        memory_bytes: 2 << 30,
        timeout: Duration::from_secs(3600),
        ..Limits::default()
    }
}

fn pages(c: &mut Criterion) {
    if let Err(err) = measure(c) {
        eprintln!("{err:?}");
        std::process::exit(1);
    }
}

/// The first error a timed call returned; a benchmark that saw one fails the run, so that no
/// measurement silently times a failure.
#[derive(Default)]
struct Failure(RefCell<Option<String>>);

impl Failure {
    /// Hands `result` back to criterion, remembering an error.
    fn check<T, E: std::fmt::Display>(&self, result: Result<T, E>) -> Option<T> {
        result
            .map_err(|err| {
                self.0.borrow_mut().get_or_insert_with(|| err.to_string());
            })
            .ok()
    }

    fn into_result(self, benchmark: &str) -> eyre::Result<()> {
        match self.0.into_inner() {
            None => Ok(()),
            Some(err) => eyre::bail!("{benchmark}: {err}"),
        }
    }
}

fn measure(c: &mut Criterion) -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let pdfium = pdfium_embed::Pdfium::instance()?;
    for path in docs() {
        let bytes = std::fs::read(&path)?;
        let pages = sample(pdfium.num_pages(&bytes)?);
        let stem = path
            .file_stem()
            .unwrap_or_default()
            .to_string_lossy()
            .into_owned();
        let mut group = c.benchmark_group(&stem);

        pdfium.with_document(&bytes, |document| {
            let failure = Failure::default();
            let mut next = pages.iter().copied().cycle();
            group.bench_function("text/native", |b| {
                b.iter(|| {
                    failure
                        .check(document.page_text_limited(next.next().unwrap_or(0), MAX_PAGE_CHARS))
                });
            });
            failure.into_result(&format!("{stem}/text/native"))?;
            let failure = Failure::default();
            let mut next = pages.iter().copied().cycle();
            group.bench_function("render/native", |b| {
                b.iter(|| {
                    failure.check(document.render_page(next.next().unwrap_or(0), DPI, MAX_EDGE))
                });
            });
            failure.into_result(&format!("{stem}/render/native"))
        })?;

        let mut document = sandbox.open(&bytes, limits())?;
        let failure = Failure::default();
        let mut next = pages.iter().copied().cycle();
        group.bench_function("text/wasm", |b| {
            b.iter(|| failure.check(document.page_text(next.next().unwrap_or(0), MAX_PAGE_CHARS)));
        });
        failure.into_result(&format!("{stem}/text/wasm"))?;
        let failure = Failure::default();
        let mut next = pages.iter().copied().cycle();
        group.bench_function("render/wasm", |b| {
            b.iter(|| failure.check(document.render_page(next.next().unwrap_or(0), DPI, MAX_EDGE)));
        });
        failure.into_result(&format!("{stem}/render/wasm"))?;
        drop(document);

        let failure = Failure::default();
        group.bench_function("open/native", |b| {
            b.iter(|| {
                failure.check(pdfium.with_document(&bytes, |document| {
                    Ok::<_, pdfium_embed::DocumentError>(document.num_pages())
                }))
            });
        });
        failure.into_result(&format!("{stem}/open/native"))?;
        let failure = Failure::default();
        group.bench_function("open/wasm", |b| {
            b.iter(|| failure.check(sandbox.open(&bytes, limits())));
        });
        failure.into_result(&format!("{stem}/open/wasm"))?;
        group.finish();
    }
    Ok(())
}

criterion_group! {
    name = benches;
    // Renders of the image-heavy pages take over 100 ms, so fewer, shorter samples keep a full
    // run near five minutes.
    config = Criterion::default()
        .sample_size(20)
        .warm_up_time(Duration::from_secs(1))
        .measurement_time(Duration::from_secs(3));
    targets = pages
}
criterion_main!(benches);
