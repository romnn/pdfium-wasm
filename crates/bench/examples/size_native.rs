//! Smallest program that reads a PDF through pdfium-embed, to measure what it adds to a binary.
fn main() -> Result<(), Box<dyn std::error::Error>> {
    let path = std::env::args().nth(1).ok_or("usage: size_native <pdf>")?;
    let pdfium = pdfium_embed::Pdfium::instance()?;
    println!("{}", pdfium.num_pages(&std::fs::read(path)?)?);
    Ok(())
}
