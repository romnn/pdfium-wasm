//! A call over the memory cap, past its deadline or cancelled fails alone: the host keeps
//! running, and other documents, in the same sandbox and at the same time, still read correctly.
//!
//! The timing bounds are loose so that a slow, shared CI runner does not fail them.
//! A test of an interruption also checks that pdfium was running when it came, by the memory its
//! render allocated: a check before the call starts would fail it the same way without
//! interrupting anything.

mod common;

use color_eyre::eyre;
use common::{MIB, TEXT_PAGES, fixture, limits, read_text_fixture};
use pdfium_wasm::{CancelToken, Document, Error, Limits, Sandbox};
use std::num::NonZeroUsize;
use std::sync::Arc;
use std::sync::mpsc;
use std::time::{Duration, Instant};

/// Slack for a busy machine on top of a deadline or a cancellation.
const SLACK: Duration = Duration::from_secs(2);

fn assert_poisoned(document: &mut Document) {
    assert!(matches!(document.page_count(), Err(Error::Poisoned)));
}

/// `membomb.pdf` inflates a 288 MB content stream from 700 KB: past a 256 MiB cap.
#[test]
fn a_call_over_the_memory_cap_fails_alone() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(
        &fixture("membomb.pdf")?,
        limits(256 * MIB, Duration::from_secs(60)),
    )?;
    let result = document.render_page(0, 144, 2048);
    assert!(
        matches!(result, Err(Error::MemoryLimit { cap }) if cap == 256 * MIB),
        "{result:?}"
    );
    assert!(document.memory_bytes() <= 256 * MIB);
    assert_poisoned(&mut document);
    read_text_fixture(&sandbox)
}

#[test]
fn a_cap_below_the_initial_memory_fails_at_open() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let result = sandbox.open(
        &fixture("text.pdf")?,
        limits(8 * MIB, Duration::from_secs(5)),
    );
    assert!(
        matches!(result, Err(Error::MemoryLimit { .. })),
        "{:?}",
        result.err()
    );
    Ok(())
}

/// `hang.pdf` renders a function shading whose PostScript function has a million operators,
/// evaluated once per pixel: hours of work.
#[test]
fn a_call_past_its_deadline_fails_alone() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let timeout = Duration::from_secs(1);
    let mut document = sandbox.open(&fixture("hang.pdf")?, limits(256 * MIB, timeout))?;
    let opened = document.memory_bytes();
    let started = Instant::now();
    let result = document.render_page(0, 144, 2048);
    let elapsed = started.elapsed();
    assert!(matches!(result, Err(Error::Timeout)), "{result:?}");
    assert!(document.memory_bytes() > opened, "the render never started");
    assert!(elapsed < timeout + SLACK, "stopped after {elapsed:?}");
    assert_poisoned(&mut document);
    read_text_fixture(&sandbox)
}

/// A call that loops stops at its own budget, long before the document's.
#[test]
fn a_call_past_its_own_deadline_fails_alone() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let call_timeout = Duration::from_secs(1);
    let limits = Limits {
        call_timeout: Some(call_timeout),
        ..limits(256 * MIB, Duration::from_secs(600))
    };
    let mut document = sandbox.open(&fixture("hang.pdf")?, limits)?;
    let opened = document.memory_bytes();
    let started = Instant::now();
    let result = document.render_page(0, 144, 2048);
    let elapsed = started.elapsed();
    assert!(matches!(result, Err(Error::CallTimeout)), "{result:?}");
    assert!(document.memory_bytes() > opened, "the render never started");
    assert!(elapsed < call_timeout + SLACK, "stopped after {elapsed:?}");
    assert_poisoned(&mut document);
    read_text_fixture(&sandbox)
}

/// Each call gets the whole budget: the time between calls does not count against it.
#[test]
fn a_call_budget_does_not_run_between_calls() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let limits = Limits {
        call_timeout: Some(Duration::from_millis(300)),
        ..limits(256 * MIB, Duration::from_secs(60))
    };
    let mut document = sandbox.open(&fixture("text.pdf")?, limits)?;
    for page in 0..TEXT_PAGES {
        std::thread::sleep(Duration::from_millis(400));
        document.page_text(page, 100_000)?;
    }
    Ok(())
}

/// A sandbox bounded to one open document makes a second open wait until the first is dropped,
/// and the time it waits does not count against the second document's timeout.
#[test]
fn a_bounded_sandbox_waits_for_a_free_place() -> eyre::Result<()> {
    let sandbox = Sandbox::builder()
        .max_open_documents(NonZeroUsize::MIN)
        .build()?;
    let bytes = fixture("text.pdf")?;
    let (starting, second_starting) = mpsc::channel();
    let (opened, second_opened) = mpsc::channel();
    std::thread::scope(|scope| -> eyre::Result<()> {
        {
            let _first = sandbox.open(&bytes, limits(256 * MIB, Duration::from_secs(60)))?;
            scope.spawn(|| {
                starting.send(()).ok();
                // Waits longer than this timeout, which starts only once the document has its
                // place.
                let result = sandbox
                    .open(&bytes, limits(256 * MIB, Duration::from_millis(300)))
                    .map(|mut document| document.page_count());
                opened.send(result).ok();
            });
            second_starting.recv()?;
            assert!(
                second_opened
                    .recv_timeout(Duration::from_millis(600))
                    .is_err(),
                "the second document opened while the first was open"
            );
        }
        let result = second_opened.recv_timeout(SLACK)?;
        assert!(matches!(result, Ok(Ok(3))), "{result:?}");
        Ok(())
    })
}

/// An open that waits for a place ends when it is cancelled.
#[test]
fn a_waiting_open_ends_when_cancelled() -> eyre::Result<()> {
    let sandbox = Sandbox::builder()
        .max_open_documents(NonZeroUsize::MIN)
        .build()?;
    let bytes = fixture("text.pdf")?;
    let _open = sandbox.open(&bytes, limits(256 * MIB, Duration::from_secs(60)))?;
    let cancel = CancelToken::default();
    let limits = Limits {
        cancel: cancel.clone(),
        ..limits(256 * MIB, Duration::from_secs(60))
    };
    let canceller = std::thread::spawn(move || {
        std::thread::sleep(Duration::from_millis(200));
        cancel.cancel();
    });
    let result = sandbox.open(&bytes, limits);
    canceller
        .join()
        .map_err(|_| eyre::eyre!("the canceller panicked"))?;
    assert!(
        matches!(result, Err(Error::Cancelled)),
        "{:?}",
        result.err()
    );
    Ok(())
}

/// An open that fails gives its place back, so the next one does not wait for it.
#[test]
fn a_failed_open_gives_its_place_back() -> eyre::Result<()> {
    let sandbox = Sandbox::builder()
        .max_open_documents(NonZeroUsize::MIN)
        .build()?;
    let result = sandbox.open(b"not a pdf", limits(256 * MIB, Duration::from_secs(60)));
    assert!(
        matches!(result, Err(Error::Open { .. })),
        "{:?}",
        result.err()
    );
    // A place the failed open kept would make this open wait until the canceller fires.
    let cancel = CancelToken::default();
    let limits = Limits {
        cancel: cancel.clone(),
        ..limits(256 * MIB, Duration::from_secs(60))
    };
    // Left running: cancelling a document that is open already changes nothing here.
    std::thread::spawn(move || {
        std::thread::sleep(SLACK);
        cancel.cancel();
    });
    let opened = sandbox.open(&fixture("text.pdf")?, limits).map(|_| ());
    assert!(opened.is_ok(), "{:?}", opened.err());
    Ok(())
}

/// The thread that advances the epoch must outlive the sandbox while a document is open.
#[test]
fn a_document_keeps_its_deadline_after_its_sandbox_is_dropped() -> eyre::Result<()> {
    let timeout = Duration::from_secs(1);
    let mut document = {
        let sandbox = Sandbox::new()?;
        sandbox.open(&fixture("hang.pdf")?, limits(256 * MIB, timeout))?
    };
    let opened = document.memory_bytes();
    let started = Instant::now();
    let result = document.render_page(0, 144, 2048);
    assert!(matches!(result, Err(Error::Timeout)), "{result:?}");
    assert!(document.memory_bytes() > opened, "the render never started");
    assert!(started.elapsed() < timeout + SLACK);
    Ok(())
}

/// A call made after cancellation fails even when it is too short for an epoch tick to land.
#[test]
fn a_cancelled_document_refuses_even_a_quick_call() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let cancel = CancelToken::default();
    let limits = Limits {
        cancel: cancel.clone(),
        ..limits(256 * MIB, Duration::from_secs(60))
    };
    let mut document = sandbox.open(&fixture("text.pdf")?, limits)?;
    cancel.cancel();
    assert!(matches!(document.page_count(), Err(Error::Cancelled)));
    assert_poisoned(&mut document);
    Ok(())
}

#[test]
fn a_clone_reads_the_cancellation_of_another() -> eyre::Result<()> {
    let job = CancelToken::default();
    let worker = job.clone();
    assert!(!worker.is_cancelled());
    std::thread::spawn(move || job.cancel())
        .join()
        .map_err(|_| eyre::eyre!("the canceller panicked"))?;
    assert!(worker.is_cancelled());
    assert!(worker.clone().is_cancelled());
    Ok(())
}

#[test]
fn another_thread_cancels_a_running_call() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let cancel = CancelToken::default();
    let limits = Limits {
        cancel: cancel.clone(),
        ..limits(256 * MIB, Duration::from_secs(600))
    };
    let mut document = sandbox.open(&fixture("hang.pdf")?, limits)?;
    let opened = document.memory_bytes();
    let (rendering, render_started) = mpsc::channel();
    let canceller = std::thread::spawn(move || -> eyre::Result<Instant> {
        render_started.recv()?;
        std::thread::sleep(Duration::from_millis(500));
        cancel.cancel();
        Ok(Instant::now())
    });
    rendering.send(())?;
    let result = document.render_page(0, 144, 2048);
    let stopped_at = Instant::now();
    let cancelled_at = canceller
        .join()
        .map_err(|_| eyre::eyre!("the canceller panicked"))??;
    assert!(matches!(result, Err(Error::Cancelled)), "{result:?}");
    assert!(document.memory_bytes() > opened, "the render never started");
    assert!(stopped_at.duration_since(cancelled_at) < SLACK);
    Ok(())
}

/// What a hostile document's thread saw.
struct Hostile {
    name: &'static str,
    result: Result<(), Error>,
    /// Whether the render grew the instance's memory, so ran in pdfium.
    rendered: bool,
    finished: Instant,
}

/// Hostile documents run next to well-behaved ones, each on its own thread and instance,
/// sharing one sandbox.
/// The well-behaved ones start 500 ms after the hostile renders begin, and finish before the
/// hung ones stop.
///
/// A hostile thread that the scheduler pauses for those 500 ms between its signal and pdfium
/// would let a lock that serializes documents go unnoticed; nothing outside the instance can
/// see the render enter pdfium.
#[test]
fn hostile_documents_do_not_hold_up_others() -> eyre::Result<()> {
    let sandbox = Arc::new(Sandbox::new()?);
    let hang_timeout = Duration::from_secs(10);
    // Only the hostile threads keep a sender past this block, so a thread that fails before it
    // renders ends the wait below instead of hanging it.
    let (hostile_threads, rendering) = {
        let (rendering_sender, rendering) = mpsc::channel();
        let mut hostile_threads = Vec::new();
        for name in ["hang.pdf", "membomb.pdf", "hang.pdf", "membomb.pdf"] {
            let bytes = fixture(name)?;
            let (sandbox, rendering) = (Arc::clone(&sandbox), rendering_sender.clone());
            hostile_threads.push(std::thread::spawn(move || -> eyre::Result<Hostile> {
                let mut document = sandbox.open(&bytes, limits(256 * MIB, hang_timeout))?;
                let opened = document.memory_bytes();
                rendering.send(())?;
                let result = document.render_page(0, 144, 2048).map(drop);
                Ok(Hostile {
                    name,
                    result,
                    rendered: document.memory_bytes() > opened,
                    finished: Instant::now(),
                })
            }));
        }
        (hostile_threads, rendering)
    };
    for _ in &hostile_threads {
        rendering.recv()?;
    }
    std::thread::sleep(Duration::from_millis(500));

    let readers: Vec<_> = (0..4)
        .map(|_| {
            let sandbox = Arc::clone(&sandbox);
            std::thread::spawn(move || -> eyre::Result<Instant> {
                read_text_fixture(&sandbox)?;
                Ok(Instant::now())
            })
        })
        .collect();
    let mut readers_finished = Vec::new();
    for reader in readers {
        readers_finished.push(
            reader
                .join()
                .map_err(|_| eyre::eyre!("a reader panicked"))??,
        );
    }
    for thread in hostile_threads {
        let hostile = thread
            .join()
            .map_err(|_| eyre::eyre!("a hostile document panicked"))??;
        match (hostile.name, &hostile.result) {
            ("hang.pdf", Err(Error::Timeout)) => {
                assert!(hostile.rendered, "a hang.pdf render never started");
                // A reader that waited for a hung document would finish after it.
                for reader in &readers_finished {
                    assert!(*reader < hostile.finished, "a reader waited for hang.pdf");
                }
            }
            ("membomb.pdf", Err(Error::MemoryLimit { .. })) => {}
            (name, result) => eyre::bail!("{name} ended with {result:?}"),
        }
    }
    Ok(())
}
