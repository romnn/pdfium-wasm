# Spike: pdfium as WebAssembly in wasmtime

pdfium builds as one WASI module and runs in wasmtime without JavaScript.

The measurements below, and the tools that took them, are in [commit 0383860](https://github.com/romnn/pdfium-wasm/tree/03838604a465380fd48fd9023a469af923d9b112).
The benchmarks now run in CI; see the `bench` workflow.

Each document runs in its own instance:

- A memory cap, a deadline, cancellation from another thread and a crash inside pdfium each fail
  only that document, while other documents keep running concurrently.
- On every sampled page of a 21-document corpus, the text and page sizes match native pdfium.
  - That is 540 pages of text and 120 rendered pages.
  - 119 of the 120 renders are pixel-identical.
  - The exception is CJK text in a font the document does not embed.
- Per page, wasm costs 1.0–2.9× native to render (median 1.3×) and 1.2–2.1× to extract text
  (median 1.7×), measured with criterion on a busy host.
- A request's instance costs well under a millisecond to create and drop.

**Recommendation:** use it in cr (romnn/code-review) instead of the child-process plan, and in
services that read many PDFs concurrently.
The comparison with a worker process, which decides this, is in
[Wasm or a worker process](#wasm-or-a-worker-process).

All numbers come from one x86-64 Linux host (48 cores, 60 GB) that other work kept at a load
average of 20–40.
Absolute times are noisy; ratios between engines measured side by side are steadier.

## 1. Build

**Yes.** The toolchain is Emscripten 7.0.3 in standalone, pure-WASI mode (`-sSTANDALONE_WASM
-sPURE_WASI`), with pdfium's own gn/ninja build.

The pdfium revision is `91b9d569b34be4f38eed7b3c49b227356c3aadad`, the head of branch
`chromium/7881`.
pdfium-binaries' chromium/7881 release was built from it, and pdfium-embed embeds that release.
FreeType, libjpeg-turbo, zlib, OpenJPEG, lcms2, ICU and abseil are pdfium's bundled copies at
that revision.

After `mise install asdf:mise-plugins/mise-emsdk`, [`scripts/build-pdfium.sh`](scripts/build-pdfium.sh) runs everything
from an empty directory:

- depot_tools and `gclient sync`, in the minimal configuration;
- Emscripten, which `mise install` provides at the version `mise.toml` pins;
- the patches;
- `gn gen` and `ninja pdfium`;
- the final link with the shim.

[`scripts/pins.sh`](scripts/pins.sh) pins pdfium and depot_tools by commit, and the script
checks the checkout against the pin before building.
Two runs from an empty directory took about 8 minutes each on this host, mostly downloads, and
produced a module byte-identical to the one built in place.
Recompiling all of pdfium takes about 2 minutes.
`SIMD=1` builds a SIMD128 variant.

### Patches and fixes

None touch pdfium's C++ code or any third-party library:

1. `patches/pdfium-binaries/pdfium-wasm.patch` and `build-wasm.patch` are pdfium-binaries' wasm
   patches as of commit `867b3ec`, the one that built chromium/7881.
   - They let gn target `target_os="emscripten"` as the default toolchain.
   - They compile the POSIX file access and the Linux font code for wasm.
   - They drop `-fstack-protector` and an unhandled-CPU assert in Skia's gn file.
   - pdfium-binaries' newer `clang_rt.patch` does not apply to this revision and is not needed.
2. `patches/wasm-config.gn` becomes `//build/config/wasm/BUILD.gn`.
   - It sets `_POSIX_C_SOURCE=200112` for OpenJPEG.
   - It adds `-sSUPPORT_LONGJMP=wasm -sWASM_LEGACY_EXCEPTIONS=0`, which compiles setjmp/longjmp to
     standardized wasm exception handling (exnref) instead of JavaScript.
3. `scripts/fetch-pdfium.sh` checks out `third_party/simdutf` at the DEPS revision.
   - `testing/BUILD.gn` names it unconditionally, but DEPS fetches it only with V8.
   - The script also fetches gsutil once before the sync, because a fresh depot_tools races
     for its lock in parallel downloads.

### gn args and link

The gn args are `is_debug=false pdf_is_complete_lib=true pdf_enable_v8=false
pdf_enable_xfa=false pdf_use_partition_alloc=false pdf_use_libyuv=false target_os="emscripten"
target_cpu="wasm" is_clang=false use_custom_libcxx=false`.
These are pdfium-binaries' wasm settings; V8 and XFA are off, as in the native build.

The link step is `em++ -O2 -sSUPPORT_LONGJMP=wasm -sWASM_LEGACY_EXCEPTIONS=0 -sSTANDALONE_WASM
-sPURE_WASI --no-entry -sFILESYSTEM=0 -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=16MB
-sMAXIMUM_MEMORY=4GB -sSTACK_SIZE=8MB -Wl,--stack-first`.
It links [`shim/pdfium_wasm.cc`](shim/pdfium_wasm.cc) and `libpdfium.a`.
`--stack-first` puts the 8 MiB stack below the data, so a stack overflow traps on the address
wrap instead of overwriting globals.

### The FreeType crash

The reported crash in `tt_face_build_cmaps` was most likely setjmp/longjmp.
FreeType's cmap validator leaves through `ft_longjmp`, and libjpeg-turbo's fatal errors do too.
Under WASI without exception handling, a longjmp cannot work.

With wasm exceptions, both paths recover. `scripts/fixtures/make_malformed.py` builds two fixtures:

- a font whose format 4 cmap the validator rejects (the host's FreeType keeps 3 of its 5
  charmaps);
- a JPEG that libjpeg stops on (`djpeg`: "Invalid component ID 2 in SOS").

Both pages match native exactly, and
`recovers_from_longjmp_in_libjpeg_and_freetype` covers them.
That the longjmp itself runs is inferred from the source and from these effects; it is not
instrumented.

### Why not wasi-sdk

wasi-sdk was not tried.
ICU and abseil, which pdfium links, use `std::mutex`, which wasi-sdk's single-threaded libc++ for
`wasm32-wasip1` does not provide.
Emscripten's libc++ stubs it out, and pdfium-binaries already proves the Emscripten gn path.

### Imports

The module imports 12 functions, and the host implements all of them itself; there is no
wasmtime-wasi:

- **Seven WASI calls:**
  - `fd_write` keeps at most 16 KiB, only for fds 1 and 2, and at most 16 buffers a call.
  - `fd_read`, `fd_seek` and `fd_close` fail.
  - `clock_time_get` returns the time.
  - `environ_*` reports an empty environment.
- **Three directory syscalls** Emscripten's libc leaves behind, which always fail with ENOSYS.
- **Two calls that read the host's optional fallback font.**

Nothing imports `path_open`, sockets or random numbers, and no preopened directory exists.
The shim replaces pdfium's system-font lookup with an `FPDF_SYSFONTINFO` that never enumerates
fonts.

## 2. Host crate

[`crates/pdfium-wasm`](crates/pdfium-wasm/src/lib.rs) exposes these operations:

- `Sandbox::new()` loads the module once.
- `Sandbox::open(bytes, Limits)` opens a document in a new instance.
- `Document` offers `page_count`, `is_encrypted`, `page_size`, `page_text(page, max_chars)` and
  `render_page(page, dpi, max_edge)`.

They mirror pdfium-embed, including its text bound, its render-size arithmetic and pdfium-render's
render flags (annotations, form fields, RGBA byte order).

### Limits

- **Memory cap:** a `ResourceLimiter` traps at the first growth past `Limits::memory_bytes`, or
  any growth the system refuses.
  - pdfium stops at that allocation instead of carrying on with a null pointer, so a partly
    drawn page cannot come back as success.
  - The host copies text and pixels out only after checking the span against linear memory, so
    its own allocations stay within the cap.
  - A process holding N documents needs N × cap, plus each caller's input and output copies,
    plus wasmtime's own overhead.
- **Deadline and cancellation:** epoch interruption.
  - A thread advances the epoch every 2 ms, and each store's callback checks the document's
    wall-clock deadline and its `CancelToken`, which any thread can set.
  - Each call also checks both before it starts and before it returns, so a cancelled or
    expired document never returns a result.
  - The sandbox and every document share the ticker thread, so a document keeps its deadline
    after its sandbox is dropped.
  - Host-side work is not interruptible, so it is kept small: copying a result out, and a
    bounded `fd_write`.
- **Failure:** a trap, a deadline, a cancellation or a failed allocation poisons the `Document`.
  - A poisoned `Document` refuses further calls, and dropping it frees the instance.
  - A missing page, or a page with too much text, fails only that call.
- **Capabilities:** none beyond the imports above. Fonts are pdfium's compiled-in base-14 and
  substitute fonts. An optional fallback font is passed in as bytes, and an instance reads it
  only when a document needs it.

### pdfium-render or a C ABI

The module exports a thin C ABI.
pdfium-render cannot run inside the module: on `wasm32` it binds pdfium through wasm-bindgen,
js-sys and web-sys unconditionally, and its static-link feature is gated off for `wasm32`.

Running it in the guest would mean forking it, plus a second toolchain (a Rust guest linked with
Emscripten's C++).
The shim is about 200 lines of C++ against pdfium's public API.
Each operation crosses the boundary once, and loops such as text extraction stay inside the
module.

### Differences from pdfium-embed's contract

- **Passwords:** a document that needs a password fails with `Error::Password`, while
  pdfium-embed can open it with a password. Neither cr nor this spike passes one.
- **Page size:** the shim reads it without parsing the page's content, unlike pdfium-render.
- **Render size:** renders are capped at 16 384 pixels an edge; cr asks for 2048.
- **Fonts:** wasm sees no system fonts; see [Correctness](#5-correctness).

## 3. Safety

All 18 tests pass (`cargo test -p pdfium-wasm`), with fixtures committed in
`crates/pdfium-wasm/tests/fixtures/`. These are the safety tests:

| Test | Hostile input | Result |
|---|---|---|
| `a_call_over_the_memory_cap_fails_alone` | `membomb.pdf`: 16 M line segments, 288 MB of content stream from a 700 KB file | `MemoryLimit` at the 256 MiB cap, document poisoned; a plain document then reads correctly in the same sandbox |
| `a_cap_below_the_initial_memory_fails_at_open` | cap 8 MiB, below the module's 16 MiB | `MemoryLimit` at open |
| `a_call_past_its_deadline_fails_alone` | `hang.pdf`: a function shading whose PostScript function has a million operators | `Timeout` while the render runs in pdfium, within 2 s of the 1 s deadline; next document fine |
| `a_document_keeps_its_deadline_after_its_sandbox_is_dropped` | `hang.pdf`, rendered after its `Sandbox` is dropped | `Timeout` while the render runs |
| `another_thread_cancels_a_running_call` | `hang.pdf`, cancelled from another thread 500 ms into the render | `Cancelled` within 2 s of the cancel, while the render runs |
| `a_cancelled_document_refuses_even_a_quick_call` | `page_count` after cancelling | `Cancelled`, document poisoned |
| `a_trap_inside_pdfium_fails_alone` (unit test) | `pw_test_trap`, the `unreachable` a pdfium CHECK failure executes | `Crashed` with that trap, document poisoned; next document fine |
| `hostile_documents_do_not_hold_up_others` | 2 × hang and 2 × membomb rendering, then 4 readers, all concurrent in one sandbox | every reader done before either hung document stops at its 10 s deadline; `Timeout` for each hang, `MemoryLimit` for each membomb |

A test of an interruption also checks that the render had grown the instance's memory, so the
interruption came while pdfium ran rather than from the check before a call.

The smoke tests add the password, unlimited-text, encryption, fallback-font and longjmp cases.

The same hostile files natively, through pdfium-embed in a child process killed after 20 s:

- `membomb.pdf` reached 4.4 GB RSS and was still growing.
- `hang.pdf` was still rendering.

In a service, either one holds pdfium-embed's mutex for its whole duration.

## 4. Speed

### Per page

The per-page times come from the criterion bench
[`crates/bench/benches/pages.rs`](https://github.com/romnn/pdfium-wasm/blob/03838604a465380fd48fd9023a469af923d9b112/crates/bench/benches/pages.rs).
[`scripts/bench-pages.sh`](https://github.com/romnn/pdfium-wasm/blob/03838604a465380fd48fd9023a469af923d9b112/scripts/bench-pages.sh) runs it 5 times as baselines and keeps the
estimates in `results/raw/criterion/`.

Settings are cr's: 144 DPI within a 2048-pixel edge, and 100 000 characters a page.
Each iteration takes the next of up to 10 pages sampled evenly from the document, which stays
open.
`open` loads the document; in wasm it includes instantiating the module and copying the file
into the instance.

Each cell is the median over the 5 runs of criterion's median, in ms, followed by the range over
the runs.
**Wasm memory** is the instance's peak linear memory after reading the text of up to 200 sampled
pages and rendering up to 20 (`bench memory`).

| Document | Text native ms | Text wasm ms | × | Render native ms | Render wasm ms | × | Open native ms | Open wasm ms | Wasm memory MiB |
|---|---|---|---|---|---|---|---|---|---|
| annotation_stamp_with_ap | 0.292 (0.246–0.312) | 0.559 (0.453–0.622) | 1.86× (1.79–2.13) | 8.99 (3.53–12.4) | 11.4 (7.54–12.8) | 1.27× (1.03–2.13) | 0.0996 (0.0931–0.116) | 0.289 (0.284–0.32) | 18 |
| bug_1919 | 0.0256 (0.0231–0.0311) | 0.0509 (0.048–0.0881) | 2.08× (1.99–3.29) | 0.0688 (0.0597–0.0851) | 0.202 (0.165–0.293) | 2.85× (2.64–4.17) | 0.00731 (0.00708–0.0166) | 0.078 (0.0693–0.115) | 16 |
| bug_631912 | 0.0019 (0.00159–0.00291) | 0.00373 (0.0034–0.0057) | 1.96× (1.64–2.14) | 11.2 (9.29–18.6) | 16.9 (14.3–25.9) | 1.63× (0.91–1.93) | 0.00454 (0.00442–0.00579) | 0.0731 (0.0535–0.0838) | 16 |
| fonts-nonembedded | 0.0952 (0.0721–0.12) | 0.0368 (0.0311–0.0518) | 0.39× (0.33–0.59) | 4.29 (0.748–16.8) | 3.63 (1.78–20.2) | 1.18× (0.78–2.37) | 0.00436 (0.00415–0.00814) | 0.0791 (0.0545–0.0912) | 18 |
| fonts-unicode-cyrillic | 1.5 (1.06–2.78) | 2.29 (1.92–4.71) | 1.70× (1.10–1.85) | 16.6 (8.07–25.6) | 17.7 (11.2–23.7) | 1.14× (0.67–1.80) | 0.0544 (0.051–0.105) | 0.294 (0.172–0.451) | 28 |
| fonts-unicode-hiragana | 1.13 (0.579–1.32) | 1.42 (1.18–2.22) | 1.68× (1.15–2.04) | 8.24 (3.35–12.2) | 9.13 (5.83–11.7) | 1.31× (0.69–1.74) | 0.0402 (0.037–0.0478) | 0.163 (0.134–0.24) | 27 |
| fonts-unicode16-full | 1.98 (1.78–2.93) | 3.18 (2.92–3.29) | 1.61× (1.09–1.65) | 5.81 (2.72–8.95) | 8.66 (7.4–13.3) | 1.91× (0.97–3.30) | 13.1 (10.1–15.2) | 26.8 (24–43.8) | 35 |
| image-eso-ar2021-p1-30 | 1.72 (1.28–1.91) | 2.07 (2.01–2.56) | 1.39× (1.08–1.84) | 72.2 (62.5–99.5) | 146 (96.4–157) | 1.83× (1.04–2.51) | 0.816 (0.714–0.905) | 78.4 (47.3–101) | 224 |
| jpx_lzw | 0.00165 (0.00149–0.00309) | 0.0035 (0.00313–0.00649) | 2.10× (1.88–2.18) | 29.8 (23.7–35.8) | 57.8 (39.1–66.6) | 1.65× (1.63–2.02) | 0.00556 (0.00394–0.00677) | 0.082 (0.0677–0.0967) | 25 |
| pages-iso32000-2008 | 1.7 (1.19–2.04) | 2.05 (1.73–2.13) | 1.21× (1.02–1.68) | 18.5 (10.1–21.1) | 18.5 (11.8–22.6) | 1.04× (0.94–1.16) | 18.9 (14.8–24.3) | 40.1 (32.4–63.6) | 53 |
| scan-naca-tr1135 | 1.61 (1.19–2.3) | 2.67 (1.98–4.18) | 1.66× (1.52–3.13) | 45.6 (37–63.3) | 58.3 (51.3–92.8) | 1.31× (1.25–1.46) | 0.0788 (0.0712–0.136) | 4.6 (1.8–5.54) | 37 |
| text-arxiv-attention | 5.41 (3.25–6.48) | 4.9 (3.44–5.58) | 0.98× (0.70–1.06) | 22.7 (16.6–24.4) | 22.7 (16.9–30.6) | 1.10× (0.83–1.26) | 0.408 (0.371–0.489) | 1.05 (0.944–1.39) | 48 |
| text_form_multiple | 0.00388 (0.00362–0.00728) | 0.00735 (0.007–0.0122) | 1.88× (1.62–1.94) | 0.165 (0.108–0.2) | 0.29 (0.228–0.393) | 2.07× (1.42–2.69) | 0.00612 (0.00564–0.00731) | 0.0812 (0.0559–0.0862) | 16 |

Runs: 5; 1-minute load average 19.6–56.8.

Rendering costs 1.04–2.85× native across these documents, with a median of 1.31×.
Text costs 1.21–2.10× on all but two documents, with a median of 1.68×:

- **fonts-nonembedded:** wasm is faster. Native pdfium maps the CJK font to an installed system
  font that it has to load, and wasm has none to load; that native time was not profiled
  further.
- **text-arxiv-attention:** the two measure the same, within the noise.

Notes on the method:

- Criterion repeats the same few pages, so pdfium's caches are warm; a first read of a page
  costs more in both engines.
- The five runs predate the last host change, which moved text decoding into the checked call.
  It changes only how the host converts the text it copies out.
- Native and wasm run seconds apart, not interleaved; the host's load (19.6–56.8) moved between
  runs, which the ranges show.
- In wasm, `open` copies the file into the instance and parses it: 78 ms for the 63 MB file,
  against 0.8 ms natively, where pdfium reads the caller's buffer.
  Loading through `FPDF_LoadCustomDocument` with a host read callback would avoid the copy; not
  tried.

### Startup

| Measure | Median (range) over 5 fresh processes |
|---|---|
| Compile the module into an empty cache, on all 48 cores | 564 ms (534–930) |
| Load the module from that cache (Engine, `Module::new`, link) | 29.7 ms (25.3–38.7) |
| Open the 3-page test fixture (instance, libc init, `FPDF_InitLibrary`, open), median of 200 per process | 0.04 ms (0.03–0.05) |
| Drop a document | 0.01 ms (0.01–0.02) |
| Native pdfium-embed first use (extract the library, dlopen, init) | 6.6 ms (5.0–11.4) |
| Module size, wasm | 3.60 MiB |
| Module size, compiled to native code | 9.79 MiB |

These are release builds, at a load average of 30–33.
Compiling happens once per machine and wasmtime version, since wasmtime's cache keeps the result;
on one core it takes 2.7 s.
Loading happens once per process.
Instantiation is cheap because wasmtime maps the module's initial memory copy-on-write, and
pages are paid as pdfium touches them.

### Throughput under concurrency

Each request opens the paper, renders one page and closes it, over its 15 pages × 4
(`bench parallel`).
Three ways to serve a request are compared:

- **native:** pdfium-embed in-process, behind its process-wide mutex.
- **native-process:** a fresh child of the bench binary per request.
  - It loads pdfium natively, renders, and sends the RGBA pixels back over a pipe.
  - This is the shape of cr's child-process plan, without its rlimits or sandboxing.
- **wasm:** a new instance per request.

| Threads | native | native-process | wasm |
|---|---|---|---|
| 1 | 23.1 (22.5–23.9) | 13.2 (12.7–16.0) | 18.1 (18.0–18.1) |
| 4 | 30.1 (25.8–30.2) | 42.0 (41.7–46.0) | 65.3 (65.1–65.4) |
| 8 | 25.1 (23.9–27.5) | 70.5 (68.9–77.6) | 99.2 (89.6–121.7) |
| 16 | 26.4 (22.4–30.7) | 92.2 (86.5–103.0) | 139.0 (126.2–143.0) |

The table shows pages per second, as the median and range over 3 rounds.
The engines' order rotates each round. The load average was 30.9–35.8.

A long-lived pool of native workers, each reading many documents, would avoid the per-request
process start, but it would also give up the per-request isolation.

### Binary size

Stripped release binaries of a program that only opens a PDF and counts its pages:

| Program | Size |
|---|---|
| With pdfium-embed (embeds the 7.3 MiB `libpdfium.so`) | 10.2 MiB |
| With pdfium-wasm (wasmtime with Cranelift and its cache, plus the 3.6 MiB module) | 16.7 MiB |

The binary carries Cranelift, so that it compiles the module for the CPU it runs on.
Building wasmtime and Cranelift once adds about 2.5 minutes to a clean build.
Debug builds optimize Cranelift (`[profile.dev.package]` in `Cargo.toml`), because unoptimized it
takes over a minute to compile the module.

### SIMD128

An earlier harness compared a `SIMD=1` build with the scalar one and found no consistent
gain: its render ratios of 1.3–2.7× sat within the scalar build's run-to-run noise.
That run used the module before the fallback-font hook; the raw rows are in
`results/raw/simd/speed.jsonl`.
The scalar build stays the default.

## 5. Correctness

`bench compare` covered every corpus document: up to 200 sampled pages each for text and page
size, and up to 20 for pixels.
A text page counts as identical only when both engines read it and the strings are equal.
Pixels are compared byte for byte on the RGBA output.

| Document | Text pages identical | Page sizes identical | Rendered pages pixel-identical |
|---|---|---|---|
| fonts-unicode16-full.pdf (1140 pages) | 200/200 | 200/200 | 20/20 |
| fonts-unicode-cyrillic.pdf | 7/7 | 7/7 | 7/7 |
| fonts-unicode-hiragana.pdf | 4/4 | 4/4 | 4/4 |
| image-eso-ar2021-p1-30.pdf | 30/30 | 30/30 | 20/20 |
| pages-iso32000-2008.pdf (756 pages) | 200/200 | 200/200 | 20/20 |
| scan-naca-tr1135.pdf | 70/70 | 70/70 | 20/20 |
| text-arxiv-attention.pdf | 15/15 | 15/15 | 15/15 |
| 11 files from pdfium's `testing/resources`: JPX, JBIG2, CMYK JPEG, ICCBased, Type 3, embedded and non-embedded CID TrueType, non-embedded TrueType, forms, annotations, rotated text | 11/11 | 11/11 | 11/11 |
| broken-cmap.pdf, broken-jpeg.pdf (generated; exercise longjmp) | 2/2 | 2/2 | 2/2 |
| fonts-nonembedded.pdf (generated) | 1/1 | 1/1 | **0/1** |

Same revision, same AGG rasterizer, same FreeType: the differences come from the environment,
not the compiler.

The one difference is fonts that a document names but does not embed.

**Latin fonts are the same in both, here.**
For a non-CJK charset, native pdfium on Linux uses an installed font whose name matches what the
document asks for.
Otherwise it maps the name to its compiled-in base-14 fonts or generic substitutes, as the wasm
build always does.

None of the corpus' non-embedded Latin fonts matched an installed font, so native used the same
compiled-in fonts as wasm. Those fonts were Arial, Times New Roman, Tahoma, Helvetica, Courier
and Symbol.
That still held for "DejaVuSans" on a host that has DejaVu Sans.
A document naming a font the native host does have, by its exact name, would render
differently.

**CJK fonts differ.**
For CJK charsets, native pdfium takes any installed CJK font; this host has Noto CJK.
pdfium compiles in no CJK font, so the wasm build leaves that text out of the render.
On `fonts-nonembedded.pdf`, 8 104 pixels differed, all on its Japanese line; see
`results/raw/diffs/`.
The extracted text is identical, because it comes from the CMap, not the font.

`SandboxBuilder::fallback_font(bytes)` makes the wasm build draw that text.
With `DroidSansFallbackFull.ttf` the line renders, in that typeface rather than the Mincho serif
native picked, so 10 664 pixels still differ.
TrueType collections (`.ttc`, such as Noto CJK) need more of pdfium's font contract than the shim
implements.

Native output depends on the host's fonts; the wasm build's does not.
In a container image without CJK fonts, native pdfium drops the same text the wasm build does.

## Wasm or a worker process

The review of this spike argued for cr's original plan instead: native pdfium in a killable
child per read.
That plan was not built here, beyond the throughput baseline above.

| | Wasm instance per document | Native worker process per read |
|---|---|---|
| Hang | Epoch deadline, under 1 ms to set up | Parent kills the child |
| Memory blow-up | Exact cap per instance, the same on every OS | `RLIMIT_AS` on Linux; not enforced on macOS; a job object on Windows |
| Crash | A trap, reported as an error | The child dies |
| Exploit | No files, network or syscalls: the module imports none, on every OS | Runs with the user's privileges, unless each OS gets its own sandbox (seccomp or landlock, macOS sandbox, AppContainer) |
| What must be correct | wasmtime and Cranelift, in the host's process | The OS kernel |
| Cost per request | 0.04 ms to create and drop, plus copying the file in | A process start and loading pdfium, then the pixels back over a pipe |
| Throughput at 16 threads | 139 pages/s | 92 pages/s |
| Per page | render 1.0–2.9× native, median 1.3× | native |

The worker isolates at the OS boundary, and wasm in-process does not.
A wasmtime escape would reach the host process, while a pdfium exploit in a worker reaches
everything the user can.
Without per-OS sandboxing, the worker meets the brief's "no network, no files" goal on no
platform.

The two can also be combined: run the wasm sandbox inside a worker.
That keeps the capability-free guest and adds the OS boundary, at the cost of the process start.

## Open risks

- **Keeping up with pdfium.**
  - The build depends on pdfium's gn files and chromium's `build/`, which change under it;
    simdutf already needed a fix.
  - pdfium-binaries maintains the Emscripten patches and updates them as they break, which
    helps.
  - The C ABI uses only pdfium's stable public API, so a pdfium bump no longer has to match
    pdfium-render's pinned ABI.
  - Needs a CI job that builds the module and runs `bench compare` on each bump.
- **Emscripten's `PURE_WASI` is marked experimental.**
  - The module still imports three Emscripten syscalls, stubbed.
  - Emscripten 7.0.3's emsdk ships a binaryen one version newer than it expects, and warns.
  - The pins hold it still.
- **wasmtime as a dependency.**
  - With Cranelift, which compiles the module where it runs, it is most of the 6.5 MiB a
    binary grows by over pdfium-embed.
  - It releases monthly with breaking API changes, and patch releases carry security fixes.
    The crate requires `51.0.0` with Cargo's default caret, so applications pick up 51.x patches;
    a new major is a breaking release of this crate, since `pdfium_wasm::wasmtime` re-exports it.
  - Exceptions need wasmtime's `gc` feature; wasmtime 51 enables them by default, but the
    support is recent.
- **The compile cache.**
  - wasmtime's cache holds native code that it loads without checking, keyed by a hash of the
    module and the engine settings.
  - A cache directory that something else can write could hand the process its own code, so it
    must be as private as the binary; `SandboxBuilder::cache` moves or disables it.
- **Memory.** wasm32 caps an instance at 4 GiB, and peak memory per document was 16–224 MiB here.
- **Not measured:**
  - aarch64, macOS and Windows hosts;
  - a pool of long-lived native workers;
  - wasmtime's pooling allocator;
  - Emscripten `-O3` or LTO;
  - XFA, which is off in both builds;
  - the cost of epoch checks on their own.

## Recommendation

**For cr,** use pdfium-wasm instead of the child-process plan in #194.
It meets all three goals: hangs, memory and crashes are bounded per read, and no files or network
are reachable. Its limits are the same on Linux, macOS and Windows.
It also costs less per read than a process per read, as measured above.
A worker would need a sandbox per OS to keep an exploit away from the user's files, and macOS
would still have no memory cap.

The API matches pdfium-embed's, so `review-ui/src/pdf/pdfium.rs` changes little:
`Fallback` gains timeout, memory and crash cases, and the `wanted()` check can become a
`CancelToken`.
It needs no `dlopen`, so pdfium could also serve the static Linux build that #193 moves to hayro.

Before it ships:

- Run the comparison (`bench compare`) in CI; the `module` workflow already rebuilds the module
  and checks its bytes.

If a wasmtime escape is in cr's threat model, run the sandbox inside a worker instead of choosing
between them.

**For a service** reading many PDFs at once, the global lock goes away and throughput scales with
cores.
Each further pdfium operation, such as text with character boxes or copying page ranges, is one
more shim export over pdfium's public C API.
Size each process for concurrency × memory cap plus output buffers, with a semaphore in front of
the sandbox.

**Hold back** where per-page latency matters more than isolation: rendering costs up to 2.9×
native.
For a request with one render, that is milliseconds to tens of milliseconds.

## Layout

| Path | What |
|---|---|
| `scripts/pins.sh`, `scripts/fetch-pdfium.sh`, `scripts/build-pdfium.sh` | the build, from scratch, into `crates/pdfium-wasm/module/` |
| `patches/` | the patches above |
| `shim/pdfium_wasm.cc` | the C ABI |
| `crates/pdfium-wasm` | the crate; tests in `tests/smoke.rs` and `tests/safety.rs` |
| `scripts/make-fixtures.sh`, `scripts/fixtures/` | the tests' PDFs, in `crates/pdfium-wasm/tests/fixtures/` |
| `crates/bench`, `scripts/bench.py`, `.github/workflows/bench.yaml` | the benchmarks CI records |
| `corpus/fetch.sh` | the public PDFs the benchmarks read (SHA-256 in `SHA256SUMS.public`) |

`build/`, `target/` and the corpus are ignored.
The bench crate takes pdfium-embed from its GitHub repository at a pinned commit.
One test fixture needs the host's DejaVu Sans 2.37.
