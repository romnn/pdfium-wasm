//! The sandbox: the module compiled once by wasmtime, and an instance for every document.

mod document;
mod error;
mod geometry;
mod imports;
mod slots;
mod words;

pub use document::{Document, PageChar, PageSize, RenderedPage, TextSegment};
pub use error::Error;
pub use geometry::{DisplayRect, PageGeometry, PageRect};
pub use words::PageWord;

use crate::MODULE;
use document::State;
use std::num::NonZeroUsize;
#[cfg(feature = "cache")]
use std::path::PathBuf;
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::thread::JoinHandle;
use std::time::Duration;
use wasmtime::{Engine, InstancePre, Linker, Module, Store};

/// How often the epoch advances, which bounds how late a deadline or cancellation lands.
const EPOCH_TICK: Duration = Duration::from_millis(2);

/// Bounds for one document's instance.
#[derive(Debug, Clone)]
pub struct Limits {
    /// The most linear memory the instance may have, in bytes.
    /// The module starts with 16 MiB, 8 MiB of which is its stack, which pdfium touches as it
    /// needs it.
    pub memory_bytes: usize,
    /// How long the document may take, from opening it to its last call.
    /// A duration too long to add to the current time means no deadline.
    pub timeout: Duration,
    /// How long one call into pdfium may take, within [`Limits::timeout`]; `None` bounds each call
    /// by the document's timeout alone.
    /// Every method is one call, except opening a document and rendering a page, which are two
    /// each: initializing pdfium and opening, reading the page's size and rendering.
    /// The budget applies to every call alike, copying a long page range included.
    /// A call past it fails with [`Error::CallTimeout`], and the document is unusable after it.
    /// The time between calls does not count, so a long session can keep one document open and
    /// still give each page a short budget.
    pub call_timeout: Option<Duration>,
    /// Cancels the document's running and future calls when triggered.
    pub cancel: CancelToken,
}

impl Default for Limits {
    /// 512 MiB of memory and 30 seconds, with no limit of its own on each call.
    fn default() -> Self {
        Self {
            memory_bytes: 512 * 1024 * 1024,
            timeout: Duration::from_secs(30),
            call_timeout: None,
            cancel: CancelToken::default(),
        }
    }
}

/// Cancels a document from any thread.
///
/// A call running in pdfium stops at the next epoch tick, about 2 ms, once its thread is
/// scheduled; every later call fails with [`Error::Cancelled`].
///
/// Clones share one flag, so a job can use the token as its only cancellation flag: cancel it
/// through one clone and read [`CancelToken::is_cancelled`] through another.
/// Cancellation cannot be undone.
#[derive(Debug, Clone, Default)]
pub struct CancelToken(Arc<AtomicBool>);

impl CancelToken {
    /// Cancels the documents opened with this token.
    pub fn cancel(&self) {
        self.0.store(true, Ordering::Release);
    }

    /// Whether [`CancelToken::cancel`] was called on this token or any of its clones.
    ///
    /// Writes a thread made before cancelling are visible to a thread that reads `true`.
    #[must_use]
    pub fn is_cancelled(&self) -> bool {
        self.0.load(Ordering::Acquire)
    }
}

/// The compiled module and the engine that runs it; open documents from it on any thread.
///
/// Creating one compiles the module, or loads it from wasmtime's cache with the `cache`
/// feature; keep one per process and share it.
pub struct Sandbox {
    pre: InstancePre<State>,
    ticker: Arc<Ticker>,
    fallback_font: Option<Arc<[u8]>>,
    /// The bound on open documents, if the builder set one.
    slots: Option<Arc<slots::Slots>>,
    #[cfg(feature = "cache")]
    cache: CacheStatus,
}

impl Sandbox {
    /// Creates a sandbox with the default configuration; see [`SandboxBuilder`].
    ///
    /// # Errors
    ///
    /// Returns [`Error::Setup`] when wasmtime cannot compile or link the module.
    pub fn new() -> Result<Self, Error> {
        SandboxBuilder::default().build()
    }

    /// Starts a sandbox with a custom configuration.
    #[must_use]
    pub fn builder() -> SandboxBuilder {
        SandboxBuilder::default()
    }

    /// Whether the sandbox caches compiled code between processes, and where, or why not.
    /// Requires the `cache` feature, on by default.
    #[cfg(feature = "cache")]
    #[must_use]
    pub fn cache_status(&self) -> &CacheStatus {
        &self.cache
    }

    /// Opens a PDF in a new instance bounded by `limits`.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Password`] or [`Error::Open`] when pdfium cannot open the document, and
    /// the limit errors when opening it hits one; see [`Error`].
    /// Returns [`Error::Cancelled`] when cancelled while waiting for a place in a sandbox that
    /// bounds its open documents; see [`SandboxBuilder::max_open_documents`].
    pub fn open(&self, bytes: &[u8], limits: Limits) -> Result<Document, Error> {
        Document::open(self, bytes, None, limits)
    }

    /// Opens an encrypted PDF with `password`, its user or its owner password, in a new instance
    /// bounded by `limits`.
    /// A PDF that is not encrypted opens as with [`Sandbox::open`], whatever the password.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Password`] when `password` opens neither as the user nor as the owner
    /// password, even for a PDF whose user password is empty, which [`Sandbox::open`] opens, and
    /// for any password with a NUL, which pdfium would cut short.
    /// Otherwise fails as [`Sandbox::open`] does.
    pub fn open_with_password(
        &self,
        bytes: &[u8],
        password: &str,
        limits: Limits,
    ) -> Result<Document, Error> {
        Document::open(self, bytes, Some(password), limits)
    }
}

/// Whether a [`Sandbox`] caches compiled code between processes; see
/// [`Sandbox::cache_status`].
#[cfg(feature = "cache")]
#[derive(Debug, Clone, PartialEq, Eq)]
#[non_exhaustive]
pub enum CacheStatus {
    /// wasmtime caches compiled code in `directory`.
    /// It checks only that the directory exists, so in one it cannot write to, the sandbox reads
    /// what is already cached there but caches nothing new, with only a logged warning.
    On {
        /// The cache directory.
        directory: PathBuf,
    },
    /// The builder was given no cache, with `SandboxBuilder::cache(None)`.
    Off,
    /// wasmtime's default cache could not be set up, so every sandbox compiles the module.
    /// On a read-only filesystem, pointing `XDG_CACHE_HOME` (Linux) at a writable directory
    /// gives it one.
    Unavailable {
        /// Why, such as a cache directory that could not be found or created.
        reason: String,
    },
}

/// Sets up wasmtime's default cache from `config`, keeping the reason if that fails.
#[cfg(feature = "cache")]
fn user_cache(config: wasmtime::CacheConfig) -> (Option<wasmtime::Cache>, CacheStatus) {
    match wasmtime::Cache::new(config) {
        Ok(cache) => {
            let status = CacheStatus::On {
                directory: cache.directory().clone(),
            };
            (Some(cache), status)
        }
        Err(err) => (
            None,
            CacheStatus::Unavailable {
                reason: format!("{err:#}"),
            },
        ),
    }
}

/// Where compiled code is cached between processes.
#[cfg(feature = "cache")]
enum CacheSetting {
    /// wasmtime's default cache directory, when one can be found.
    UserDefault,
    /// The caller's cache, or none.
    Chosen(Option<wasmtime::Cache>),
}

/// Configures a [`Sandbox`].
///
/// The defaults suit most uses:
///
/// - wasmtime compiles the module with Cranelift on all cores, optimized for speed;
/// - with the `cache` feature, on by default, wasmtime's cache in the user's cache directory
///   (`~/.cache/wasmtime` on Linux) keeps the compiled module between processes, unless that
///   directory cannot be found or created, which `Sandbox::cache_status` reports.
///   Without it, every sandbox compiles the module.
pub struct SandboxBuilder {
    config: wasmtime::Config,
    #[cfg(feature = "cache")]
    cache: CacheSetting,
    fallback_font: Option<Arc<[u8]>>,
    max_open_documents: Option<NonZeroUsize>,
}

impl Default for SandboxBuilder {
    fn default() -> Self {
        Self {
            config: wasmtime::Config::new(),
            #[cfg(feature = "cache")]
            cache: CacheSetting::UserDefault,
            fallback_font: None,
            max_open_documents: None,
        }
    }
}

impl SandboxBuilder {
    /// Changes wasmtime's configuration, such as its compiler or memory settings.
    ///
    /// These are the host's settings and are trusted as such: the sandbox's guarantees hold for
    /// wasmtime's defaults, and a setting can weaken them.
    /// A `max_wasm_stack` larger than the calling thread's stack lets a document overflow that
    /// stack and abort the process, and a custom memory creator decides where linear memory
    /// lives.
    /// Exception handling and epoch interruption stay on whatever `configure` does, since the
    /// module needs the first and the deadlines the second.
    /// With the `cache` feature, the cache is set with `SandboxBuilder::cache`, which overrides
    /// one set here.
    #[must_use]
    pub fn configure(mut self, configure: impl FnOnce(&mut wasmtime::Config)) -> Self {
        configure(&mut self.config);
        self
    }

    /// Caches compiled code in `cache`, or nowhere with `None`, instead of wasmtime's default
    /// cache directory.
    /// Requires the `cache` feature, on by default.
    ///
    /// The cache holds native code that wasmtime loads without checking it, so only the
    /// process's own user may be able to write its directory.
    #[cfg(feature = "cache")]
    #[must_use]
    pub fn cache(mut self, cache: Option<wasmtime::Cache>) -> Self {
        self.cache = CacheSetting::Chosen(cache);
        self
    }

    /// Draws CJK text in fonts a document does not embed with `font`, a TrueType or OpenType file
    /// (not a collection).
    ///
    /// pdfium has no CJK font of its own, so without one such text is left out of renders; its
    /// extracted text is the same either way.
    /// An instance reads the font only when a document needs it.
    #[must_use]
    pub fn fallback_font(mut self, font: Vec<u8>) -> Self {
        self.fallback_font = Some(font.into());
        self
    }

    /// Runs at most `max` documents at once: [`Sandbox::open`] waits while `max` documents of this
    /// sandbox are open, and a document frees its place when it is dropped.
    ///
    /// With each document capped at [`Limits::memory_bytes`], the open documents' linear memory
    /// stays within `max` times the largest cap; the host's copies of their output come on top.
    /// A document's [`Limits::timeout`] starts once it has its place, so waiting does not count
    /// against it, and its [`Limits::cancel`] ends the wait with [`Error::Cancelled`].
    /// A thread that opens a document while it holds `max` of them open waits until that
    /// document is cancelled.
    #[must_use]
    pub fn max_open_documents(mut self, max: NonZeroUsize) -> Self {
        self.max_open_documents = Some(max);
        self
    }

    /// Compiles the module, or loads it from the cache, and starts the epoch thread.
    ///
    /// # Errors
    ///
    /// Returns [`Error::Setup`] when the configuration is invalid or turns on fuel, which the
    /// sandbox does not supply, or when wasmtime cannot compile or link the module.
    pub fn build(self) -> Result<Sandbox, Error> {
        let Self {
            mut config,
            #[cfg(feature = "cache")]
            cache,
            fallback_font,
            max_open_documents,
        } = self;
        #[cfg(feature = "cache")]
        let (cache, cache_status) = match cache {
            CacheSetting::UserDefault => user_cache(wasmtime::CacheConfig::new()),
            CacheSetting::Chosen(Some(cache)) => {
                let status = CacheStatus::On {
                    directory: cache.directory().clone(),
                };
                (Some(cache), status)
            }
            CacheSetting::Chosen(None) => (None, CacheStatus::Off),
        };
        #[cfg(feature = "cache")]
        config.cache(cache);
        config.wasm_exceptions(true);
        config.epoch_interruption(true);
        let engine = Engine::new(&config).map_err(|err| setup(&err))?;
        // With fuel on, the first call would trap for lack of it.
        if Store::new(&engine, ()).get_fuel().is_ok() {
            return Err(Error::Setup {
                message: "consume_fuel is not supported; Limits::timeout bounds a document's time"
                    .into(),
            });
        }
        let module = Module::new(&engine, MODULE).map_err(|err| setup(&err))?;
        let mut linker = Linker::new(&engine);
        imports::define(&mut linker).map_err(|err| setup(&err))?;
        let pre = linker.instantiate_pre(&module).map_err(|err| setup(&err))?;
        let ticker = Arc::new(Ticker::start(engine)?);
        Ok(Sandbox {
            pre,
            ticker,
            fallback_font,
            slots: max_open_documents.map(slots::Slots::new),
            #[cfg(feature = "cache")]
            cache: cache_status,
        })
    }
}

fn setup(err: &wasmtime::Error) -> Error {
    Error::Setup {
        message: format!("{err:#}"),
    }
}

/// Advances the engine's epoch every [`EPOCH_TICK`], so that running code checks its deadline.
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
                        std::thread::sleep(EPOCH_TICK);
                        engine.increment_epoch();
                    }
                }
            })
            .map_err(|err| Error::Setup {
                message: format!("cannot spawn the epoch thread: {err}"),
            })?;
        Ok(Self {
            stop,
            thread: Some(thread),
        })
    }
}

impl Drop for Ticker {
    fn drop(&mut self) {
        self.stop.store(true, Ordering::Relaxed);
        if let Some(thread) = self.thread.take() {
            // The loop cannot panic, and a panicked ticker has nothing left to stop.
            thread.join().unwrap_or_default();
        }
    }
}

#[cfg(all(test, feature = "cache"))]
mod tests {
    use super::{CacheStatus, user_cache};

    /// A cache directory that cannot be created leaves the sandbox without a cache, and says why.
    #[test]
    fn keeps_why_the_default_cache_is_unavailable() -> std::io::Result<()> {
        // A directory under a regular file can never be created.
        let file =
            std::env::temp_dir().join(format!("pdfium-wasm-no-cache-{}", std::process::id()));
        std::fs::write(&file, b"")?;
        let mut config = wasmtime::CacheConfig::new();
        config.with_directory(file.join("wasmtime"));
        let (cache, status) = user_cache(config);
        std::fs::remove_file(&file)?;
        assert!(cache.is_none());
        assert!(
            matches!(&status, CacheStatus::Unavailable { reason } if reason.contains("failed to create cache directory")),
            "{status:?}"
        );
        Ok(())
    }
}
