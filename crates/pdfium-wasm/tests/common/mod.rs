//! Fixtures and limits the integration tests share.
#![allow(
    dead_code,
    reason = "each test binary uses a different part of this module"
)]

use color_eyre::eyre::{self, WrapErr as _};
use pdfium_wasm::{CancelToken, Limits, Sandbox};
use std::path::PathBuf;
use std::time::Duration;

pub const MIB: usize = 1024 * 1024;

/// The pages of `text.pdf`, each starting with "pdfium-wasm fixture, page n of 3".
pub const TEXT_PAGES: u32 = 3;

/// Reads a fixture from `tests/fixtures/`, which `scripts/make-fixtures.sh` writes.
pub fn fixture(name: &str) -> eyre::Result<Vec<u8>> {
    let path = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("tests/fixtures")
        .join(name);
    std::fs::read(&path).wrap_err_with(|| format!("read {}", path.display()))
}

pub fn limits(memory_bytes: usize, timeout: Duration) -> Limits {
    Limits {
        memory_bytes,
        timeout,
        call_timeout: None,
        cancel: CancelToken::default(),
    }
}

/// Reads `text.pdf` fully, as a well-behaved request does, and checks what it read.
pub fn read_text_fixture(sandbox: &Sandbox) -> eyre::Result<()> {
    let mut document = sandbox.open(
        &fixture("text.pdf")?,
        limits(256 * MIB, Duration::from_secs(60)),
    )?;
    eyre::ensure!(document.page_count()? == TEXT_PAGES, "wrong page count");
    for page in 0..TEXT_PAGES {
        let text = document.page_text(page, 100_000)?;
        eyre::ensure!(
            text.contains(&format!("page {} of {TEXT_PAGES}", page + 1)),
            "page {page}: {text}"
        );
    }
    let rendered = document.render_page(0, 144, 2048)?;
    eyre::ensure!(
        (rendered.width, rendered.height) == (1224, 1584),
        "rendered at {} x {}",
        rendered.width,
        rendered.height
    );
    Ok(())
}
