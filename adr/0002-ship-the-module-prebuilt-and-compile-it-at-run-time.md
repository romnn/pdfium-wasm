# 2. The crate ships pdfium.wasm prebuilt, rebuilt byte-identically in CI, and compiles it at run time

**Status:** accepted · **Date:** 2026-12-07

## Context

Building the module takes pdfium's Chromium build system, Emscripten and about 6 GB of sources,
which no crate user should need.
A precompiled `.cwasm` in the crate would be tied to one wasmtime version, one target and the
build machine's CPU features, and would need the `unsafe` `Module::deserialize`.

## Decision

- `crates/pdfium-wasm/module/pdfium.wasm` is committed, with the license of everything linked into
  it, and `MODULE` embeds it.
  Without the default `runtime` feature, that is all the crate contains.
- `scripts/build-pdfium.sh` rebuilds it from the revisions in `scripts/pins.sh` and the Emscripten
  version in `mise.toml`, and the result is byte-identical.
  The `module` workflow rebuilds it on every pull request that changes an input, and on every
  release tag before anything is published, and fails if the bytes or notices differ.
- With `runtime`, `Sandbox` compiles the module with Cranelift on all cores, for the CPU it runs
  on, and wasmtime's cache keeps the result in the user's cache directory.
  `SandboxBuilder::cache` moves or disables the cache.
  [Decision 4](0004-the-compiled-module-cache-is-a-default-feature.md) makes the cache a default
  feature of its own.
- Each release attaches `pdfium.wasm` and its notices for hosts outside Rust.

## Consequences

- The first `Sandbox` on a machine compiles for about half a second on many cores, a few seconds
  on one; later processes load it from the cache in tens of milliseconds.
- Binaries carry Cranelift.
- The cache holds native code that wasmtime loads unchecked, so its directory must be writable by
  the process's user alone.
- Changing pdfium, the shim or the patches means rebuilding and committing the module in the same
  change.

## References

- `crates/pdfium-wasm/src/lib.rs` (`MODULE`), `src/runtime/mod.rs` (`SandboxBuilder`)
- `scripts/build-pdfium.sh`, `.github/workflows/module.yaml`, `.github/workflows/release.yaml`
