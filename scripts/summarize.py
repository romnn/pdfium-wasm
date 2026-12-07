"""Prints the benchmark tables for REPORT.md from results/raw/.

Per-page times come from scripts/bench-pages.sh: criterion's median for each benchmark in each
run, shown as the median over the runs and their range.
A ratio is wasm over native within each run, where the two ran seconds apart, as the median
over the runs and their range; the host's load moves between runs more than within one.
"""

import collections
import json
import pathlib
import statistics
import sys

raw = sys.argv[1] if len(sys.argv) > 1 else "results/raw"


def cell(values, digits=3):
    if not values:
        return "–"
    f = lambda v: f"{v:.{digits}g}"
    return f"{f(statistics.median(values))} ({f(min(values))}–{f(max(values))})"


def ratio(wasm, native):
    """Wasm over native per run, for the runs that measured both."""
    ratios = [wasm[run] / native[run] for run in wasm.keys() & native.keys()]
    if not ratios:
        return "–"
    return f"{statistics.median(ratios):.2f}× ({min(ratios):.2f}–{max(ratios):.2f})"


def criterion():
    """Criterion's median in ms, keyed by document, benchmark and run."""
    runs = collections.defaultdict(lambda: collections.defaultdict(dict))
    for estimates in sorted(pathlib.Path(raw, "criterion").glob("*/*/run*/estimates.json")):
        doc, bench, run = estimates.parts[-4], estimates.parts[-3], estimates.parts[-2]
        median = json.loads(estimates.read_text())["median"]["point_estimate"]
        runs[doc][bench][run] = median / 1e6
    return runs


def speed():
    runs = criterion()
    memory = {}
    if pathlib.Path(raw, "memory.jsonl").exists():
        for line in open(f"{raw}/memory.jsonl"):
            row = json.loads(line)
            memory[row["doc"].removesuffix(".pdf")] = row["memory_after_render"] / 2**20
    print("| Document | Text native ms | Text wasm ms | × | Render native ms | Render wasm ms | × | "
          "Open native ms | Open wasm ms | Wasm memory MiB |")
    print("|---|---|---|---|---|---|---|---|---|---|")
    for doc, benches in runs.items():
        b = lambda name: benches.get(name, {})
        mem = f"{memory[doc]:.0f}" if doc in memory else "–"
        v = lambda name: list(b(name).values())
        print(f"| {doc} | {cell(v('text_native'))} | {cell(v('text_wasm'))} | "
              f"{ratio(b('text_wasm'), b('text_native'))} | {cell(v('render_native'))} | "
              f"{cell(v('render_wasm'))} | {ratio(b('render_wasm'), b('render_native'))} | "
              f"{cell(v('open_native'))} | {cell(v('open_wasm'))} | {mem} |")
    loads = pathlib.Path(raw, "criterion", "loads.txt")
    if loads.exists():
        values = [float(line.split()[2]) for line in loads.read_text().splitlines()]
        print(f"Runs: {len(values) // 2}; 1-minute load average {min(values):.1f}–{max(values):.1f}.")


def startup():
    try:
        rows = [json.loads(line) for line in open(f"{raw}/startup.jsonl")]
    except FileNotFoundError:
        return
    compile = [r["compile_ms"] for r in rows]
    load = [r["load_ms"] for r in rows]
    opens = [statistics.median(r["open_ms"]) for r in rows]
    drops = [statistics.median(r["drop_ms"]) for r in rows]
    native = [r["native_load_ms"] for r in rows]
    print("\n| Startup | Median (range) over runs |")
    print("|---|---|")
    print(f"| Compile the module into an empty cache ms | {cell(compile)} |")
    print(f"| Load the module from the cache (Engine, Module::new, link) ms | {cell(load)} |")
    print(f"| Open the 3-page fixture (instance, libc init, FPDF_InitLibrary, open) ms | {cell(opens)} |")
    print(f"| Drop a document ms | {cell(drops)} |")
    print(f"| Native pdfium first use (extract, dlopen, FPDF_InitLibrary) ms | {cell(native)} |")
    print(f"| Module size: wasm / precompiled | {rows[0]['wasm_bytes'] / 2**20:.2f} MiB / "
          f"{rows[0]['compiled_bytes'] / 2**20:.2f} MiB |")
    loads = [float(r["load"].split()[0]) for r in rows if r["load"]]
    load_range = f"; load {min(loads):.1f}–{max(loads):.1f}" if loads else ""
    print(f"\nRuns: {len(rows)}, each a fresh process timing 200 opens{load_range}.")


def parallel():
    try:
        rows = [json.loads(line) for line in open(f"{raw}/parallel.jsonl")]
    except FileNotFoundError:
        return
    cells = collections.defaultdict(list)
    for row in rows:
        cells[(row["threads"], row["engine"])].append(row["pages_per_second"])
    engines = ["native", "native-process", "wasm"]
    print("\n| Threads | " + " | ".join(engines) + " |")
    print("|---|" + "---|" * len(engines))
    for threads in sorted({t for t, _ in cells}):
        print(f"| {threads} | " + " | ".join(
            f"{statistics.median(cells[(threads, e)]):.1f} ({min(cells[(threads, e)]):.1f}–"
            f"{max(cells[(threads, e)]):.1f})" for e in engines) + " |")
    loads = [float(r["load"].split()[0]) for r in rows]
    rounds = len({r.get("round", 0) for r in rows})
    print(f"\nPages per second, median (range) over {rounds} rounds; load {min(loads):.1f}–{max(loads):.1f}.")


speed()
startup()
parallel()
