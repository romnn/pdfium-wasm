//! One document in its own instance, and the host state behind it.

use super::geometry::{PageGeometry, PageRect};
use super::slots::Slot;
use super::words::{self, PageWord};
use super::{CancelToken, Error, Limits, Sandbox, Ticker};
use std::sync::Arc;
use std::time::{Duration, Instant};
use wasmtime::{Memory, Store, TypedFunc, UpdateDeadline};

/// The shim's codes for a failed call; see `shim/pdfium_wasm.cc`.
const PW_ERR_PAGE: i32 = -2;
const PW_ERR_TEXT_TOO_LONG: i32 = -4;
const PW_ERR_ALLOC: i32 = -5;
const PW_ERR_TOO_LARGE: i32 = -7;

/// The bytes of every record the shim writes, a character, a text run or a page's geometry: five
/// four-byte words.
const RECORD_BYTES: usize = 20;

/// The bytes in linear memory for out-parameters, enough for `pw_page_geometry`'s.
const SCRATCH_BYTES: u32 = 20;

/// The character pdfium puts in place of a hyphen at the end of a line, after which it generates
/// no line break.
/// The shim leaves it to these hyphens, and writes them as hyphens in texts.
pub(super) const LINE_END_HYPHEN_MARK: char = '\u{2}';

/// pdfium's `FPDF_ERR_PASSWORD`.
const FPDF_ERR_PASSWORD: u32 = 4;

/// What the host keeps for one instance.
pub(super) struct State {
    limiter: Limiter,
    pub(super) started: Instant,
    /// `None` when the timeout is too long to have one.
    deadline: Option<Instant>,
    /// How long one call may take.
    call_timeout: Option<Duration>,
    /// When the running call must end; `None` between calls, or without a call timeout.
    call_deadline: Option<Instant>,
    cancel: CancelToken,
    /// Set when the document was cancelled or ran past its deadline, and which.
    interrupted: Option<Interrupt>,
    /// What the module wrote to stdout and stderr.
    pub(super) output: Vec<u8>,
    pub(super) fallback_font: Option<Arc<[u8]>>,
    /// The PDF `pw_copy_pages` is saving, while it runs.
    pub(super) copy: Option<CopySink>,
}

/// The PDF the module streams to the host through `pdfium_host.copy_write`, so that it never
/// sits in linear memory.
pub(super) struct CopySink {
    pub(super) bytes: Vec<u8>,
    /// The caller's `max_bytes`, which the copy may not grow past.
    pub(super) max: usize,
}

impl State {
    /// Whether the document is cancelled, or past its deadline or the running call's; records
    /// which.
    fn check_interrupt(&mut self) -> bool {
        if self.interrupted.is_none() {
            let now = Instant::now();
            let past = |deadline: Option<Instant>| deadline.is_some_and(|deadline| now >= deadline);
            // The document's deadline wins over the call's, since past it no call can run.
            if self.cancel.is_cancelled() {
                self.interrupted = Some(Interrupt::Cancelled);
            } else if past(self.deadline) {
                self.interrupted = Some(Interrupt::Timeout);
            } else if past(self.call_deadline) {
                self.interrupted = Some(Interrupt::CallTimeout);
            }
        }
        self.interrupted.is_some()
    }
}

#[derive(Debug, Clone, Copy)]
enum Interrupt {
    Timeout,
    CallTimeout,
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
    fn memory_growing(
        &mut self,
        _: usize,
        desired: usize,
        _: Option<usize>,
    ) -> wasmtime::Result<bool> {
        if desired > self.cap {
            self.exceeded = true;
            wasmtime::bail!(
                "memory would grow to {desired} bytes, past the cap of {}",
                self.cap
            );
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
    open_password: TypedFunc<(u32, u32, u32), i32>,
    last_error: TypedFunc<(), i32>,
    page_count: TypedFunc<i32, i32>,
    is_encrypted: TypedFunc<i32, i32>,
    page_size: TypedFunc<(i32, i32, u32), i32>,
    page_text: TypedFunc<(i32, i32, i32, u32), i32>,
    page_chars: TypedFunc<(i32, i32, i32, u32), i32>,
    page_segments: TypedFunc<(i32, i32, i32, u32), i32>,
    page_geometry: TypedFunc<(i32, i32, u32), i32>,
    copy_pages: TypedFunc<(i32, i32, i32), i32>,
    render: TypedFunc<(i32, i32, i32, i32, u32), i32>,
    bitmap_destroy: TypedFunc<i32, ()>,
    #[cfg_attr(
        not(test),
        expect(dead_code, reason = "only the unit tests trap on purpose")
    )]
    test_trap: TypedFunc<(), ()>,
}

/// A page's size in points (1/72 inch), after its rotation.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct PageSize {
    /// The width in points.
    pub width_pts: f32,
    /// The height in points.
    pub height_pts: f32,
}

/// One text run of a page: a stretch of consecutive characters that one text object, such as one
/// `Tj` in the content stream, drew.
#[derive(Debug, Clone, PartialEq)]
pub struct TextSegment {
    /// The run's characters, with a space at the end when one follows the run on the page.
    pub text: String,
    /// The box around the run's glyphs, in page coordinates.
    pub bounds: PageRect,
}

/// One character of a page's text.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct PageChar {
    /// The character, or `None` when pdfium's code point is not a Unicode scalar value, such as
    /// half of a surrogate pair without the other half.
    pub unicode: Option<char>,
    /// The character's tight box around its glyph, in page coordinates.
    /// pdfium generates the spaces and line breaks between words and lines, and their boxes may
    /// be empty.
    pub bounds: PageRect,
}

/// A rendered page: `width` x `height` RGBA pixels, rows top to bottom.
#[derive(Clone)]
pub struct RenderedPage {
    /// The width in pixels.
    pub width: u32,
    /// The height in pixels.
    pub height: u32,
    /// The pixels, four bytes each, `width * 4` bytes a row.
    pub rgba: Vec<u8>,
    /// The page's size in points, which the pixel size was scaled from.
    pub size: PageSize,
}

impl std::fmt::Debug for RenderedPage {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("RenderedPage")
            .field("width", &self.width)
            .field("height", &self.height)
            .field("size", &self.size)
            .finish_non_exhaustive()
    }
}

/// One open PDF in its own instance.
///
/// Calls run on the caller's thread; open one document per thread to read documents in
/// parallel.
pub struct Document {
    store: Store<State>,
    exports: Exports,
    handle: i32,
    /// [`SCRATCH_BYTES`] in linear memory for out-parameters.
    scratch: u32,
    poisoned: bool,
    #[expect(
        dead_code,
        reason = "keeps the epoch advancing while the document can run code"
    )]
    ticker: Arc<Ticker>,
    /// The document's place among its sandbox's open documents, if the sandbox bounds them;
    /// last, so the instance is gone before the place is given back.
    slot: Option<Slot>,
}

impl Document {
    /// Instantiates the module, initializes pdfium and opens `bytes` in it, with `password` if
    /// there is one.
    pub(super) fn open(
        sandbox: &Sandbox,
        bytes: &[u8],
        password: Option<&str>,
        limits: Limits,
    ) -> Result<Self, Error> {
        // pdfium reads the password up to its first NUL, so one with a NUL cannot be the one meant.
        if password.is_some_and(|password| password.contains('\0')) {
            return Err(Error::Password);
        }
        let cap = limits.memory_bytes;
        let len = u32::try_from(bytes.len())
            .ok()
            .filter(|len| usize::try_from(*len).is_ok_and(|len| len < cap))
            .ok_or(Error::MemoryLimit { cap })?;
        // The document's time starts once it has its place, so waiting does not count against it.
        let slot = sandbox
            .slots
            .as_ref()
            .map(|slots| slots.take(&limits.cancel))
            .transpose()?;
        let mut document = Self::instantiate(sandbox, limits)?;
        document.slot = slot;
        let opened = document.call(|store, f| {
            let buffer = f.malloc.call(&mut *store, len)?;
            if buffer == 0 {
                return Err(out_of_memory(store));
            }
            f.memory
                .write(&mut *store, usize::try_from(buffer)?, bytes)?;
            // The shim takes ownership of the buffer, and frees it if pdfium cannot open it.
            let handle = match password {
                None => f.open.call(&mut *store, (buffer, len))?,
                Some(password) => {
                    let terminated = [password.as_bytes(), b"\0"].concat();
                    let at = f
                        .malloc
                        .call(&mut *store, u32::try_from(terminated.len())?)?;
                    if at == 0 {
                        return Err(out_of_memory(store));
                    }
                    f.memory
                        .write(&mut *store, usize::try_from(at)?, &terminated)?;
                    let handle = f.open_password.call(&mut *store, (buffer, len, at))?;
                    f.free.call(&mut *store, at)?;
                    handle
                }
            };
            match handle {
                0 => Ok(Err(f.last_error.call(&mut *store, ())?.cast_unsigned())),
                handle => Ok(Ok(handle)),
            }
        })?;
        document.handle = opened.map_err(|code| match code {
            FPDF_ERR_PASSWORD => Error::Password,
            code => Error::Open { code },
        })?;
        Ok(document)
    }

    /// Instantiates the module and initializes pdfium, with no document open yet.
    fn instantiate(sandbox: &Sandbox, limits: Limits) -> Result<Self, Error> {
        let pre = &sandbox.pre;
        let now = Instant::now();
        let cap = limits.memory_bytes;
        let mut store = Store::new(
            pre.module().engine(),
            State {
                limiter: Limiter {
                    cap,
                    exceeded: false,
                },
                started: now,
                deadline: now.checked_add(limits.timeout),
                call_timeout: limits.call_timeout,
                call_deadline: None,
                cancel: limits.cancel,
                interrupted: None,
                output: Vec::new(),
                fallback_font: sandbox.fallback_font.clone(),
                copy: None,
            },
        );
        store.limiter(|state| &mut state.limiter);
        store.set_epoch_deadline(1);
        store.epoch_deadline_callback(|mut hook| {
            Ok(if hook.data_mut().check_interrupt() {
                UpdateDeadline::Interrupt
            } else {
                UpdateDeadline::Continue(1)
            })
        });

        let instance = match pre.instantiate(&mut store) {
            Ok(instance) => instance,
            // The initial memory alone is over the cap.
            Err(_) if store.data().limiter.exceeded => return Err(Error::MemoryLimit { cap }),
            Err(err) => return Err(runtime(&err)),
        };
        let exports = Exports {
            memory: instance
                .get_memory(&mut store, "memory")
                .ok_or_else(|| Error::Runtime {
                    message: "the module exports no memory".into(),
                })?,
            malloc: typed(&instance, &mut store, "malloc")?,
            free: typed(&instance, &mut store, "free")?,
            open: typed(&instance, &mut store, "pw_open")?,
            open_password: typed(&instance, &mut store, "pw_open_password")?,
            last_error: typed(&instance, &mut store, "pw_last_error")?,
            page_count: typed(&instance, &mut store, "pw_page_count")?,
            is_encrypted: typed(&instance, &mut store, "pw_is_encrypted")?,
            page_size: typed(&instance, &mut store, "pw_page_size")?,
            page_text: typed(&instance, &mut store, "pw_page_text")?,
            page_chars: typed(&instance, &mut store, "pw_page_chars")?,
            page_segments: typed(&instance, &mut store, "pw_page_segments")?,
            page_geometry: typed(&instance, &mut store, "pw_page_geometry")?,
            copy_pages: typed(&instance, &mut store, "pw_copy_pages")?,
            render: typed(&instance, &mut store, "pw_render")?,
            bitmap_destroy: typed(&instance, &mut store, "pw_bitmap_destroy")?,
            test_trap: typed(&instance, &mut store, "pw_test_trap")?,
        };
        let initialize: TypedFunc<(), ()> = typed(&instance, &mut store, "_initialize")?;
        let init: TypedFunc<(), ()> = typed(&instance, &mut store, "pw_init")?;
        let mut document = Self {
            store,
            exports,
            handle: 0,
            scratch: 0,
            poisoned: false,
            ticker: Arc::clone(&sandbox.ticker),
            slot: None,
        };
        document.scratch = document.call(|store, f| {
            initialize.call(&mut *store, ())?;
            init.call(&mut *store, ())?;
            match f.malloc.call(&mut *store, SCRATCH_BYTES)? {
                0 => Err(out_of_memory(store)),
                scratch => Ok(scratch),
            }
        })?;
        Ok(document)
    }

    /// Runs `f` on the instance and turns a trap into the [`Error`] that caused it.
    /// A trap, a deadline, a cancellation or a failed allocation poisons the document.
    ///
    /// The call's own deadline starts now, so the time between calls does not count against it.
    /// The epoch callback interrupts running code only at ticks, so the deadlines and the cancel
    /// token are also checked before the call starts and before its result is returned.
    fn call<R>(
        &mut self,
        f: impl FnOnce(&mut Store<State>, &Exports) -> wasmtime::Result<R>,
    ) -> Result<R, Error> {
        if self.poisoned {
            return Err(Error::Poisoned);
        }
        let exports = self.exports.clone();
        let state = self.store.data_mut();
        state.call_deadline = state
            .call_timeout
            .and_then(|timeout| Instant::now().checked_add(timeout));
        let result = if self.store.data_mut().check_interrupt() {
            Err(wasmtime::format_err!("interrupted before the call"))
        } else {
            f(&mut self.store, &exports)
        };
        let result = if self.store.data_mut().check_interrupt() {
            Err(wasmtime::format_err!("interrupted after the call"))
        } else {
            result
        };
        self.store.data_mut().call_deadline = None;
        let state = self.store.data();
        let error = match (result, state.interrupted, state.limiter.exceeded) {
            (Ok(value), _, false) => return Ok(value),
            (_, Some(Interrupt::Timeout), _) => Error::Timeout,
            (_, Some(Interrupt::CallTimeout), _) => Error::CallTimeout,
            (_, Some(Interrupt::Cancelled), _) => Error::Cancelled,
            (_, None, true) => Error::MemoryLimit {
                cap: state.limiter.cap,
            },
            (Err(err), None, false) => match err.downcast_ref::<wasmtime::Trap>() {
                Some(trap) => Error::Crashed { trap: *trap },
                None => runtime(&err),
            },
        };
        self.poisoned = true;
        Err(error)
    }

    /// The number of pages.
    ///
    /// # Errors
    ///
    /// Returns an [`Error`] that leaves the document unusable, such as a deadline.
    pub fn page_count(&mut self) -> Result<u32, Error> {
        let handle = self.handle;
        let count = self.call(|store, f| f.page_count.call(store, handle))?;
        Ok(u32::try_from(count).unwrap_or(0))
    }

    /// Whether the document has an encryption dictionary, even one with an empty user password
    /// that opens without asking.
    ///
    /// # Errors
    ///
    /// Returns an [`Error`] that leaves the document unusable, such as a deadline.
    pub fn is_encrypted(&mut self) -> Result<bool, Error> {
        let handle = self.handle;
        Ok(self.call(|store, f| f.is_encrypted.call(store, handle))? != 0)
    }

    /// The page's size, read without parsing the page's content.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Page`] when the page does not exist.
    pub fn page_size(&mut self, page: u32) -> Result<PageSize, Error> {
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let result = self.call(|store, f| {
            let code = f.page_size.call(&mut *store, (handle, index, scratch))?;
            let mut bytes = [0u8; 8];
            f.memory
                .read(&*store, usize::try_from(scratch)?, &mut bytes)?;
            Ok((code, bytes))
        })?;
        match result {
            (0, [w0, w1, w2, w3, h0, h1, h2, h3]) => Ok(PageSize {
                width_pts: f32::from_le_bytes([w0, w1, w2, w3]),
                height_pts: f32::from_le_bytes([h0, h1, h2, h3]),
            }),
            _ => Err(Error::Page { page }),
        }
    }

    /// The page's text inside its bounding box.
    ///
    /// The page's characters are counted before its text is read, so a page with more than
    /// `max_chars` fails without the host allocating its text.
    /// Pass [`usize::MAX`] for no limit.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Page`] when the page does not exist, [`Error::TextTooLong`] when it has
    /// more than `max_chars` characters, and [`Error::Text`] when pdfium cannot read it.
    pub fn page_text(&mut self, page: u32, max_chars: usize) -> Result<String, Error> {
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let limit = i32::try_from(max_chars).unwrap_or(i32::MAX);
        let text = self.call(|store, f| {
            match f
                .page_text
                .call(&mut *store, (handle, index, limit, scratch))?
            {
                0 => {}
                PW_ERR_ALLOC => return Err(out_of_memory(store)),
                code => return Ok(Err(code)),
            }
            let [buffer, units] = read_u32s(store, &f.memory, scratch)?;
            // pdfium writes each character as at most two UTF-16 units, plus at most one
            // separator before it, so more units than that means more characters than allowed.
            if usize::try_from(units)? > max_chars.saturating_mul(4).saturating_add(2) {
                f.free.call(&mut *store, buffer)?;
                return Ok(Err(PW_ERR_TEXT_TOO_LONG));
            }
            let bytes = copy_out(
                store,
                &f.memory,
                buffer,
                usize::try_from(units)?.saturating_mul(2),
            )?;
            f.free.call(&mut *store, buffer)?;
            let text = decode_text(&bytes)?;
            if text.chars().count() > max_chars {
                return Ok(Err(PW_ERR_TEXT_TOO_LONG));
            }
            Ok(Ok(text))
        })?;
        match text {
            Ok(text) => Ok(text),
            Err(PW_ERR_PAGE) => Err(Error::Page { page }),
            Err(PW_ERR_TEXT_TOO_LONG) => Err(Error::TextTooLong { page, max_chars }),
            Err(_) => Err(Error::Text { page }),
        }
    }

    /// Every character of the page, in pdfium's text order, with its box.
    ///
    /// The characters include the spaces and line breaks pdfium generates between words and
    /// lines, and all of the page's text, not only the text inside its visible box.
    /// The page's characters are counted before they are copied, so a page with more than
    /// `max_chars` fails without the host allocating them; pdfium's own reading of the page is
    /// bounded by the memory cap.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Page`] when the page does not exist, [`Error::TextTooLong`] when it has
    /// more than `max_chars` characters, and [`Error::Text`] when pdfium cannot read it.
    pub fn page_chars(&mut self, page: u32, max_chars: usize) -> Result<Vec<PageChar>, Error> {
        let mut chars = self.read_chars(page, max_chars)?;
        for PageChar { unicode, .. } in &mut chars {
            if *unicode == Some(LINE_END_HYPHEN_MARK) {
                *unicode = Some('-');
            }
        }
        Ok(chars)
    }

    /// Reads the page's characters, with [`LINE_END_HYPHEN_MARK`] where a line ends in a hyphen.
    fn read_chars(&mut self, page: u32, max_chars: usize) -> Result<Vec<PageChar>, Error> {
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let limit = i32::try_from(max_chars).unwrap_or(i32::MAX);
        let chars = self.call(|store, f| {
            match f
                .page_chars
                .call(&mut *store, (handle, index, limit, scratch))?
            {
                0 => {}
                PW_ERR_ALLOC => return Err(out_of_memory(store)),
                code => return Ok(Err(code)),
            }
            let [buffer, count] = read_u32s(store, &f.memory, scratch)?;
            let count = usize::try_from(count)?;
            if count > max_chars {
                f.free.call(&mut *store, buffer)?;
                return Ok(Err(PW_ERR_TEXT_TOO_LONG));
            }
            let bytes = copy_out(store, &f.memory, buffer, count * RECORD_BYTES)?;
            f.free.call(&mut *store, buffer)?;
            Ok(Ok(decode_chars(&bytes)?))
        })?;
        match chars {
            Ok(chars) => Ok(chars),
            Err(PW_ERR_PAGE) => Err(Error::Page { page }),
            Err(PW_ERR_TEXT_TOO_LONG) => Err(Error::TextTooLong { page, max_chars }),
            Err(_) => Err(Error::Text { page }),
        }
    }

    /// The page's text runs, in pdfium's order: each stretch of consecutive characters that one
    /// text object, such as one `Tj` in the content stream, drew, with the box around its glyphs.
    /// Generated spaces and line breaks, and glyphs without a size, are in no run's box, and line
    /// breaks are in no run's text.
    ///
    /// The page's characters are counted before anything is copied, so a page with more than
    /// `max_chars` fails without the host allocating its runs.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Page`] when the page does not exist, [`Error::TextTooLong`] when it has
    /// more than `max_chars` characters, and [`Error::Text`] when pdfium cannot read it.
    pub fn page_text_segments(
        &mut self,
        page: u32,
        max_chars: usize,
    ) -> Result<Vec<TextSegment>, Error> {
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let limit = i32::try_from(max_chars).unwrap_or(i32::MAX);
        let segments = self.call(|store, f| {
            match f
                .page_segments
                .call(&mut *store, (handle, index, limit, scratch))?
            {
                0 => {}
                PW_ERR_ALLOC => return Err(out_of_memory(store)),
                code => return Ok(Err(code)),
            }
            let [buffer, count, units] = read_u32s(store, &f.memory, scratch)?;
            let (count, units) = (usize::try_from(count)?, usize::try_from(units)?);
            // The shim's own bounds: a run has at least one character, and a character at most two
            // units.
            if count > max_chars || units > max_chars.saturating_mul(2) {
                f.free.call(&mut *store, buffer)?;
                return Ok(Err(PW_ERR_TEXT_TOO_LONG));
            }
            let bytes = copy_out(store, &f.memory, buffer, count * RECORD_BYTES + units * 2)?;
            f.free.call(&mut *store, buffer)?;
            Ok(Ok(decode_segments(&bytes, count)?))
        })?;
        match segments {
            Ok(segments) => Ok(segments),
            Err(PW_ERR_PAGE) => Err(Error::Page { page }),
            Err(PW_ERR_TEXT_TOO_LONG) => Err(Error::TextTooLong { page, max_chars }),
            Err(_) => Err(Error::Text { page }),
        }
    }

    /// The page's words, in pdfium's text order, each with the box around its glyphs.
    ///
    /// Whitespace, and a character that is not a Unicode scalar value, ends a word, and so does a
    /// hyphen at the end of a line: the two halves of a hyphenated word are two words, the first
    /// of which keeps the hyphen.
    /// A raised or lowered marker that is noticeably smaller than the glyph before it, such as a
    /// footnote number or an exponent stored right after its word, is a word of its own.
    /// A character pdfium has no box for adds to its word's text but not to its box, and a word
    /// none of whose characters has a box is left out.
    ///
    /// # Errors
    ///
    /// Fails as [`Document::page_chars`] does, which it reads the page with.
    pub fn page_words(&mut self, page: u32, max_chars: usize) -> Result<Vec<PageWord>, Error> {
        Ok(words::group(&self.read_chars(page, max_chars)?))
    }

    /// The page's visible box and rotation, which map its characters' boxes onto a render of it.
    ///
    /// A page without a media box has US Letter's, and a crop box that misses the media box
    /// leaves an empty visible box, all zeros.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Page`] when the page does not exist or pdfium cannot load it.
    pub fn page_geometry(&mut self, page: u32) -> Result<PageGeometry, Error> {
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let result = self.call(|store, f| {
            let code = f
                .page_geometry
                .call(&mut *store, (handle, index, scratch))?;
            let mut bytes = [0u8; RECORD_BYTES];
            f.memory
                .read(&*store, usize::try_from(scratch)?, &mut bytes)?;
            if code != 0 {
                return Ok(None);
            }
            let [left, bottom, right, top, turns] = words(bytes);
            let rotation_degrees = match i32::from_le_bytes(turns) {
                0 => 0,
                1 => 90,
                2 => 180,
                3 => 270,
                turns => {
                    return Err(wasmtime::format_err!(
                        "the module returned a rotation of {turns} quarter turns"
                    ));
                }
            };
            Ok(Some(PageGeometry {
                visible_box: PageRect {
                    left: f32::from_le_bytes(left),
                    bottom: f32::from_le_bytes(bottom),
                    right: f32::from_le_bytes(right),
                    top: f32::from_le_bytes(top),
                },
                rotation_degrees,
            }))
        })?;
        result.ok_or(Error::Page { page })
    }

    /// Copies `count` pages, starting at `start`, into a new PDF and returns its bytes.
    ///
    /// The pages look the same, with their form fields and hidden layers, and text stays text.
    /// The new document has none of this one's outline or metadata, nor the form fields of other
    /// pages.
    /// pdfium streams the PDF to the host as it saves it, so the copy takes no linear memory and
    /// the host holds at most `max_bytes` of it.
    ///
    /// # Errors
    ///
    /// Returns [`Error::PageRange`] when the range is empty or ends past the last page,
    /// [`Error::CopyTooLarge`] as soon as the PDF grows past `max_bytes`, and [`Error::Copy`]
    /// when pdfium cannot copy or save the pages.
    pub fn copy_pages(
        &mut self,
        start: u32,
        count: u32,
        max_bytes: usize,
    ) -> Result<Vec<u8>, Error> {
        let handle = self.handle;
        let range = Error::PageRange { start, count };
        let (Ok(first), Ok(len)) = (i32::try_from(start), i32::try_from(count)) else {
            return Err(range);
        };
        let bytes = self.call(|store, f| {
            store.data_mut().copy = Some(CopySink {
                bytes: Vec::new(),
                max: max_bytes,
            });
            let code = f.copy_pages.call(&mut *store, (handle, first, len));
            let copy = store.data_mut().copy.take();
            match code? {
                0 => {}
                PW_ERR_ALLOC => return Err(out_of_memory(store)),
                code => return Ok(Err(code)),
            }
            Ok(Ok(copy.map(|copy| copy.bytes).unwrap_or_default()))
        })?;
        match bytes {
            Ok(bytes) => Ok(bytes),
            Err(PW_ERR_PAGE) => Err(range),
            Err(PW_ERR_TOO_LARGE) => Err(Error::CopyTooLarge { max_bytes }),
            Err(_) => Err(Error::Copy),
        }
    }

    /// Renders the page to RGBA on white, with its annotations and form fields, at `dpi`,
    /// scaled down to fit `max_edge` pixels on its longer side.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Page`] when the page does not exist, and [`Error::RenderSize`] when its
    /// size cannot be rendered: zero, not finite, or over 16 384 pixels on a side.
    pub fn render_page(
        &mut self,
        page: u32,
        dpi: u16,
        max_edge: u32,
    ) -> Result<RenderedPage, Error> {
        let size = self.page_size(page)?;
        let PixelSize { width, height } =
            render_dimensions(size, dpi, max_edge).ok_or(Error::RenderSize { page })?;
        let (handle, scratch) = (self.handle, self.scratch);
        let index = page_index(page)?;
        let rgba = self.call(|store, f| {
            match f
                .render
                .call(&mut *store, (handle, index, width, height, scratch))?
            {
                0 => {}
                PW_ERR_ALLOC => return Err(out_of_memory(store)),
                code => return Ok(Err(code)),
            }
            let [bitmap, pixels] = read_u32s(store, &f.memory, scratch)?;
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
                size,
            }),
            Err(PW_ERR_PAGE) => Err(Error::Page { page }),
            Err(_) => Err(Error::RenderSize { page }),
        }
    }

    /// The instance's linear memory in bytes.
    /// It never shrinks, so this is its peak.
    #[must_use]
    pub fn memory_bytes(&self) -> usize {
        self.exports.memory.data_size(&self.store)
    }

    /// What pdfium wrote to stdout and stderr, at most 16 KiB.
    #[must_use]
    pub fn output(&self) -> &[u8] {
        &self.store.data().output
    }
}

/// Records an allocation pdfium could not make, so that [`Document::call`] reports it as the
/// memory limit and poisons the document.
fn out_of_memory(store: &mut Store<State>) -> wasmtime::Error {
    store.data_mut().limiter.exceeded = true;
    wasmtime::format_err!("pdfium could not allocate memory")
}

/// Copies `len` bytes at the guest pointer `at` out of linear memory.
/// The span comes from the module, so it is checked against linear memory before the host
/// allocates anything, which keeps host allocations within the memory cap.
fn copy_out(
    store: &Store<State>,
    memory: &Memory,
    at: u32,
    len: usize,
) -> wasmtime::Result<Vec<u8>> {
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

/// The shim's UTF-16LE text as a string, with trailing NULs dropped, allocating fallibly.
fn decode_text(bytes: &[u8]) -> wasmtime::Result<String> {
    let mut text = String::new();
    // A UTF-16 unit becomes at most three bytes of UTF-8.
    text.try_reserve_exact(bytes.len() / 2 * 3)?;
    let (units, _) = bytes.as_chunks::<2>();
    text.extend(
        char::decode_utf16(units.iter().map(|unit| u16::from_le_bytes(*unit)))
            .map(|decoded| decoded.unwrap_or(char::REPLACEMENT_CHARACTER)),
    );
    text.truncate(text.trim_end_matches('\0').len());
    Ok(text)
}

/// The characters `pw_page_chars` wrote, allocating fallibly.
fn decode_chars(bytes: &[u8]) -> wasmtime::Result<Vec<PageChar>> {
    let (records, _) = bytes.as_chunks::<RECORD_BYTES>();
    let mut chars = Vec::new();
    chars.try_reserve_exact(records.len())?;
    for record in records {
        let [unicode, left, bottom, right, top] = words(*record);
        chars.push(PageChar {
            unicode: char::from_u32(u32::from_le_bytes(unicode)),
            bounds: PageRect {
                left: f32::from_le_bytes(left),
                bottom: f32::from_le_bytes(bottom),
                right: f32::from_le_bytes(right),
                top: f32::from_le_bytes(top),
            },
        });
    }
    Ok(chars)
}

/// The runs `pw_page_segments` wrote: `count` records, then each record's text in turn,
/// allocating fallibly.
fn decode_segments(bytes: &[u8], count: usize) -> wasmtime::Result<Vec<TextSegment>> {
    let outside = || wasmtime::format_err!("the module returned text runs past their buffer");
    let (records, mut texts) = bytes
        .split_at_checked(count * RECORD_BYTES)
        .ok_or_else(outside)?;
    let (records, _) = records.as_chunks::<RECORD_BYTES>();
    let mut segments = Vec::new();
    segments.try_reserve_exact(records.len())?;
    for record in records {
        let [left, bottom, right, top, units] = words(*record);
        let len = usize::try_from(u32::from_le_bytes(units))?.saturating_mul(2);
        let (text, rest) = texts.split_at_checked(len).ok_or_else(outside)?;
        texts = rest;
        segments.push(TextSegment {
            text: decode_text(text)?,
            bounds: PageRect {
                left: f32::from_le_bytes(left),
                bottom: f32::from_le_bytes(bottom),
                right: f32::from_le_bytes(right),
                top: f32::from_le_bytes(top),
            },
        });
    }
    Ok(segments)
}

/// Twenty bytes as the five four-byte words the shim wrote.
fn words(bytes: [u8; RECORD_BYTES]) -> [[u8; 4]; 5] {
    let mut words = [[0; 4]; 5];
    words.as_flattened_mut().copy_from_slice(&bytes);
    words
}

/// The `N` `u32` out-parameters the shim writes at `at`.
fn read_u32s<const N: usize>(
    store: &Store<State>,
    memory: &Memory,
    at: u32,
) -> wasmtime::Result<[u32; N]> {
    let mut words = [[0u8; 4]; N];
    memory.read(store, usize::try_from(at)?, words.as_flattened_mut())?;
    Ok(words.map(u32::from_le_bytes))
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
        .map_err(|err| Error::Runtime {
            message: format!("export {name}: {err:#}"),
        })
}

fn page_index(page: u32) -> Result<i32, Error> {
    i32::try_from(page).map_err(|_| Error::Page { page })
}

fn runtime(err: &wasmtime::Error) -> Error {
    Error::Runtime {
        message: format!("{err:#}"),
    }
}

/// A render's size in pixels, as the shim takes it.
struct PixelSize {
    width: i32,
    height: i32,
}

/// The pixel size a page renders at: `dpi`, scaled down to fit `max_edge`.
/// This is pdfium-embed's arithmetic, so both render the same pixels.
fn render_dimensions(size: PageSize, dpi: u16, max_edge: u32) -> Option<PixelSize> {
    let PageSize {
        width_pts,
        height_pts,
    } = size;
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
    #[expect(
        clippy::cast_possible_truncation,
        reason = "rounded and clamped to the i32 range"
    )]
    let pixels = |edge: f64| (edge * scale).round().clamp(1.0, maximum) as i32;
    Some(PixelSize {
        width: pixels(width),
        height: pixels(height),
    })
}

#[cfg(test)]
mod tests {
    use super::Document;
    use crate::{Error, Limits, Sandbox};
    use color_eyre::eyre;

    /// `pw_test_trap` executes `unreachable`, as a failed CHECK in pdfium does; the trap fails
    /// that instance alone.
    #[test]
    fn a_trap_inside_pdfium_fails_alone() -> eyre::Result<()> {
        let sandbox = Sandbox::new()?;
        let mut document = Document::instantiate(&sandbox, Limits::default())?;
        let result = document.call(|store, f| f.test_trap.call(store, ()));
        assert!(
            matches!(
                result,
                Err(Error::Crashed {
                    trap: wasmtime::Trap::UnreachableCodeReached
                })
            ),
            "{result:?}"
        );
        assert!(matches!(document.call(|_, _| Ok(())), Err(Error::Poisoned)));
        let mut next = Document::instantiate(&sandbox, Limits::default())?;
        assert!(next.call(|_, _| Ok(())).is_ok());
        Ok(())
    }
}
