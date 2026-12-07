//! A call over the memory cap, past its deadline, cancelled, or crashing inside pdfium fails
//! alone: the host keeps running, and other documents, in the same sandbox and at the same
//! time, still read correctly.

use pdfium_wasm::{CancelToken, Document, Error, Limits, Sandbox};
use std::path::PathBuf;
use std::sync::{Arc, Barrier};
use std::time::{Duration, Instant};

const MIB: usize = 1024 * 1024;

fn read(dir: &str, name: &str) -> Vec<u8> {
    let path = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../../corpus").join(dir).join(name);
    std::fs::read(&path).unwrap_or_else(|err| panic!("read {}: {err}; see corpus/README.md", path.display()))
}

fn limits(memory_bytes: usize, timeout: Duration) -> Limits {
    Limits { memory_bytes, timeout, cancel: CancelToken::default() }
}

/// Reads the paper fully, as a well-behaved request does, and checks what it read.
fn read_paper(sandbox: &Sandbox, paper: &[u8]) {
    let mut document = sandbox.open(paper, limits(256 * MIB, Duration::from_secs(60))).unwrap();
    assert_eq!(document.page_count().unwrap(), 15);
    for page in 0..15 {
        document.page_text(page, 100_000).unwrap();
    }
    assert!(document.page_text(0, 100_000).unwrap().contains("Attention Is All You Need"));
    let page = document.render_page(0, 144, 2048).unwrap();
    assert_eq!((page.width, page.height), (1224, 1584));
}

fn assert_poisoned(document: &mut Document) {
    assert!(matches!(document.page_count(), Err(Error::Poisoned)));
}

#[test]
fn a_call_over_the_memory_cap_fails_alone() {
    let sandbox = Sandbox::new().unwrap();
    let mut document =
        sandbox.open(&read("hostile", "membomb.pdf"), limits(256 * MIB, Duration::from_secs(60))).unwrap();
    let error = document.render_page(0, 144, 2048).unwrap_err();
    assert!(matches!(error, Error::MemoryLimit(cap) if cap == 256 * MIB), "{error:?}");
    assert!(document.memory_bytes() <= 256 * MIB);
    assert_poisoned(&mut document);
    read_paper(&sandbox, &read("public", "text-arxiv-attention.pdf"));
}

#[test]
fn a_cap_below_the_initial_memory_fails_at_open() {
    let sandbox = Sandbox::new().unwrap();
    let error = sandbox
        .open(&read("public", "text-arxiv-attention.pdf"), limits(8 * MIB, Duration::from_secs(5)))
        .err()
        .unwrap();
    assert!(matches!(error, Error::MemoryLimit(_)), "{error:?}");
}

#[test]
fn a_call_past_its_deadline_fails_alone() {
    let sandbox = Sandbox::new().unwrap();
    let timeout = Duration::from_millis(300);
    let mut document = sandbox.open(&read("hostile", "hang.pdf"), limits(256 * MIB, timeout)).unwrap();
    let started = Instant::now();
    let error = document.render_page(0, 144, 2048).unwrap_err();
    let elapsed = started.elapsed();
    assert!(matches!(error, Error::Timeout), "{error:?}");
    assert!(elapsed < timeout + Duration::from_millis(200), "stopped after {elapsed:?}");
    assert_poisoned(&mut document);
    read_paper(&sandbox, &read("public", "text-arxiv-attention.pdf"));
}

/// The thread that advances the epoch must outlive the sandbox while a document is open.
#[test]
fn a_document_keeps_its_deadline_after_its_sandbox_is_dropped() {
    let sandbox = Sandbox::new().unwrap();
    let mut document =
        sandbox.open(&read("hostile", "hang.pdf"), limits(256 * MIB, Duration::from_millis(300))).unwrap();
    drop(sandbox);
    let started = Instant::now();
    let error = document.render_page(0, 144, 2048).unwrap_err();
    assert!(matches!(error, Error::Timeout), "{error:?}");
    assert!(started.elapsed() < Duration::from_secs(2));
}

/// A call made after cancellation fails even when it is too short for an epoch tick to land.
#[test]
fn a_cancelled_document_refuses_even_a_quick_call() {
    let sandbox = Sandbox::new().unwrap();
    let cancel = CancelToken::default();
    let limits = Limits { cancel: cancel.clone(), ..limits(256 * MIB, Duration::from_secs(60)) };
    let mut document = sandbox.open(&read("public", "text-arxiv-attention.pdf"), limits).unwrap();
    cancel.cancel();
    assert!(matches!(document.page_count(), Err(Error::Cancelled)));
    assert_poisoned(&mut document);
}

#[test]
fn another_thread_cancels_a_running_call() {
    let sandbox = Sandbox::new().unwrap();
    let cancel = CancelToken::default();
    let limits = Limits { cancel: cancel.clone(), ..limits(256 * MIB, Duration::from_secs(600)) };
    let mut document = sandbox.open(&read("hostile", "hang.pdf"), limits).unwrap();
    let canceller = std::thread::spawn(move || {
        std::thread::sleep(Duration::from_millis(100));
        cancel.cancel();
        Instant::now()
    });
    let error = document.render_page(0, 144, 2048).unwrap_err();
    let stopped = Instant::now();
    let cancelled = canceller.join().unwrap();
    assert!(matches!(error, Error::Cancelled), "{error:?}");
    assert!(stopped.duration_since(cancelled) < Duration::from_millis(100));
}

#[test]
fn a_trap_inside_pdfium_fails_alone() {
    let sandbox = Sandbox::new().unwrap();
    let paper = read("public", "text-arxiv-attention.pdf");
    let mut document = sandbox.open(&paper, limits(256 * MIB, Duration::from_secs(60))).unwrap();
    let error = document.test_trap().unwrap_err();
    assert!(matches!(&error, Error::Crashed(message) if message.contains("unreachable")), "{error:?}");
    assert_poisoned(&mut document);
    read_paper(&sandbox, &paper);
}

#[test]
fn a_hung_document_stops_at_its_deadline_without_a_document() {
    let sandbox = Sandbox::new().unwrap();
    let paper = read("public", "text-arxiv-attention.pdf");
    let mut document = sandbox.open(&paper, limits(256 * MIB, Duration::from_millis(200))).unwrap();
    let error = document.test_spin().unwrap_err();
    assert!(matches!(error, Error::Timeout), "{error:?}");
}

/// Hostile documents run next to well-behaved ones, each on its own thread and instance, sharing
/// one sandbox.
/// The well-behaved ones finish while the hung ones are still running.
#[test]
fn hostile_documents_do_not_hold_up_others() {
    let sandbox = Arc::new(Sandbox::new().unwrap());
    let paper = Arc::new(read("public", "text-arxiv-attention.pdf"));
    let hang = Arc::new(read("hostile", "hang.pdf"));
    let membomb = Arc::new(read("hostile", "membomb.pdf"));
    let hang_timeout = Duration::from_secs(4);
    let hostile = 4;
    let readers = 4;
    let start = Arc::new(Barrier::new(hostile * 2 + readers + 1));

    let spawn_hostile = |bytes: &Arc<Vec<u8>>| {
        let (sandbox, bytes, start) = (Arc::clone(&sandbox), Arc::clone(bytes), Arc::clone(&start));
        // Wait before anything can fail, so that a failure cannot leave the others at the
        // barrier.
        std::thread::spawn(move || {
            start.wait();
            let mut document = sandbox.open(&bytes, limits(256 * MIB, hang_timeout)).unwrap();
            document.render_page(0, 144, 2048).unwrap_err()
        })
    };
    let mut hostile_threads = Vec::new();
    for _ in 0..hostile {
        hostile_threads.push(spawn_hostile(&hang));
        hostile_threads.push(spawn_hostile(&membomb));
    }
    let mut reader_threads = Vec::new();
    for _ in 0..readers {
        let (sandbox, paper, start) = (Arc::clone(&sandbox), Arc::clone(&paper), Arc::clone(&start));
        reader_threads.push(std::thread::spawn(move || {
            start.wait();
            let started = Instant::now();
            for _ in 0..3 {
                read_paper(&sandbox, &paper);
            }
            started.elapsed()
        }));
    }
    start.wait();
    let started = Instant::now();
    for thread in reader_threads {
        let took = thread.join().unwrap();
        assert!(took < hang_timeout, "a reader took {took:?}, as long as the hung documents");
    }
    let readers_done = started.elapsed();
    let mut timeouts = 0;
    let mut memory = 0;
    for thread in hostile_threads {
        match thread.join().unwrap() {
            Error::Timeout => timeouts += 1,
            Error::MemoryLimit(_) => memory += 1,
            other => panic!("unexpected {other:?}"),
        }
    }
    assert_eq!((timeouts, memory), (hostile, hostile));
    eprintln!("readers done after {readers_done:?}, hostile done after {:?}", started.elapsed());
}
