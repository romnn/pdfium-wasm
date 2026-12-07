//! Smallest program that reads a PDF through pdfium-embed, to measure what it adds to a binary.
fn main() {
    let bytes = std::fs::read(std::env::args().nth(1).unwrap()).unwrap();
    let pdfium = pdfium_embed::Pdfium::instance().unwrap();
    println!("{}", pdfium.num_pages(&bytes).unwrap());
}
