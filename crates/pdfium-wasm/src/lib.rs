// The README's examples need the default features, the sandbox and its cache, so without them
// they would fail as doctests.
#![cfg_attr(feature = "cache", doc = include_str!("../README.md"))]
#![cfg_attr(
    all(feature = "runtime", not(feature = "cache")),
    doc = "pdfium in a WebAssembly sandbox, one instance per PDF: see [`Sandbox`]."
)]
#![cfg_attr(
    not(feature = "runtime"),
    doc = "pdfium as a WebAssembly module: see [`MODULE`]."
)]

/// pdfium as a WebAssembly module, for wasmtime or any other runtime that supports WASI, bulk
/// memory and exception handling.
///
/// The module is pdfium, with FreeType, libjpeg-turbo, OpenJPEG, lcms2 and zlib, built with
/// Emscripten for WASI, and a small C ABI around it.
/// setjmp and longjmp compile to wasm exceptions.
///
/// It imports:
///
/// - **`wasi_snapshot_preview1`:** `fd_write`, `fd_read`, `fd_seek`, `fd_close`,
///   `clock_time_get`, `environ_sizes_get` and `environ_get`.
///   No call opens a path, and no file descriptor besides the standard streams exists.
/// - **`env`:** `__syscall_getdents64`, `__syscall_unlinkat` and `__syscall_rmdir`, which a host
///   answers with `-52` (`ENOSYS`).
/// - **`pdfium_host`:** `fallback_font_size() -> i32` and `fallback_font_read(buffer, len) -> i32`,
///   which hand pdfium a font for CJK text a document does not embed.
///   A host without one returns `0` from the first.
///   `copy_write(data, len) -> i32` receives the PDF `pw_copy_pages` saves, in pieces, and
///   returns `0` to take a piece, `1` to refuse the copy as too large, `2` when the host is out of
///   memory, or any other value to fail the copy.
///
/// To read a document, a host:
///
/// 1. calls `_initialize`, then `pw_init`, once per instance;
/// 2. copies the PDF into a buffer from `malloc` and passes it to `pw_open`, which takes it over;
///    `pw_open_password` does the same with a NUL-terminated password for an encrypted document;
/// 3. calls `pw_page_count`, `pw_page_text`, `pw_render` and the other exports on the handle;
/// 4. drops the instance, which frees the document with it.
///
#[doc = concat!(
    "Each export is described in [`shim/pdfium_wasm.cc`](https://github.com/romnn/pdfium-wasm/blob/v",
    env!("CARGO_PKG_VERSION"),
    "/shim/pdfium_wasm.cc)."
)]
pub static MODULE: &[u8] = include_bytes!("../module/pdfium.wasm");

cfg_select! {
    feature = "runtime" => {
        mod runtime;
        /// The wasmtime this crate runs on, for [`SandboxBuilder::configure`] and
        /// [`Error::Crashed`]'s trap.
        pub use wasmtime;
        pub use runtime::{
            CancelToken, DisplayRect, Document, Error, Limits, PageChar, PageGeometry, PageRect,
            PageSize, PageWord, RenderedPage, Sandbox, SandboxBuilder, TextSegment,
        };
        #[cfg(feature = "cache")]
        pub use runtime::CacheStatus;
    }
    _ => {}
}
