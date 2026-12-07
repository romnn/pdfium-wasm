//! pdfium compiled to WASI and run in wasmtime: one instance per document, each with a memory
//! cap, a wall-clock deadline and cancellation from any thread.
//!
//! A call that goes over the cap, runs past the deadline, is cancelled or crashes inside pdfium
//! fails with an [`Error`], and the [`Document`] it was made on refuses every later call.
//! A missing page or a page with too much text fails only that call.
//! Nothing is shared between documents but the compiled code, so they run concurrently on as many
//! threads as the caller uses.

mod imports;

use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::thread::JoinHandle;
use std::time::{Duration, Instant};
use wasmtime::{Engine, InstancePre, Linker, Memory, Module, Store, TypedFunc, UpdateDeadline};

include!("engine_config.rs");

/// The module compiled at build time; see build.rs.
static COMPILED: &[u8] = include_bytes!(concat!(env!("OUT_DIR"), "/pdfium.cwasm"));

/// How often the epoch advances, which bounds how late a deadline or cancellation is noticed.
const TICK: Duration = Duration::from_millis(2);

/// Why a call failed.
#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("pdfium cannot open the document (FPDF_GetLastError {0})")]
    Open(u32),
    #[error("the document needs a password")]
    Password,
    #[error("page {0} does not exist")]
    Page(u32),
    #[error("pdfium cannot read the text of page {0}")]
    Text(u32),
    #[error("page {page} has more than {max_chars} characters")]
    TextTooLong { page: u32, max_chars: usize },
    #[error("page {0} has no size that can be rendered")]
    RenderSize(u32),
    #[error("the document needed more than its {0} bytes of memory")]
    MemoryLimit(usize),
    #[error("the document ran past its deadline")]
    Timeout,
    #[error("the document was cancelled")]
    Cancelled,
    #[error("pdfium crashed: {0}")]
    Crashed(String),
    #[error("an earlier call on this document failed, so its instance is unusable")]
    Poisoned,
    #[error("wasmtime: {0}")]
    Runtime(String),
}

/// Bounds for one document's instance.
#[derive(Debug, Clone)]
pub struct Limits {
    /// The most linear memory the instance may have, in bytes.
    /// The module starts with 16 MiB, 8 MiB of which is its stack.
    pub memory_bytes: usize,
    /// How long the document may take, from opening it to its last call.
    pub timeout: Duration,
    /// Cancels the document's running and future calls when triggered.
    pub cancel: CancelToken,
}

impl Default for Limits {
    fn default() -> Self {
        Self {
            memory_bytes: 512 * 1024 * 1024,
            timeout: Duration::from_secs(30),
            cancel: CancelToken::default(),
        }
    }
}

/// Cancels a document from another thread.
#[derive(Debug, Clone, Default)]
pub struct CancelToken(Arc<AtomicBool>);

impl CancelToken {
    pub fn cancel(&self) {
        self.0.store(true, Ordering::Relaxed);
    }
}

/// The compiled module and the engine that runs it; open documents from it on any thread.
pub struct Sandbox {
    pre: InstancePre<State>,
    ticker: Arc<Ticker>,
    fallback_font: Option<Arc<[u8]>>,
}

impl Sandbox {
    /// Loads the embedded, precompiled module.
    pub fn new() -> Result<Self, Error> {
        let engine = Engine::new(&engine_config()).map_err(runtime)?;
        // SAFETY: `COMPILED` is the output of `Engine::precompile_module` in build.rs, with
        // the same engine settings and wasmtime version, embedded in this binary.
        let module = unsafe { Module::deserialize(&engine, COMPILED) }.map_err(runtime)?;
        let mut linker = Linker::new(&engine);
        imports::define(&mut linker).map_err(runtime)?;
        let pre = linker.instantiate_pre(&module).map_err(runtime)?;
        let ticker = Arc::new(Ticker::start(engine)?);
        Ok(Self { pre, ticker, fallback_font: None })
    }

    /// Draws CJK text in fonts a document does not embed with `font`, a TrueType or OpenType file
    /// (not a collection). pdfium has no CJK font of its own, so without one that text is left out
    /// of renders; its extracted text is the same either way.
    /// An instance reads the font only when a document needs it.
    #[must_use]
    pub fn with_fallback_font(mut self, font: Vec<u8>) -> Self {
        self.fallback_font = Some(font.into());
        self
    }

    /// Instantiates the module and initializes pdfium without opening a document, to time what
    /// every request pays before its document.
    /// For benchmarks.
    #[doc(hidden)]
    pub fn instantiate(&self, limits: Limits) -> Result<Instance, Error> {
        Ok(Instance { _document: self.instantiate_document(limits)? })
    }

    fn instantiate_document(&self, limits: Limits) -> Result<Document, Error> {
        Document::instantiate(&self.pre, limits, self.fallback_font.clone(), Arc::clone(&self.ticker))
    }

    /// The module's size as built, and compiled to native code, in bytes.
    #[doc(hidden)]
    #[must_use]
    pub fn module_sizes() -> (usize, usize) {
        let wasm = include_str!(concat!(env!("OUT_DIR"), "/pdfium.wasm.len"));
        (wasm.trim().parse().unwrap_or(0), COMPILED.len())
    }

    /// Opens a PDF in a new instance bounded by `limits`.
    pub fn open(&self, bytes: &[u8], limits: Limits) -> Result<Document, Error> {
        if bytes.len() >= limits.memory_bytes {
            return Err(Error::MemoryLimit(limits.memory_bytes));
        }
        let mut document = self.instantiate_document(limits)?;
        let len = u32::try_from(bytes.len()).map_err(|_| Error::MemoryLimit(document.cap()))?;
        let handle = document.call(|store, f| {
            let buffer = f.malloc.call(&mut *store, len)?;
            if buffer == 0 {
                return Err(out_of_memory(store));
            }
            f.memory.write(&mut *store, usize::try_from(buffer)?, bytes)?;
            match f.open.call(&mut *store, (buffer, len))? {
                0 => Ok(Err(f.last_error.call(&mut *store, ())?.cast_unsigned())),
                handle => Ok(Ok(handle)),
            }
        })?;
        // pdfium's FPDF_ERR_PASSWORD.
        let handle = handle.map_err(|code| if code == 4 { Error::Password } else { Error::Open(code) })?;
        document.handle = handle;
        Ok(document)
    }
}

/// An instance with pdfium initialized and no document; dropping it frees the instance.
/// For benchmarks.
#[doc(hidden)]
pub struct Instance {
    _document: Document,
}

/// Advances the engine's epoch every [`TICK`], so that running code checks its deadline.
/// The sandbox and every document hold it, so it runs while any of them can still run code.
struct Ticker {
    stop: Arc<AtomicBool>,
    thread: Option<JoinHandle<()>>,
}

impl Ticker {
    fn start(engine: Engine) -> Result<Self, Error> {
        let stop = Arc::new(AtomicBool::new(false));
        let thread = std::thread::Builder::new()
            .name("pdfium-wasm-epoch".into())
            .spawn({
                let stop = Arc::clone(&stop);
                move || {
                    while !stop.load(Ordering::Relaxed) {
                        std::thread::sleep(TICK);
                        engine.increment_epoch();
                    }
                }
            })
            .map_err(|err| Error::Runtime(format!("spawn the epoch thread: {err}")))?;
        Ok(Self { stop, thread: Some(thread) })
    }
}

impl Drop for Ticker {
    fn drop(&mut self) {
        self.stop.store(true, Ordering::Relaxed);
        if let Some(thread) = self.thread.take() {
            let _ = thread.join();
        }
    }
}

/// What the host keeps for one instance.
struct State {
    limiter: Limiter,
    started: Instant,
    deadline: Instant,
    cancel: CancelToken,
    /// Set when the epoch callback stopped the instance, and why.
    interrupted: Option<Interrupt>,
    /// What the module wrote to stdout and stderr.
    output: Vec<u8>,
    fallback_font: Option<Arc<[u8]>>,
}

impl State {
    /// Whether the document is cancelled or past its deadline; records which.
    fn check_interrupt(&mut self) -> bool {
        if self.interrupted.is_none() {
            if self.cancel.0.load(Ordering::Relaxed) {
                self.interrupted = Some(Interrupt::Cancelled);
            } else if Instant::now() >= self.deadline {
                self.interrupted = Some(Interrupt::Timeout);
            }
        }
        self.interrupted.is_some()
    }
}

#[derive(Debug, Clone, Copy)]
enum Interrupt {
    Timeout,
    Cancelled,
}

/// Traps on memory growth past the cap, or growth the system refuses, and remembers that it did.
///
/// Trapping stops pdfium at the allocation, rather than letting it carry on with a null pointer
/// and return a page it rendered only in part.
struct Limiter {
    cap: usize,
    exceeded: bool,
}

impl wasmtime::ResourceLimiter for Limiter {
    fn memory_growing(&mut self, _: usize, desired: usize, _: Option<usize>) -> wasmtime::Result<bool> {
        if desired > self.cap {
            self.exceeded = true;
            wasmtime::bail!("memory would grow to {desired} bytes, past the cap of {}", self.cap);
        }
        Ok(true)
    }

    fn memory_grow_failed(&mut self, error: wasmtime::Error) -> wasmtime::Result<()> {
        self.exceeded = true;
        Err(error)
    }

    // The module's table has a fixed size, so it never grows.
    fn table_growing(&mut self, _: usize, _: usize, _: Option<usize>) -> wasmtime::Result<bool> {
        Ok(true)
    }
}

/// The module's exports.
#[derive(Clone)]
struct Exports {
    memory: Memory,
    malloc: TypedFunc<u32, u32>,
    free: TypedFunc<u32, ()>,
    open: TypedFunc<(u32, u32), i32>,
    last_error: TypedFunc<(), i32>,
    page_count: TypedFunc<i32, i32>,
    is_encrypted: TypedFunc<i32, i32>,
    page_size: TypedFunc<(i32, i32, u32), i32>,
    page_text: TypedFunc<(i32, i32, i32, u32), i32>,
    render: TypedFunc<(i32, i32, i32, i32, u32), i32>,
    bitmap_destroy: TypedFunc<i32, ()>,
    test_trap: TypedFunc<(), ()>,
    test_spin: TypedFunc<i32, i32>,
}

/// One open PDF in its own instance.
pub struct Document {
    store: Store<State>,
    exports: Exports,
    handle: i32,
    /// Eight bytes in linear memory for out-parameters.
    scratch: u32,
    poisoned: bool,
    _ticker: Arc<Ticker>,
}

/// pdfium's codes for a failed call; see `shim/pdfium_wasm.cc`.
const PW_ERR_PAGE: i32 = -2;
const PW_ERR_TEXT_TOO_LONG: i32 = -4;
const PW_ERR_ALLOC: i32 = -5;

/// Records an allocation pdfium could not make, so that [`Document::call`] reports it as the
/// memory limit and poisons the document.
fn out_of_memory(store: &mut Store<State>) -> wasmtime::Error {
    store.data_mut().limiter.exceeded = true;
    wasmtime::format_err!("pdfium could not allocate memory")
}

/// Copies `len` bytes at the guest pointer `at` out of linear memory.
/// The span comes from the module, so it is checked against linear memory before the host
/// allocates anything, which keeps host allocations within the memory cap.
fn copy_out(store: &Store<State>, memory: &Memory, at: u32, len: usize) -> wasmtime::Result<Vec<u8>> {
    let start = usize::try_from(at)?;
    let span = start
        .checked_add(len)
        .and_then(|end| memory.data(store).get(start..end))
        .ok_or_else(|| wasmtime::format_err!("the module returned a span outside its memory"))?;
    let mut bytes = Vec::new();
    bytes.try_reserve_exact(span.len())?;
    bytes.extend_from_slice(span);
    Ok(bytes)
}

impl Document {
    fn instantiate(
        pre: &InstancePre<State>,
        limits: Limits,
        fallback_font: Option<Arc<[u8]>>,
        ticker: Arc<Ticker>,
    ) -> Result<Self, Error> {
        let now = Instant::now();
        let cap = limits.memory_bytes;
        let mut store = Store::new(
            pre.module().engine(),
            State {
                limiter: Limiter { cap, exceeded: false },
                started: now,
                deadline: now + limits.timeout,
                cancel: limits.cancel,
                interrupted: None,
                output: Vec::new(),
                fallback_font,
            },
        );
        store.limiter(|state| &mut state.limiter);
        store.set_epoch_deadline(1);
        store.epoch_deadline_callback(|mut hook| {
            Ok(match hook.data_mut().check_interrupt() {
                true => UpdateDeadline::Interrupt,
                false => UpdateDeadline::Continue(1),
            })
        });

        let instance = match pre.instantiate(&mut store) {
            Ok(instance) => instance,
            // The initial memory alone is over the cap.
            Err(_) if store.data().limiter.exceeded => return Err(Error::MemoryLimit(cap)),
            Err(err) => return Err(runtime(err)),
        };
        let exports = Exports {
            memory: instance
                .get_memory(&mut store, "memory")
                .ok_or_else(|| Error::Runtime("the module exports no memory".into()))?,
            malloc: typed(&instance, &mut store, "malloc")?,
            free: typed(&instance, &mut store, "free")?,
            open: typed(&instance, &mut store, "pw_open")?,
            last_error: typed(&instance, &mut store, "pw_last_error")?,
            page_count: typed(&instance, &mut store, "pw_page_count")?,
            is_encrypted: typed(&instance, &mut store, "pw_is_encrypted")?,
            page_size: typed(&instance, &mut store, "pw_page_size")?,
            page_text: typed(&instance, &mut store, "pw_page_text")?,
            render: typed(&instance, &mut store, "pw_render")?,
            bitmap_destroy: typed(&instance, &mut store, "pw_bitmap_destroy")?,
            test_trap: typed(&instance, &mut store, "pw_test_trap")?,
            test_spin: typed(&instance, &mut store, "pw_test_spin")?,
        };
        let initialize: TypedFunc<(), ()> = typed(&instance, &mut store, "_initialize")?;
        let init: TypedFunc<(), ()> = typed(&instance, &mut store, "pw_init")?;
        let mut document =
            Self { store, exports, handle: 0, scratch: 0, poisoned: false, _ticker: ticker };
        document.scratch = document.call(|store, f| {
            initialize.call(&mut *store, ())?;
            init.call(&mut *store, ())?;
            match f.malloc.call(&mut *store, 8)? {
                0 => Err(out_of_memory(store)),
                scratch => Ok(scratch),
            }
        })?;
        Ok(document)
    }

    fn cap(&self) -> usize {
        self.store.data().limiter.cap
    }

    /// Runs `f` on the instance and turns a trap into the [`Error`] that caused it.
    /// A trap, a deadline, a cancellation or a failed allocation poisons the document.
    ///
    /// The epoch callback interrupts running code only at ticks, so the deadline and the cancel
    /// token are also checked before the call starts and before its result is returned.
    fn call<R>(
        &mut self,
        f: impl FnOnce(&mut Store<State>, &Exports) -> wasmtime::Result<R>,
    ) -> Result<R, Error> {
        if self.poisoned {
            return Err(Error::Poisoned);
        }
        let exports = self.exports.clone();
        let result = match self.store.data_mut().check_interrupt() {
            true => Err(wasmtime::format_err!("interrupted before the call")),
            false => f(&mut self.store, &exports),
        };
        let result = match self.store.data_mut().check_interrupt() {
            true => Err(wasmtime::format_err!("interrupted after the call")),
            false => result,
        };
        let state = self.store.data();
        let error = match (result, state.interrupted, state.limiter.exceeded) {
            (Ok(value), _, false) => return Ok(value),
            (_, Some(Interrupt::Timeout), _) => Error::Timeout,
            (_, Some(Interrupt::Cancelled), _) => Error::Cancelled,
            (_, None, true) => Error::MemoryLimit(state.limiter.cap),
            (Err(err), None, false) => match err.downcast_ref::<wasmtime::Trap>() {
                Some(trap) => Error::Crashed(trap.to_string()),
                None => Error::Runtime(format!("{err:#}")),
            },
        };
        self.poisoned = true;
        Err(error)
    }

    /// The number of pages.
    pub fn page_count(&mut self) -> Result<u32, Error> {
        let handle = self.handle;
        let count = self.call(|store, f| f.page_count.call(store, handle))?;
        Ok(u32::try_from(count).unwrap_or(0))
    }

    /// Whether the document has an encryption dictionary, even with an empty user password.
    pub fn is_encrypted(&mut self) -> Result<bool, Error> {
        let handle = self.handle;
        Ok(self.call(|store, f| f.is_encrypted.call(store, handle))? != 0)
    }

    /// The page's width and height in points, after its rotation.
    pub fn page_size(&mut self, page: u32) -> Result<(f32, f32), Error> {
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let bytes = self.call(|store, f| {
            let code = f.page_size.call(&mut *store, (handle, index, scratch))?;
            let mut bytes = [0u8; 8];
            f.memory.read(&*store, usize::try_from(scratch)?, &mut bytes)?;
            Ok((code, bytes))
        })?;
        match bytes {
            (0, b) => Ok((
                f32::from_le_bytes([b[0], b[1], b[2], b[3]]),
                f32::from_le_bytes([b[4], b[5], b[6], b[7]]),
            )),
            _ => Err(Error::Page(page)),
        }
    }

    /// The page's text inside its bounding box, failing without reading it when the page has
    /// more than `max_chars` characters; as pdfium-embed's `page_text_limited`.
    pub fn page_text(&mut self, page: u32, max_chars: usize) -> Result<String, Error> {
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let limit = i32::try_from(max_chars).unwrap_or(i32::MAX);
        let text = self.call(|store, f| {
            match f.page_text.call(&mut *store, (handle, index, limit, scratch))? {
                0 => {}
                PW_ERR_ALLOC => return Err(out_of_memory(store)),
                code => return Ok(Err(code)),
            }
            let (buffer, units) = read_pair(store, &f.memory, scratch)?;
            // pdfium writes each character as at most two UTF-16 units, plus at most one
            // separator before it, so more units than that means more characters than allowed.
            if usize::try_from(units)? > max_chars.saturating_mul(4).saturating_add(2) {
                f.free.call(&mut *store, buffer)?;
                return Ok(Err(PW_ERR_TEXT_TOO_LONG));
            }
            let bytes = copy_out(store, &f.memory, buffer, usize::try_from(units)?.saturating_mul(2))?;
            f.free.call(&mut *store, buffer)?;
            let text = decode_text(&bytes)?;
            if text.chars().count() > max_chars {
                return Ok(Err(PW_ERR_TEXT_TOO_LONG));
            }
            Ok(Ok(text))
        })?;
        match text {
            Ok(text) => Ok(text),
            Err(PW_ERR_PAGE) => Err(Error::Page(page)),
            Err(PW_ERR_TEXT_TOO_LONG) => Err(Error::TextTooLong { page, max_chars }),
            Err(_) => Err(Error::Text(page)),
        }
    }

    /// Renders the page to RGBA at `dpi`, scaled down to fit `max_edge` pixels; as
    /// pdfium-embed's `render_page`.
    pub fn render_page(&mut self, page: u32, dpi: u16, max_edge: u32) -> Result<RenderedPage, Error> {
        let (width_pts, height_pts) = self.page_size(page)?;
        let (width, height) = render_dimensions(width_pts, height_pts, dpi, max_edge)
            .ok_or(Error::RenderSize(page))?;
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let rgba = self.call(|store, f| {
            match f.render.call(&mut *store, (handle, index, width, height, scratch))? {
                0 => {}
                PW_ERR_ALLOC => return Err(out_of_memory(store)),
                code => return Ok(Err(code)),
            }
            let (bitmap, pixels) = read_pair(store, &f.memory, scratch)?;
            let len = usize::try_from(width)? * usize::try_from(height)? * 4;
            let rgba = copy_out(store, &f.memory, pixels, len)?;
            f.bitmap_destroy.call(&mut *store, bitmap.cast_signed())?;
            Ok(Ok(rgba))
        })?;
        match rgba {
            Ok(rgba) => Ok(RenderedPage {
                width: width.cast_unsigned(),
                height: height.cast_unsigned(),
                rgba,
                width_pts,
                height_pts,
            }),
            Err(PW_ERR_PAGE) => Err(Error::Page(page)),
            Err(_) => Err(Error::RenderSize(page)),
        }
    }

    /// The instance's linear memory in bytes.
    /// It never shrinks, so this is its peak.
    pub fn memory_bytes(&self) -> usize {
        self.exports.memory.data_size(&self.store)
    }

    /// What pdfium wrote to stdout and stderr, at most 16 KiB.
    pub fn output(&self) -> &[u8] {
        &self.store.data().output
    }

    /// Traps inside the module, as a CHECK failure in pdfium does.
    /// For tests.
    #[doc(hidden)]
    pub fn test_trap(&mut self) -> Result<(), Error> {
        self.call(|store, f| f.test_trap.call(store, ()))
    }

    /// Loops inside the module until the deadline or a cancellation stops it.
    /// For tests.
    #[doc(hidden)]
    pub fn test_spin(&mut self) -> Result<(), Error> {
        self.call(|store, f| f.test_spin.call(store, 1)).map(drop)
    }
}

/// A rendered page: `width` x `height` RGBA pixels, rows top to bottom.
#[derive(Clone)]
pub struct RenderedPage {
    pub width: u32,
    pub height: u32,
    pub rgba: Vec<u8>,
    pub width_pts: f32,
    pub height_pts: f32,
}

impl std::fmt::Debug for RenderedPage {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("RenderedPage")
            .field("width", &self.width)
            .field("height", &self.height)
            .field("width_pts", &self.width_pts)
            .field("height_pts", &self.height_pts)
            .finish_non_exhaustive()
    }
}

fn typed<P, R>(
    instance: &wasmtime::Instance,
    store: &mut Store<State>,
    name: &str,
) -> Result<TypedFunc<P, R>, Error>
where
    P: wasmtime::WasmParams,
    R: wasmtime::WasmResults,
{
    instance
        .get_typed_func(store, name)
        .map_err(|err| Error::Runtime(format!("export {name}: {err:#}")))
}

/// pdfium's UTF-16LE text as a string, with trailing NULs dropped, allocating fallibly.
/// As in pdfium-render, text with an unpaired surrogate reads as empty.
fn decode_text(bytes: &[u8]) -> wasmtime::Result<String> {
    let mut text = String::new();
    // A UTF-16 unit becomes at most three bytes of UTF-8.
    text.try_reserve_exact(bytes.len() / 2 * 3)?;
    let units = bytes.as_chunks::<2>().0.iter().map(|unit| u16::from_le_bytes(*unit));
    for decoded in char::decode_utf16(units) {
        let Ok(c) = decoded else {
            return Ok(String::new());
        };
        text.push(c);
    }
    text.truncate(text.trim_end_matches('\0').len());
    Ok(text)
}

fn read_pair(store: &Store<State>, memory: &Memory, at: u32) -> wasmtime::Result<(u32, u32)> {
    let mut bytes = [0u8; 8];
    memory.read(store, usize::try_from(at)?, &mut bytes)?;
    Ok((
        u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]),
        u32::from_le_bytes([bytes[4], bytes[5], bytes[6], bytes[7]]),
    ))
}

fn page_index(page: u32) -> Result<i32, Error> {
    i32::try_from(page).map_err(|_| Error::Page(page))
}

fn runtime(err: wasmtime::Error) -> Error {
    Error::Runtime(format!("{err:#}"))
}

/// The pixel size pdfium-embed renders a page at: `dpi`, scaled down to fit `max_edge`.
fn render_dimensions(width_pts: f32, height_pts: f32, dpi: u16, max_edge: u32) -> Option<(i32, i32)> {
    if !width_pts.is_finite() || !height_pts.is_finite() || width_pts <= 0.0 || height_pts <= 0.0 {
        return None;
    }
    if dpi == 0 || max_edge == 0 {
        return None;
    }
    let width = f64::from(width_pts) * f64::from(dpi) / 72.0;
    let height = f64::from(height_pts) * f64::from(dpi) / 72.0;
    let maximum = f64::from(max_edge).min(f64::from(i32::MAX));
    let scale = (maximum / width.max(height)).min(1.0);
    #[expect(clippy::cast_possible_truncation, reason = "rounded and clamped to the i32 range")]
    let size = |edge: f64| (edge * scale).round().clamp(1.0, maximum) as i32;
    Some((size(width), size(height)))
}
