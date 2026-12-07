# Agent instructions

- Read `adr/` before changing an area a decision record governs, and write a new or superseding
  record when a change alters a recorded decision.
- A change to pdfium, the shim, the patches or the Emscripten version rebuilds the module with
  `task build:module` and commits `crates/pdfium-wasm/module/` in the same change.
- The user-facing surface is the `pdfium-wasm` crate's public API, its `runtime` feature, and
  `MODULE`'s imports and exports.
  A patch release keeps all three working; a change that breaks one, or a new wasmtime major, is a
  minor release.
- A pull request with a user-facing change adds one bullet under `## Unreleased` in
  `CHANGELOG.md`.
