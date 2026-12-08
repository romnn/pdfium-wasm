# Changelog

## Unreleased

## v0.1.0

- **pdfium in a WebAssembly sandbox, one instance per PDF.** `Sandbox::open` reads text from and
  renders pages of a PDF in its own wasmtime instance, with a memory cap, a deadline and a
  `CancelToken`.
- **The module ships in the crate.** `MODULE` holds `pdfium.wasm` for another runtime, without the
  default `runtime` feature, and every release attaches it as `pdfium.wasm`.
