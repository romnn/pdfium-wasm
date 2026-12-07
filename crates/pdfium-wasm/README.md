<h1 align="center">pdfium-wasm</h1>

<p align="center">pdfium in a WebAssembly sandbox, one instance per PDF.</p>

<p align="center">
    <a href="#install">Install</a> · <a href="#example">Example</a> ·
    <a href="#limits">Limits</a> · <a href="#configuration">Configuration</a>
</p>

<p align="center">
    <a href="https://github.com/romnn/pdfium-wasm/actions/workflows/test.yaml"
        ><img
            alt="test status"
            src="https://img.shields.io/github/actions/workflow/status/romnn/pdfium-wasm/test.yaml?branch=main&label=test"
    /></a>
    <a href="https://deps.rs/repo/github/romnn/pdfium-wasm"
        ><img alt="dependency status" src="https://deps.rs/repo/github/romnn/pdfium-wasm/status.svg"
    /></a>
</p>

`pdfium-wasm` reads text from and renders pages of untrusted PDFs with pdfium, Google's PDF library,
compiled to WebAssembly and run in [wasmtime](https://wasmtime.dev).
Every document gets its own instance with a memory cap, a deadline and a cancel token, so a PDF
that loops, allocates without end or crashes pdfium fails alone.

Good for:

- **Untrusted input in a long-running process.** The module imports no file system, network or
  environment, so a pdfium bug stays inside its instance.
- **Many documents at once.** Documents share no lock: rendering one page per request on 16
  threads served 139 pages a second, against 26 for native pdfium behind its process-wide mutex.

Not for:

- **Editing, filling forms or saving PDFs.** It opens, extracts text and renders; use
  [pdfium-render](https://crates.io/crates/pdfium-render) for the rest of pdfium's API.
- **The lowest latency on one document.** A page takes 1.0–2.9× native pdfium's time to render
  (median 1.3×) and 1.2–2.1× to extract text (median 1.7×).
- **JavaScript or XFA forms.** The module is built without V8 and XFA.

## Install

```bash
cargo add pdfium-wasm
```

The crate holds the module, so there is nothing else to download, build or ship.
The first `Sandbox` a machine creates compiles the 3.8 MB module to native code, which takes
0.6 s on 48 cores and 2.7 s on one.
wasmtime's cache keeps the result, in `~/.cache/wasmtime` on Linux, so later processes load it in
about 30 ms.

For another WebAssembly runtime, pick one:

```bash
# The module as `pdfium_wasm::MODULE`, without wasmtime
cargo add pdfium-wasm --no-default-features

# The module as a file, with its notices, attached to every GitHub release
gh release download --repo romnn/pdfium-wasm --pattern 'pdfium*'
```

The docs of [`MODULE`](https://docs.rs/pdfium-wasm/latest/pdfium_wasm/static.MODULE.html) list its
imports and the WebAssembly features it needs.

## Example

```rust no_run
use pdfium_wasm::{Limits, Sandbox};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Compiles the module, or loads it from the cache; share one per process.
    let sandbox = Sandbox::new()?;

    let bytes = std::fs::read("report.pdf")?;
    let mut document = sandbox.open(&bytes, Limits::default())?;
    for page in 0..document.page_count()? {
        // Fails without reading the page when it has more than 100 000 characters.
        println!("{}", document.page_text(page, 100_000)?);
    }

    // 144 DPI, scaled down to fit 2048 pixels on the longer side.
    let image = document.render_page(0, 144, 2048)?;
    println!("{} x {} RGBA pixels", image.width, image.height);
    Ok(())
}
```

## Limits

Each document is bounded by the `Limits` it is opened with:

```rust
use pdfium_wasm::{CancelToken, Limits};
use std::time::Duration;

let cancel = CancelToken::default();
let limits = Limits {
    // The most memory the document's instance may have. Instances start at 16 MiB.
    memory_bytes: 256 * 1024 * 1024,

    // How long the document may take, from opening it to its last call.
    timeout: Duration::from_secs(10),

    // `cancel.cancel()` from any thread stops the running call at its next 2 ms epoch tick.
    cancel: cancel.clone(),
};
```

A call that hits a limit or crashes pdfium returns `Error::MemoryLimit`, `Error::Timeout`,
`Error::Cancelled` or `Error::Crashed`.
That document then refuses every later call with `Error::Poisoned`; the process and every other
document carry on.
A missing page or a page with too much text fails only that call.

## Configuration

`Sandbox::builder()` changes the defaults, including wasmtime's own settings:

```rust no_run
use pdfium_wasm::Sandbox;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let font = std::fs::read("DroidSansFallbackFull.ttf")?;
    let sandbox = Sandbox::builder()
        // A wasmtime::Config setting, such as compiling on one thread. Exception handling and
        // epoch interruption stay on, and the cache is set below.
        .configure(|config| {
            config.parallel_compilation(false);
        })
        // Compiles on every start instead of caching in wasmtime's cache directory.
        .cache(None)
        // Draws CJK text in fonts a document does not embed, which pdfium has no font for.
        .fallback_font(font)
        .build()?;
    Ok(())
}
```

## Building the module

The crate ships a prebuilt `pdfium.wasm`; rebuilding it is needed only to change pdfium.

```bash
scripts/build-pdfium.sh
```

- **What it does:** fetches pdfium and Emscripten at pinned revisions, builds the module, and
  copies it with the licenses of everything linked into it to `crates/pdfium-wasm/module/`.
- **What it costs:** about 6 GB of disk and 8 minutes from an empty directory, mostly downloads.
- **What it gives:** the same bytes every time; two builds from scratch were byte-identical.

[REPORT.md](https://github.com/romnn/pdfium-wasm/blob/main/REPORT.md) records how the module is built and how it was measured against native
pdfium for speed, safety and output.

## License

MIT OR Apache-2.0.
The module contains pdfium and the libraries it links, under their own licenses, which
[`module/licenses/`](https://github.com/romnn/pdfium-wasm/tree/main/crates/pdfium-wasm/module/licenses)
holds.
Portions of this software are copyright © The FreeType Project (www.freetype.org).
All rights reserved.
This software is based in part on the work of the Independent JPEG Group.
