//! Opens real documents and runs every operation once.

use pdfium_wasm::{Limits, Sandbox};
use std::path::PathBuf;

fn corpus(name: &str) -> Vec<u8> {
    let path = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../corpus/public").join(name);
    std::fs::read(&path).unwrap_or_else(|err| panic!("read {}: {err}", path.display()))
}

#[test]
fn reads_and_renders_a_paper() {
    let sandbox = Sandbox::new().unwrap();
    let mut document = sandbox.open(&corpus("text-arxiv-attention.pdf"), Limits::default()).unwrap();
    assert_eq!(document.page_count().unwrap(), 15);
    assert!(!document.is_encrypted().unwrap());
    let (width, height) = document.page_size(0).unwrap();
    assert_eq!((width, height), (612.0, 792.0));
    let text = document.page_text(0, 100_000).unwrap();
    assert!(text.contains("Attention Is All You Need"), "{text}");
    let page = document.render_page(0, 144, 2048).unwrap();
    assert_eq!((page.width, page.height), (1224, 1584));
    let ink = page.rgba.as_chunks::<4>().0.iter().filter(|px| px[0] < 128).count();
    assert!(ink > 10_000, "only {ink} dark pixels");
    eprintln!("memory {} MiB, output {:?}", document.memory_bytes() >> 20, String::from_utf8_lossy(document.output()));
}

/// Callers pass `usize::MAX` for text without a limit, as pdfium-embed allows.
#[test]
fn reads_text_without_a_limit() {
    let sandbox = Sandbox::new().unwrap();
    let mut document = sandbox.open(&corpus("text-arxiv-attention.pdf"), Limits::default()).unwrap();
    assert!(document.page_text(0, usize::MAX).unwrap().contains("Attention Is All You Need"));
}

#[test]
fn reports_a_document_that_needs_a_password() {
    let path = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../corpus/generated/password.pdf");
    let sandbox = Sandbox::new().unwrap();
    let error = sandbox.open(&std::fs::read(path).unwrap(), Limits::default()).err().unwrap();
    assert!(matches!(error, pdfium_wasm::Error::Password), "{error:?}");
}

#[test]
fn detects_encryption() {
    let sandbox = Sandbox::new().unwrap();
    let mut document = sandbox.open(&corpus("pages-iso32000-2008.pdf"), Limits::default()).unwrap();
    assert!(document.is_encrypted().unwrap());
    assert_eq!(document.page_count().unwrap(), 756);
}

/// Dark pixels in the band of the generated page where its Japanese line sits.
fn japanese_ink(sandbox: &Sandbox) -> usize {
    let path = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../corpus/generated/fonts-nonembedded.pdf");
    let mut document = sandbox.open(&std::fs::read(path).unwrap(), Limits::default()).unwrap();
    let page = document.render_page(0, 144, 2048).unwrap();
    // The line's baseline is at 600 pt from the bottom: rows 330 to 390 at 144 DPI.
    page.rgba
        .as_chunks::<4>().0.iter()
        .enumerate()
        .filter(|(i, px)| (330..390).contains(&(i / page.width as usize)) && px[0] < 128)
        .count()
}

#[test]
fn draws_cjk_text_only_with_a_fallback_font() {
    // Droid Sans Fallback, from Debian's fonts-droid-fallback.
    let Ok(font) = std::fs::read("/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf") else {
        eprintln!("skipped: no Droid Sans Fallback on this host");
        return;
    };
    assert_eq!(japanese_ink(&Sandbox::new().unwrap()), 0);
    assert!(japanese_ink(&Sandbox::new().unwrap().with_fallback_font(font)) > 1_000);
}

/// libjpeg's fatal errors and FreeType's cmap validator leave through longjmp, which this
/// build compiles to wasm exceptions; both must come back to pdfium instead of trapping.
#[test]
fn recovers_from_longjmp_in_libjpeg_and_freetype() {
    let sandbox = Sandbox::new().unwrap();
    for name in ["broken-jpeg.pdf", "broken-cmap.pdf"] {
        let path = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../corpus/generated").join(name);
        let mut document = sandbox.open(&std::fs::read(path).unwrap(), Limits::default()).unwrap();
        document.render_page(0, 144, 2048).unwrap_or_else(|err| panic!("{name}: {err}"));
        document.page_text(0, 1000).unwrap_or_else(|err| panic!("{name}: {err}"));
    }
}
