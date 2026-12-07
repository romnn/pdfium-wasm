# 3. Emscripten in pure-WASI mode, with setjmp and longjmp as wasm exceptions

**Status:** accepted · **Date:** 2026-12-07

## Context

FreeType's cmap validator and libjpeg-turbo's fatal errors leave through `longjmp`.
Without a working `longjmp`, a malformed font or JPEG traps the module instead of letting pdfium
recover, as native pdfium does.
ICU and abseil, which pdfium links, use `std::mutex`, which wasi-sdk's single-threaded libc++ for
`wasm32-wasip1` does not provide.

## Decision

- The module is built with Emscripten (`-sSTANDALONE_WASM -sPURE_WASI`), whose libc++ stubs the
  mutex out, on pdfium-binaries' proven gn path.
- setjmp and longjmp compile to the wasm exception-handling proposal
  (`-sSUPPORT_LONGJMP=wasm -sWASM_LEGACY_EXCEPTIONS=0`), so a host must enable exceptions;
  `SandboxBuilder` always does.
- `recovers_from_longjmp_in_libjpeg_and_freetype` renders a broken font and a broken JPEG.

## Consequences

- wasmtime needs its `gc` feature for exception references.
- Runtimes without exception handling cannot run the module.

## References

- `patches/wasm-config.gn`, `scripts/build-pdfium.sh`
- [The spike's report](https://github.com/romnn/pdfium-wasm/blob/03838604a465380fd48fd9023a469af923d9b112/REPORT.md), "The FreeType crash" and "Why not wasi-sdk"
