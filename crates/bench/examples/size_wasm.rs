//! Smallest program that reads a PDF through pdfium-wasm, to measure what it adds to a binary.
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let path = std::env::args().nth(1).ok_or("usage: size_wasm <pdf>")?;
    let sandbox = pdfium_wasm::Sandbox::new()?;
    let mut document = sandbox.open(&std::fs::read(path)?, pdfium_wasm::Limits::default())?;
    println!("{}", document.page_count()?);
    Ok(())
}
