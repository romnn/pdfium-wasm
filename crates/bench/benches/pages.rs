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

use criterion::{Criterion, criterion_group, criterion_main};
use pdfium_wasm::{Limits, Sandbox};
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

fn docs() -> Vec<PathBuf> {
    let corpus = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../corpus");
    let only = std::env::var("PDFIUM_BENCH_DOCS").ok();
    DOCS.iter()
        .map(|doc| corpus.join(doc))
        .filter(|path| {
            let name = path.file_name().unwrap().to_string_lossy();
            only.as_ref()
                .is_none_or(|only| only.split(',').any(|wanted| wanted == name))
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
    let sandbox = Sandbox::new().unwrap();
    let pdfium = pdfium_embed::Pdfium::instance().unwrap();
    for path in docs() {
        let bytes = std::fs::read(&path)
            .unwrap_or_else(|err| panic!("read {}: {err}; run corpus/fetch.sh", path.display()));
        let pages = sample(pdfium.num_pages(&bytes).unwrap());
        let mut group = c.benchmark_group(path.file_stem().unwrap().to_string_lossy());

        pdfium
            .with_document(&bytes, |document| {
                let mut next = pages.iter().cycle();
                group.bench_function("text/native", |b| {
                    b.iter(|| {
                        document
                            .page_text_limited(*next.next().unwrap(), MAX_PAGE_CHARS)
                            .unwrap()
                    });
                });
                let mut next = pages.iter().cycle();
                group.bench_function("render/native", |b| {
                    b.iter(|| {
                        document
                            .render_page(*next.next().unwrap(), DPI, MAX_EDGE)
                            .unwrap()
                    });
                });
                Ok::<_, pdfium_embed::DocumentError>(())
            })
            .unwrap();

        let mut document = sandbox.open(&bytes, limits()).unwrap();
        let mut next = pages.iter().cycle();
        group.bench_function("text/wasm", |b| {
            b.iter(|| {
                document
                    .page_text(*next.next().unwrap(), MAX_PAGE_CHARS)
                    .unwrap()
            });
        });
        let mut next = pages.iter().cycle();
        group.bench_function("render/wasm", |b| {
            b.iter(|| {
                document
                    .render_page(*next.next().unwrap(), DPI, MAX_EDGE)
                    .unwrap()
            });
        });
        drop(document);

        group.bench_function("open/native", |b| {
            b.iter(|| {
                pdfium
                    .with_document(&bytes, |document| {
                        Ok::<_, pdfium_embed::DocumentError>(document.num_pages())
                    })
                    .unwrap()
            });
        });
        group.bench_function("open/wasm", |b| {
            b.iter(|| sandbox.open(&bytes, limits()).unwrap())
        });
        group.finish();
    }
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
