# 5. The module is built with LTO and linked at -O3, with no extra wasm-opt passes

**Status:** accepted · **Date:** 2026-12-09

## Context

pdfium's libraries were compiled per object at `-O2` and linked without LTO, so LLVM could not
inline across them, and Emscripten ran binaryen's `wasm-opt` at the link's `-O2`.
Every variant below was linked against the same pdfium build and timed with the bench's five wasm
requests, interleaved over 7 rounds on a loaded machine; ratios are against `-O2` without LTO.

| Variant | Text, 3 and 5 pages | Small render | Large renders | Size | Compile |
|---|---|---|---|---|---|
| `-O2` (before) | 1 | 1 | 1 | 3.82 MB | 1 |
| `-O3` | 0.95–1.00 | 0.85 | 0.94–0.98 | 3.82 MB | 1.00 |
| `-Oz` | 0.99–1.04 | 0.88 | 0.97–1.10 | 3.75 MB | 1.05 |
| LTO, `-O2` | 0.86–0.87 | 0.79 | 0.94–1.02 | 4.09 MB | 1.08 |
| LTO, `-O3` | 0.83–0.87 | 0.79 | 0.93–0.97 | 4.07 MB | 1.04 |

## Decision

- pdfium and the shim compile with `-flto`, and the link runs at `-O3`, which makes Emscripten run
  `wasm-opt -O3`.
- No `wasm-opt` pass runs beyond Emscripten's own.

Rejected, with what was tried:

- **`wasm-opt -O4`:** its `Flatten` pass aborts on the module's exception-handling instructions,
  which setjmp and longjmp compile to (decision 3).
- **`--converge`, `-ifwl` (inlining functions with loops) and `--gufa-optimizing` after `-O3`:**
  sizes within 0.05% and times within ±5% of LTO at `-O3`, in both directions, which is the
  machine's noise.
- **`-Os` and `-Oz`:** 0.8% and 1.7% smaller, and up to 10% slower on a scanned page.
- **LTO in place of `patches/no-font-subsetting.patch`:** the font subsetter is behind a flag read
  at run time, so LTO links it as before: 5.29 MB with LTO and without the patch.
- **Semantics-changing passes such as `--traps-never-happen`:** a failed CHECK in pdfium must trap.

## Consequences

- Text extraction takes 13–17% less time, small renders about 20% less, large renders 3–7% less.
- The module is 6.7% larger, and an uncached compile takes about 4% longer.
- Building pdfium as bitcode, with Emscripten's LTO system libraries, takes longer than before.

## References

- `patches/wasm-config.gn`, `scripts/build-pdfium.sh`
- Issue #15
