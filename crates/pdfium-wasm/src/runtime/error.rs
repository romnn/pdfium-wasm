/// Why a call failed.
///
/// [`Error::MemoryLimit`], [`Error::Timeout`], [`Error::CallTimeout`], [`Error::Cancelled`],
/// [`Error::Crashed`] and [`Error::Runtime`] leave the document unusable: later calls on it fail
/// with [`Error::Poisoned`].
/// The other errors fail only their call.
#[derive(Debug, thiserror::Error)]
#[non_exhaustive]
pub enum Error {
    /// wasmtime could not compile or link the module, or the configuration is invalid.
    #[error("cannot set up the sandbox: {message}")]
    Setup {
        /// wasmtime's description of the failure.
        message: String,
    },
    /// pdfium cannot open the document.
    #[error("pdfium cannot open the document (FPDF_GetLastError {code})")]
    Open {
        /// pdfium's `FPDF_ERR_*` code: 1 for an unknown error, 2 for a file pdfium cannot read,
        /// 3 for a document that is not a PDF or is corrupt, 6 for an unsupported security
        /// handler.
        code: u32,
    },
    /// The document needs a password to open, and none or a wrong one was given.
    #[error("the document needs a password, and none or a wrong one was given")]
    Password,
    /// The page does not exist.
    #[error("page {page} does not exist")]
    Page {
        /// The page asked for, counted from 0.
        page: u32,
    },
    /// pdfium cannot read the page's text.
    #[error("pdfium cannot read the text of page {page}")]
    Text {
        /// The page asked for, counted from 0.
        page: u32,
    },
    /// The page has more text than the caller allows.
    #[error("page {page} has more than {max_chars} characters")]
    TextTooLong {
        /// The page asked for, counted from 0.
        page: u32,
        /// The limit the caller passed.
        max_chars: usize,
    },
    /// The page range to copy is empty or ends past the last page.
    #[error("pages {start}..{start}+{count} are not a range of the document's pages")]
    PageRange {
        /// The first page asked for, counted from 0.
        start: u32,
        /// The number of pages asked for.
        count: u32,
    },
    /// The copied pages make a PDF larger than the caller allows.
    #[error("the copied pages make a PDF of more than {max_bytes} bytes")]
    CopyTooLarge {
        /// The limit the caller passed.
        max_bytes: usize,
    },
    /// pdfium cannot copy the pages into a new document or save it.
    #[error("pdfium cannot copy the pages")]
    Copy,
    /// The page has no size that can be rendered.
    #[error("page {page} has no size that can be rendered")]
    RenderSize {
        /// The page asked for, counted from 0.
        page: u32,
    },
    /// The document needed more memory than its cap, or than the system could give it.
    #[error("the document needed more than its {cap} bytes of memory")]
    MemoryLimit {
        /// The document's [`Limits::memory_bytes`](crate::Limits::memory_bytes).
        cap: usize,
    },
    /// The document ran past its [`Limits::timeout`](crate::Limits::timeout).
    #[error("the document ran past its deadline")]
    Timeout,
    /// A call ran past its [`Limits::call_timeout`](crate::Limits::call_timeout), while the
    /// document still had time left; reopening the document can skip what the call was doing.
    #[error("a call ran past its deadline")]
    CallTimeout,
    /// The document's [`CancelToken`](crate::CancelToken) was triggered.
    #[error("the document was cancelled")]
    Cancelled,
    /// pdfium crashed: it trapped, as on a failed CHECK or an out-of-bounds access.
    #[error("pdfium crashed")]
    Crashed {
        /// The trap that stopped it.
        #[source]
        trap: wasmtime::Trap,
    },
    /// An earlier call on this document failed in a way that leaves its instance unusable.
    #[error("an earlier call on this document failed, so its instance is unusable")]
    Poisoned,
    /// wasmtime failed for another reason, such as the module answering with a pointer outside
    /// its memory.
    #[error("the instance failed: {message}")]
    Runtime {
        /// wasmtime's description of the failure.
        message: String,
    },
}
