# Changelog

## Unreleased

- **One invalid character no longer empties a page's text.** `Document::page_text` and
  `Document::page_text_segments` return U+FFFD for an unpaired surrogate and keep the rest.
- **Hyphens at line ends.** Every text call returns the hyphen the page shows, not U+0002, and
  `Document::page_words` returns the two halves of a hyphenated word as two words instead of one
  with a box over both lines.
- **Characters above U+FFFF.** `Document::page_chars` and `Document::page_words` return emoji and
  mathematical letters as one character each, and `page_words` no longer returns NUL for a glyph
  without a character.
- **Text runs hold their own text only.** `Document::page_text_segments` no longer mixes in the
  text of neighbors that overlap a run's box, and takes time proportional to the page's text.
- **Copied pages keep their form fields and hidden layers.** A page `Document::copy_pages` copies
  renders as the original does: values typed into a form stay visible, and layers that are off
  stay hidden. The copy has only the form fields on its own pages.
- **Calls in a row on one page parse it once.** A `Document` keeps the page it read last until
  another one is asked for.

## v0.3.0

- **Whether a sandbox caches compiled code.** `Sandbox::cache_status` returns the cache
  directory, `Off` for `cache(None)`, or why wasmtime's default cache could not be set up, such as
  a cache directory that a read-only filesystem keeps from being created.

- **Breaking: a time limit on each call.** `Limits::call_timeout` bounds one call, such as
  rendering a page, within the document's `timeout`, so a long session can keep one document open
  and still give each page a short budget; a call past it fails with the new `Error::CallTimeout`.
  `Limits` gains the field, so a struct literal without `..` needs `call_timeout: None`.

- **A bound on open documents.** `SandboxBuilder::max_open_documents` makes `Sandbox::open` wait
  while that many documents are open, so their memory stays within that many memory caps; a
  document's `timeout` starts once it has its place, and its `CancelToken` ends the wait.

## v0.2.1

- **Opening with a password.** `Sandbox::open_with_password` opens an encrypted PDF with its
  user or owner password; `MODULE` exports it as `pw_open_password`.
- **Text runs.** `Document::page_text_segments` returns pdfium's text runs, as pdfium-render's
  text segments: the rectangle around each stretch of one text object's characters, with the text
  inside it. `MODULE` exports them as `pw_page_segments`.
- **`PageRect` helpers.** `width`, `height`, `union`, `expand` and `does_overlap`, as
  pdfium-embed's `Rect` has them.
- **Words with their boxes.** `Document::page_words` groups a page's characters into words, each
  with the box around its glyphs, and splits off raised or lowered markers such as footnote
  numbers stored right after their word.
- **Page coordinates mapped onto the shown page.** `PageGeometry::normalized_point` and
  `PageGeometry::normalized_rect` crop, turn and normalize a point or box, such as a character's,
  to where it lands on a render, and return `None` for a page that shows nothing.

## v0.2.0

- **`CancelToken::is_cancelled` is public.** A job that cancels through one clone reads the
  cancellation through another, without a second flag of its own.
- **Breaking: wasmtime's compiled-module cache is the default `cache` feature.** Without it, the
  crate links no Zstandard and every `Sandbox` compiles the module. `default-features = false`
  with `runtime` alone no longer caches, offers `SandboxBuilder::cache` or re-exports wasmtime's
  `Cache`, `CacheConfig` and `Config::cache`; add `cache` to keep them.
- **Character boxes, page geometry and page-range copies.** `Document::page_chars` returns each
  character with its box, `Document::page_geometry` a page's visible box and rotation, and
  `Document::copy_pages` a range of pages as a new PDF, each bounded like the other calls.
  `MODULE` exports them as `pw_page_chars`, `pw_page_geometry` and `pw_copy_pages`, and imports
  `pdfium_host.copy_write`, which a host outside this crate must now provide.
- **Faster text and rendering.** The module is built with LTO and linked at `-O3`: text
  extraction takes 13–17% less time and small renders about 20% less, for a 4.1 MB module.

## v0.1.0

- **pdfium in a WebAssembly sandbox, one instance per PDF.** `Sandbox::open` reads text from and
  renders pages of a PDF in its own wasmtime instance, with a memory cap, a deadline and a
  `CancelToken`.
- **The module ships in the crate.** `MODULE` holds `pdfium.wasm` for another runtime, without the
  default `runtime` feature, and every release attaches it as `pdfium.wasm`.
