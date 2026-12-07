//! Every operation on well-formed and damaged documents, and the sandbox's configuration.

mod common;

use color_eyre::eyre::{self, WrapErr as _};
use common::{TEXT_PAGES, fixture, read_text_fixture};
use pdfium_wasm::wasmtime::OptLevel;
use pdfium_wasm::{Error, Limits, MODULE, PageSize, Sandbox};

#[test]
fn the_module_is_webassembly() {
    assert_eq!(MODULE.get(..4), Some(&b"\0asm"[..]));
}

/// Page count, size, text and a render of a plain three-page document.
#[test]
fn reads_and_renders_a_document() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    assert_eq!(document.page_count()?, TEXT_PAGES);
    assert!(!document.is_encrypted()?);
    assert!(document.page_text(1, 100_000)?.contains("page 2 of 3"));
    assert_eq!(
        document.page_size(0)?,
        PageSize {
            width_pts: 612.0,
            height_pts: 792.0
        }
    );
    // US Letter at 144 DPI; the title is black Helvetica on white, so a correct render has
    // thousands of dark pixels.
    let rendered = document.render_page(0, 144, 2048)?;
    assert_eq!((rendered.width, rendered.height), (1224, 1584));
    let (pixels, _) = rendered.rgba.as_chunks::<4>();
    let ink = pixels.iter().filter(|[red, ..]| *red < 128).count();
    assert!(ink > 1_000, "only {ink} dark pixels");
    // Asking past the last page fails only that call.
    assert!(matches!(
        document.page_text(TEXT_PAGES, 100),
        Err(Error::Page { page: 3 })
    ));
    assert_eq!(document.page_count()?, TEXT_PAGES);
    Ok(())
}

/// A page with more characters than allowed fails without being read; the limit does not
/// poison the document.
#[test]
fn bounds_page_text() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    assert!(matches!(
        document.page_text(0, 10),
        Err(Error::TextTooLong {
            page: 0,
            max_chars: 10
        })
    ));
    // Callers pass `usize::MAX` for no limit.
    assert!(document.page_text(0, usize::MAX)?.contains("page 1 of 3"));
    Ok(())
}

#[test]
fn detects_encryption() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    // Encrypted with an empty user password, so it opens without one.
    let mut document = sandbox.open(&fixture("encrypted.pdf")?, Limits::default())?;
    assert!(document.is_encrypted()?);
    assert!(document.page_text(0, 100_000)?.contains("page 1 of 3"));
    Ok(())
}

#[test]
fn reports_a_document_that_needs_a_password() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let result = sandbox.open(&fixture("password.pdf")?, Limits::default());
    assert!(matches!(result, Err(Error::Password)), "{:?}", result.err());
    Ok(())
}

#[test]
fn reports_bytes_that_are_not_a_pdf() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let result = sandbox.open(b"not a pdf", Limits::default());
    assert!(
        matches!(result, Err(Error::Open { .. })),
        "{:?}",
        result.err()
    );
    Ok(())
}

/// libjpeg's fatal errors and FreeType's cmap validator leave through longjmp, which this
/// build compiles to wasm exceptions; both must come back to pdfium instead of trapping.
#[test]
fn recovers_from_longjmp_in_libjpeg_and_freetype() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    for name in ["broken-jpeg.pdf", "broken-cmap.pdf"] {
        let mut document = sandbox.open(&fixture(name)?, Limits::default())?;
        document.render_page(0, 144, 2048).wrap_err(name)?;
        document.page_text(0, 1000).wrap_err(name)?;
    }
    Ok(())
}

/// Dark pixels in the band of `fonts-nonembedded.pdf` where its Japanese line sits.
fn japanese_ink(sandbox: &Sandbox) -> eyre::Result<usize> {
    let mut document = sandbox.open(&fixture("fonts-nonembedded.pdf")?, Limits::default())?;
    let rendered = document.render_page(0, 144, 2048)?;
    let width = usize::try_from(rendered.width)?;
    // The line's baseline is 600 pt from the bottom: rows 330 to 390 at 144 DPI.
    let (pixels, _) = rendered.rgba.as_chunks::<4>();
    Ok(pixels
        .iter()
        .enumerate()
        .filter(|(index, [red, ..])| (330..390).contains(&(index / width)) && *red < 128)
        .count())
}

/// pdfium has no CJK font, so CJK text in a font the document does not embed renders only with
/// a fallback font passed in as bytes.
#[test]
fn draws_cjk_text_only_with_a_fallback_font() -> eyre::Result<()> {
    // Droid Sans Fallback, from Debian's fonts-droid-fallback.
    let Ok(font) = std::fs::read("/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf")
    else {
        eprintln!("skipped: no Droid Sans Fallback on this host");
        return Ok(());
    };
    assert_eq!(japanese_ink(&Sandbox::new()?)?, 0);
    assert!(japanese_ink(&Sandbox::builder().fallback_font(font).build()?)? > 1_000);
    Ok(())
}

/// The wasmtime configuration and the cache are the caller's to change.
#[test]
fn builds_a_sandbox_without_a_cache() -> eyre::Result<()> {
    let sandbox = Sandbox::builder()
        .configure(|config| {
            config.cranelift_opt_level(OptLevel::SpeedAndSize);
        })
        .cache(None)
        .build()?;
    read_text_fixture(&sandbox)
}

/// Fuel would trap the first call, since the sandbox supplies none, so it fails at setup.
#[test]
fn refuses_fuel() {
    let result = Sandbox::builder()
        .configure(|config| {
            config.consume_fuel(true);
        })
        .build();
    assert!(matches!(result, Err(Error::Setup { .. })));
}
