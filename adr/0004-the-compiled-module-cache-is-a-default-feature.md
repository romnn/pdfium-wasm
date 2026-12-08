# 4. wasmtime's compiled-module cache is a default feature of its own

**Status:** accepted · **Date:** 2026-12-09 · **Amends:** [2](0002-ship-the-module-prebuilt-and-compile-it-at-run-time.md)

## Context

Decision 2 keeps the compiled module in wasmtime's cache, which `runtime` always enabled.
wasmtime's `cache` feature links Zstandard (`zstd-sys`), so an application that turns the cache
off with `SandboxBuilder::cache(None)` still builds and ships that code and its license notices.

## Decision

- The crate's `cache` feature, on by default, enables wasmtime's `cache` and implies `runtime`.
- Without it, `SandboxBuilder::cache` does not exist and every `Sandbox` compiles the module.
- The README's examples need the default features, so the crate documentation includes the
  README only with `cache`.

## Consequences

- `default-features = false, features = ["runtime"]` no longer caches and no longer offers
  `SandboxBuilder::cache`: a breaking change for that configuration, so a minor release.
- An application without the cache pays the compile on every start: a fraction of a second on
  many cores, a few seconds on one.

## References

- `crates/pdfium-wasm/Cargo.toml` (`[features]`), `src/runtime/mod.rs` (`SandboxBuilder`)
