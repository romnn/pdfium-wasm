//! Compiles the pdfium module to native code for the build host, for `src/lib.rs` to embed.

use std::path::PathBuf;

include!("src/engine_config.rs");

fn main() -> wasmtime::Result<()> {
    println!("cargo::rerun-if-changed=src/engine_config.rs");
    println!("cargo::rerun-if-env-changed=PDFIUM_WASM");
    let wasm = std::env::var_os("PDFIUM_WASM").map_or_else(
        || PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../build/out/pdfium.wasm"),
        PathBuf::from,
    );
    println!("cargo::rerun-if-changed={}", wasm.display());
    let bytes = std::fs::read(&wasm).map_err(|err| {
        wasmtime::format_err!("read {}: {err}; run scripts/build-pdfium.sh first", wasm.display())
    })?;
    let mut config = engine_config();
    // Cranelift compiles for the build host unless told otherwise, and wasmtime refuses machine
    // code for another target, so a cross build names its own.
    // Only the host's architecture is compiled into this build dependency, so a target of
    // another architecture needs a builder of that architecture.
    let target = std::env::var("TARGET")?;
    if target != std::env::var("HOST")? {
        config.target(&target)?;
    }
    let engine = wasmtime::Engine::new(&config)?;
    let compiled = engine.precompile_module(&bytes)?;
    let out = PathBuf::from(std::env::var("OUT_DIR")?);
    std::fs::write(out.join("pdfium.cwasm"), compiled)?;
    std::fs::write(out.join("pdfium.wasm.len"), bytes.len().to_string())?;
    Ok(())
}
