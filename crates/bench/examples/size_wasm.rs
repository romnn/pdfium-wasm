//! Smallest program that reads a PDF through pdfium-wasm, to measure what it adds to a binary.
fn main() {
    let bytes = std::fs::read(std::env::args().nth(1).unwrap()).unwrap();
    let sandbox = pdfium_wasm::Sandbox::new().unwrap();
    let mut document = sandbox
        .open(&bytes, pdfium_wasm::Limits::default())
        .unwrap();
    println!("{}", document.page_count().unwrap());
}
