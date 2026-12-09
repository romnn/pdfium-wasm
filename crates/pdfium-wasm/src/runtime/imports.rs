//! Everything the module can call outside itself: stderr into a bounded buffer, the clocks,
//! an empty environment, the bytes of the host's fallback font, and the PDF a page copy saves.
//!
//! The module imports no WASI call that opens a path, and no file descriptor besides the standard
//! streams exists, so it has no file system, network or environment.
//! The three directory syscalls Emscripten's libc leaves behind always fail.

use super::document::State;
use wasmtime::{Caller, Extern, Linker};

const WASI: &str = "wasi_snapshot_preview1";
const ERRNO_SUCCESS: i32 = 0;
const ERRNO_BADF: i32 = 8;
const ERRNO_FAULT: i32 = 21;
const ERRNO_INVAL: i32 = 28;
const ERRNO_SPIPE: i32 = 70;
const ENOSYS: i32 = 52;

/// `copy_write`'s answers; the shim's `PW_COPY_*`.
const COPY_TOO_LARGE: i32 = 1;
const COPY_NO_MEMORY: i32 = 2;
const COPY_FAULT: i32 = -1;

/// How much of the module's stdout and stderr is kept, for diagnostics.
const MAX_OUTPUT: usize = 16 * 1024;

/// The most buffers one write may name.
/// Host code runs outside the epoch deadline, so a write must be cheap whatever the module
/// asks; libc's stdio writes name at most two.
const MAX_IOVS: u32 = 16;

pub(crate) fn define(linker: &mut Linker<State>) -> wasmtime::Result<()> {
    linker.func_wrap(WASI, "fd_close", |_fd: i32| ERRNO_BADF)?;
    linker.func_wrap(WASI, "fd_read", |_: i32, _: i32, _: i32, _: i32| ERRNO_BADF)?;
    linker.func_wrap(WASI, "fd_seek", |fd: i32, _: i64, _: i32, _: i32| {
        if (0..=2).contains(&fd) {
            ERRNO_SPIPE
        } else {
            ERRNO_BADF
        }
    })?;
    linker.func_wrap(WASI, "fd_write", fd_write)?;
    linker.func_wrap(WASI, "clock_time_get", clock_time_get)?;
    linker.func_wrap(
        WASI,
        "environ_sizes_get",
        |mut caller: Caller<'_, State>, count: i32, size: i32| {
            if write(&mut caller, count, &0u32.to_le_bytes())
                && write(&mut caller, size, &0u32.to_le_bytes())
            {
                ERRNO_SUCCESS
            } else {
                ERRNO_FAULT
            }
        },
    )?;
    linker.func_wrap(WASI, "environ_get", |_: i32, _: i32| ERRNO_SUCCESS)?;
    linker.func_wrap("env", "__syscall_getdents64", |_: i32, _: i32, _: i32| {
        -ENOSYS
    })?;
    linker.func_wrap("env", "__syscall_unlinkat", |_: i32, _: i32, _: i32| {
        -ENOSYS
    })?;
    linker.func_wrap("env", "__syscall_rmdir", |_: i32| -ENOSYS)?;
    linker.func_wrap(
        "pdfium_host",
        "fallback_font_size",
        |caller: Caller<'_, State>| {
            caller
                .data()
                .fallback_font
                .as_ref()
                .map_or(0, |font| u32::try_from(font.len()).unwrap_or(0))
        },
    )?;
    linker.func_wrap(
        "pdfium_host",
        "fallback_font_read",
        |mut caller: Caller<'_, State>, at: i32, len: i32| {
            let Some(font) = caller.data().fallback_font.clone() else {
                return -1;
            };
            let len = usize::try_from(len).unwrap_or(usize::MAX);
            match font.get(..len) {
                Some(bytes) if write(&mut caller, at, bytes) => 0,
                _ => -1,
            }
        },
    )?;
    linker.func_wrap("pdfium_host", "copy_write", copy_write)?;
    Ok(())
}

/// Appends the `len` bytes at `at` to the PDF `pw_copy_pages` is saving, unless they would take
/// it past the caller's `max_bytes`.
fn copy_write(mut caller: Caller<'_, State>, at: i32, len: i32) -> i32 {
    let Some(memory) = memory(&mut caller) else {
        return COPY_FAULT;
    };
    let (data, state) = memory.data_and_store_mut(&mut caller);
    let (Some(copy), Some(bytes)) = (state.copy.as_mut(), slice(data, offset(at), offset(len)))
    else {
        return COPY_FAULT;
    };
    if bytes.len() > copy.max.saturating_sub(copy.bytes.len()) {
        return COPY_TOO_LARGE;
    }
    // Doubles as a Vec does, but never past the limit, so the host holds at most `max` bytes.
    let needed = copy.bytes.len() + bytes.len();
    if needed > copy.bytes.capacity() {
        let capacity = needed
            .max(copy.bytes.capacity().saturating_mul(2))
            .min(copy.max);
        if copy
            .bytes
            .try_reserve_exact(capacity - copy.bytes.len())
            .is_err()
        {
            return COPY_NO_MEMORY;
        }
    }
    copy.bytes.extend_from_slice(bytes);
    0
}

/// Keeps what the module writes to stdout or stderr, up to [`MAX_OUTPUT`] bytes.
fn fd_write(mut caller: Caller<'_, State>, fd: i32, iovs: i32, iovs_len: i32, written: i32) -> i32 {
    if fd != 1 && fd != 2 {
        return ERRNO_BADF;
    }
    let Some(memory) = memory(&mut caller) else {
        return ERRNO_FAULT;
    };
    let Some(iovs_len) = u32::try_from(iovs_len).ok().filter(|len| *len <= MAX_IOVS) else {
        return ERRNO_INVAL;
    };
    let (data, state) = memory.data_and_store_mut(&mut caller);
    let mut total: u32 = 0;
    for i in 0..iovs_len {
        let iov = slice(data, offset(iovs) + u64::from(i) * 8, 8);
        let Some([b0, b1, b2, b3, l0, l1, l2, l3]) =
            iov.and_then(|iov| <[u8; 8]>::try_from(iov).ok())
        else {
            return ERRNO_FAULT;
        };
        let base = u32::from_le_bytes([b0, b1, b2, b3]);
        let len = u32::from_le_bytes([l0, l1, l2, l3]);
        let Some(bytes) = slice(data, u64::from(base), u64::from(len)) else {
            return ERRNO_FAULT;
        };
        let room = MAX_OUTPUT.saturating_sub(state.output.len());
        state.output.extend(bytes.iter().take(room));
        total = total.saturating_add(len);
    }
    if write(&mut caller, written, &total.to_le_bytes()) {
        ERRNO_SUCCESS
    } else {
        ERRNO_FAULT
    }
}

/// Wall-clock time for clock 0, and time since the instance started for every other clock.
fn clock_time_get(mut caller: Caller<'_, State>, id: i32, _precision: i64, out: i32) -> i32 {
    let nanos = if id == 0 {
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map_or(0, |elapsed| elapsed.as_nanos())
    } else {
        caller.data().started.elapsed().as_nanos()
    };
    let nanos = u64::try_from(nanos).unwrap_or(u64::MAX);
    if write(&mut caller, out, &nanos.to_le_bytes()) {
        ERRNO_SUCCESS
    } else {
        ERRNO_FAULT
    }
}

fn memory(caller: &mut Caller<'_, State>) -> Option<wasmtime::Memory> {
    match caller.get_export("memory") {
        Some(Extern::Memory(memory)) => Some(memory),
        _ => None,
    }
}

/// A guest pointer, which the module passes as a signed 32-bit integer.
fn offset(pointer: i32) -> u64 {
    u64::from(pointer.cast_unsigned())
}

fn slice(data: &[u8], start: u64, len: u64) -> Option<&[u8]> {
    let start = usize::try_from(start).ok()?;
    let end = start.checked_add(usize::try_from(len).ok()?)?;
    data.get(start..end)
}

/// Writes `bytes` at the guest pointer `at`; false when it falls outside linear memory.
fn write(caller: &mut Caller<'_, State>, at: i32, bytes: &[u8]) -> bool {
    let Some(memory) = memory(caller) else {
        return false;
    };
    memory
        .write(
            caller,
            usize::try_from(offset(at)).unwrap_or(usize::MAX),
            bytes,
        )
        .is_ok()
}
