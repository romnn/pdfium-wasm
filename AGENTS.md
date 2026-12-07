# Agent instructions

- Read `adr/` before changing an area a decision record governs, and write a new or superseding
  record when a change alters a recorded decision.
- A change to anything the module is built from (`scripts/pins.sh`, the patches, the shim, the
  Emscripten version in `mise.toml`, or the build and license scripts) rebuilds it with
  `task build:module` and commits `crates/pdfium-wasm/module/` in the same change.
- The user-facing surface is the `pdfium-wasm` crate's public API, its `runtime` feature, and
  `MODULE`'s imports and exports.
  While the crate is at `0.x`, a patch release keeps all three working, and a change that breaks
  one, or a new wasmtime major, is a minor release.
- A pull request with a user-facing change adds one bullet under `## Unreleased` in
  `CHANGELOG.md`.
