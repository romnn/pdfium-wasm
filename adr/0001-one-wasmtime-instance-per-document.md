# 1. One wasmtime instance per document, bounded by a memory cap, a deadline and a cancel token

**Status:** accepted · **Date:** 2026-12-07

## Context

pdfium is a large C++ library that parses untrusted input.
A hostile or broken PDF can make it loop for hours, allocate gigabytes, crash on a failed CHECK,
or exploit a memory-safety bug.
Native pdfium also keeps global state, so a process can use it from one thread at a time.

The alternatives considered:

- **Native pdfium in-process.** Nothing bounds time or memory, a crash takes the process down, and
  a process-wide lock serializes every document (26 pages a second at 16 threads, against 139).
- **Native pdfium in a worker process per read.** The parent can kill a hang and a crash stays in
  the child, but memory caps differ per OS (none enforced on macOS) and an exploit runs with the
  user's privileges unless each OS gets its own sandbox.

## Decision

pdfium runs as a WASI module in wasmtime, with one `Store` and instance per document:

- **Memory:** a `ResourceLimiter` traps any growth of the instance's linear memory past
  `Limits::memory_bytes`.
  The host's copies of a page's text, characters and pixels, and of copied pages, come on top,
  bounded by the caller's `max_chars`, `max_edge` and `max_bytes`.
- **Time:** an epoch thread ticks every 2 ms, and the epoch callback stops the instance past
  `Limits::timeout`, past the running call's `Limits::call_timeout`, or once its `CancelToken` is
  set; calls check all three before and after running.
- **Failure:** a trap, deadline, cancellation or failed allocation poisons that document alone;
  every later call on it fails with `Error::Poisoned`.
- **Capabilities:** the module can reach no file system, network or environment variable.
  Its imports, in `src/runtime/imports.rs`, write to a bounded output buffer, read the clock, see
  an empty environment, fail every directory call, read the optional fallback font, and hand the
  host the PDF a page copy saves.

Documents share the compiled module, the epoch thread and the fallback font's bytes, and no
pdfium state, so they run concurrently with no process-wide lock.
The safety tests (`tests/safety.rs`) check each bound, including that pdfium was running when the
interruption came.

## Consequences

- A page costs 1.0–2.9× native pdfium's time to render and 1.2–2.1× to extract text.
- wasmtime and Cranelift must be correct: a wasmtime escape reaches the host process, where a
  worker process would confine it at the OS boundary.
  A host that needs both can run the sandbox inside a worker.
- Opening a document copies its bytes into the instance.

## References

- `crates/pdfium-wasm/src/runtime/` and `tests/safety.rs`
- [The spike's report](https://github.com/romnn/pdfium-wasm/blob/03838604a465380fd48fd9023a469af923d9b112/REPORT.md), "Wasm or a worker process"
