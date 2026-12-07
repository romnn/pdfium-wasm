/// The engine settings. build.rs compiles the module with the same settings the runtime
/// loads it with, because wasmtime refuses a precompiled module built under other ones.
fn engine_config() -> wasmtime::Config {
    let mut config = wasmtime::Config::new();
    // setjmp/longjmp in pdfium's C libraries compile to wasm exceptions.
    config.wasm_exceptions(true);
    // Deadlines and cancellation interrupt running code at epoch ticks.
    config.epoch_interruption(true);
    config
}
