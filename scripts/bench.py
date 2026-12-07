#!/usr/bin/env python3
"""Measures fixed requests served by pdfium-wasm and by native pdfium (pdfium-embed).

Each case is one request a service could get: open a document from memory, read the text of or
render a few fixed pages, and close it. Per case and engine it records:

- wall time per request: each batch's time divided by its requests, the median over ROUNDS
  rounds, the engines alternating which runs first, so a busy stretch of the host weighs on both;
- peak RSS of the process serving a batch, the median over the rounds, which for wasm includes
  the compiled module and the instance's touched linear memory;
- instructions per request, counted by valgrind's callgrind inside the bench binary's
  `measured_requests` function alone, which no runner CPU changes;
- peak heap, from valgrind's massif, for the whole process serving one request: for wasm that is
  wasmtime's own heap, about 23 MiB of it for the module, held once per process, while pdfium's
  allocations sit in the instance's linear memory, recorded as guest memory.

It also times starting each engine in a new process, and compiling the module without a cache.
Every request's output (characters read or pixel sizes) must match between the engines and
across runs, or the benchmark fails before recording anything.

The results are written as a github-action-benchmark `customSmallerIsBetter` list whose `extra`
strings carry benchtrail's typed payload.
Only wall times record the CPU model in their environment, so the dashboard splits them by CPU,
while counts and memory stay one series across runners.

With `--readme`, it also writes the wall times and peak RSS as one HTML table between the
`<!-- bench:start -->` and `<!-- bench:end -->` lines of that file, with the machine, its load and
the commit in the caption, for an idle run on a fixed machine.

Usage: python3 scripts/bench.py --binary target/release/bench [--json PATH] [--readme PATH]
       [--valgrind PATH] [--rounds N]
The documents come from corpus/ (one committed, one that corpus/fetch.sh downloads) and the
crate's test fixtures.
"""

import argparse
import datetime
import html
import json
import os
import platform
import re
import shutil
import statistics
import subprocess
import sys
import tempfile
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MIB = 1024 * 1024


@dataclass(frozen=True)
class Case:
    document: str
    path: str
    operation: str
    pages: str
    # Requests per timed batch, so each batch takes about a second natively.
    repeat: int
    # The document as a link, for the README's table.
    link: str

    def label(self) -> str:
        """The request as the README's table names it, from what the case does."""
        count = len(self.pages.split(","))
        work = "text of" if self.operation == "text" else "render of"
        return f"{self.link}: {work} {count} page{'s' if count > 1 else ''}"


FIXTURE = "crates/pdfium-wasm/tests/fixtures/text.pdf"
FIXTURE_LINK = f'<a href="https://github.com/romnn/pdfium-wasm/blob/main/{FIXTURE}">text.pdf</a>'
ARXIV_LINK = '<a href="https://arxiv.org/abs/1706.03762v7">arXiv paper</a>'
SCAN_LINK = '<a href="https://ntrs.nasa.gov/citations/19930091059">NACA scan</a>'
CASES = [
    # A three-page text document, the fixed cost of a request.
    Case("fixture", FIXTURE, "text", "0,1,2", 50, FIXTURE_LINK),
    Case("fixture", FIXTURE, "render", "0", 20, FIXTURE_LINK),
    # A typeset paper with embedded fonts and vector figures.
    Case("arxiv", "corpus/public/text-arxiv-attention.pdf", "text", "0,1,2,3,4", 20, ARXIV_LINK),
    # Its third page holds the model's architecture figure.
    Case("arxiv", "corpus/public/text-arxiv-attention.pdf", "render", "2", 10, ARXIV_LINK),
    # A scanned report, whose pages are images to decode.
    Case("scan", "corpus/naca-tr1135-p1.pdf", "render", "0", 10, SCAN_LINK),
]
ENGINES = ("native", "wasm")


def child(args: list[str]) -> dict:
    """Runs one command that prints a JSON object, failing the benchmark when it fails.

    The object gains `peak_rss`, the process's peak resident set in bytes, which the kernel
    reports when the process is reaped.
    """
    with tempfile.TemporaryFile(mode="w+") as stderr:
        process = subprocess.Popen(args, stdout=subprocess.PIPE, stderr=stderr, text=True)
        stdout = process.stdout.read()
        _, status, usage = os.wait4(process.pid, 0)
        # Reaped here, so Popen must not wait for the process again.
        process.returncode = os.waitstatus_to_exitcode(status)
        if process.returncode != 0:
            stderr.seek(0)
            sys.exit(f"{' '.join(args)} failed:\n{stderr.read()}")
    # Linux reports ru_maxrss in KiB.
    return {**json.loads(stdout.splitlines()[-1]), "peak_rss": usage.ru_maxrss * 1024}


def request(binary: Path, case: Case, engine: str, repeat: int) -> list[str]:
    return [str(binary), "request", engine, case.operation, str(ROOT / case.path), case.pages,
            str(repeat)]


def instructions(valgrind: str, args: list[str], out: Path) -> tuple[int, dict]:
    """Instructions of the timed requests, from callgrind's totals line, and the run's output."""
    served = child([valgrind, "--tool=callgrind", "--collect-atstart=no",
                    "--toggle-collect=*measured_requests*", f"--callgrind-out-file={out}", *args])
    for line in out.read_text().splitlines():
        if line.startswith("totals:") and int(line.split()[1]) > 0:
            return int(line.split()[1]), served
    sys.exit(f"callgrind counted no instructions in {out}: is measured_requests in the binary?")


def peak_heap(valgrind: str, args: list[str], out: Path) -> tuple[int, dict]:
    """The peak of the heap and the allocator's overhead over massif's snapshots."""
    served = child([valgrind, "--tool=massif", "--peak-inaccuracy=0.0",
                    f"--massif-out-file={out}", *args])
    peak, heap = 0, 0
    for line in out.read_text().splitlines():
        if line.startswith("mem_heap_B="):
            heap = int(line.split("=")[1])
        elif line.startswith("mem_heap_extra_B="):
            peak = max(peak, heap + int(line.split("=")[1]))
    return peak, served


def cpu_model() -> str:
    """The host's CPU, shown beside each run: runner hardware varies between runs."""
    try:
        for line in Path("/proc/cpuinfo").read_text().splitlines():
            if line.startswith("model name"):
                return line.split(":", 1)[1].strip()
    except OSError:
        pass
    return platform.machine()


# The vendor words a CPU model name starts with, which `short_cpu` drops.
CPU_VENDORS = ("AMD", "Intel", "Apple")


def short_cpu(raw: str) -> str:
    """A CPU model name without its noise, which names a series on the dashboard.

    "AMD EPYC 7763 64-Core Processor" is "EPYC 7763", "Intel(R) Xeon(R) Platinum 8370C CPU @
    2.80GHz" is "Xeon Platinum 8370C". A name that does not start with a known vendor stays as it
    is, whitespace collapsed.
    """
    collapsed = " ".join(raw.split())
    words = re.sub(r"\((?:R|TM|C)\)", "", collapsed, flags=re.IGNORECASE).split()
    vendor = next((v for v in CPU_VENDORS if words and words[0].casefold() == v.casefold()), None)
    if vendor is None:
        return collapsed
    if words[0] != vendor and words[0].isupper():
        words = [word.capitalize() if word.isalpha() else word for word in words]
    text = " ".join(words[1:])
    text = re.sub(r" CPU @ [0-9.]+ ?[GM]Hz$", "", text, flags=re.IGNORECASE)
    text = re.sub(r" (?:[0-9]+-Core )?Processor$", "", text, flags=re.IGNORECASE)
    return text or collapsed


def version(args: list[str]) -> str:
    return subprocess.run(args, capture_output=True, text=True, check=True).stdout.strip()


def entry(dimensions: dict, metric: str, label: str, unit: str, value, environment: dict,
          text: str) -> dict:
    """One `customSmallerIsBetter` entry with benchtrail's typed payload in `extra`."""
    payload = {
        "benchtrail": {
            "version": 1,
            "dimensions": dimensions,
            "metric": {"id": metric, "label": label, "direction": "lower"},
            "environment": environment,
        },
        "text": text,
    }
    name = "/".join(dimensions.values())
    return {"name": f"{name} {metric}", "unit": unit, "value": value,
            "extra": json.dumps(payload, separators=(",", ":"))}


def readable(value: float) -> str:
    """Three significant digits, without an exponent: 0.316, 20.0, 113."""
    return f"{value:#.3g}" if value < 100 else f"{value:.0f}"


def readme_table(wall: dict, rss: dict, setup: dict, compile_ms: float, caption: str) -> str:
    """The README's table: per request, each engine's wall time and peak RSS, and their ratio."""
    rows = []
    for case in CASES:
        native = statistics.median(wall[case, "native"])
        wasm = statistics.median(wall[case, "wasm"])
        rows.append([case.label(), f"{readable(native)} / {readable(wasm)}",
                     f"{wasm / native:.1f}×",
                     f"{statistics.median(rss[case, 'native']) / MIB:.0f} / "
                     f"{statistics.median(rss[case, 'wasm']) / MIB:.0f}"])
    native = statistics.median(setup["native"])
    wasm = statistics.median(setup["wasm"])
    rows.append(["Start the engine, wasm from its cache",
                 f"{readable(native)} / {readable(wasm)}", f"{wasm / native:.1f}×", ""])
    # Native and wasm share a cell per metric, so the table fits a phone's width.
    lines = [
        '<div align="center">',
        "",
        "<table>",
        "  <tr><th>Request</th><th>Wall time, ms<br><sub>native / wasm</sub></th>"
        "<th>Wasm ÷ native</th><th>Peak RSS, MiB<br><sub>native / wasm</sub></th></tr>",
    ]
    for row in rows:
        cells = [f"<td>{row[0]}</td>"] + [f'<td align="right">{cell}</td>' for cell in row[1:]]
        lines.append("  <tr>" + "".join(cells) + "</tr>")
    lines += ["</table>", "", "</div>", "", f"<sub>{caption} Starting a sandbox with wasmtime's "
              f"cache disabled, which compiles the module, took {compile_ms / 1000:.1f} s.</sub>"]
    return "\n".join(lines)


def write_readme(path: Path, table: str) -> None:
    """Replaces the lines between the README's benchmark markers with `table`."""
    start, end = "<!-- bench:start -->", "<!-- bench:end -->"
    text = path.read_text()
    if text.count(start) != 1 or text.count(end) != 1 or text.index(start) > text.index(end):
        sys.exit(f"{path} needs one {start} line followed by one {end} line")
    before, rest = text.split(start)
    _, after = rest.split(end)
    path.write_text(f"{before}{start}\n{table}\n{end}{after}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--binary", type=Path, required=True, help="the release bench binary")
    parser.add_argument("--json", type=Path, help="where to write the history")
    parser.add_argument("--readme", type=Path, help="the README to write the table into")
    parser.add_argument("--valgrind", help="the valgrind that counts instructions and heap "
                        "(default: the one on PATH; an empty value or none found measures only times and RSS)")
    parser.add_argument("--rounds", type=int, default=10, help="timed batches per case and engine")
    args = parser.parse_args()
    if not args.json and not args.readme:
        parser.error("name --json, --readme or both, or the results go nowhere")

    missing = [case.path for case in CASES if not (ROOT / case.path).exists()]
    if missing:
        sys.exit(f"missing {', '.join(sorted(set(missing)))}: run corpus/fetch.sh")
    rustc = version(["rustc", "--version"])
    cpu_name = cpu_model()
    cpu = short_cpu(cpu_name)
    valgrind_path = shutil.which("valgrind") if args.valgrind is None else args.valgrind or None
    valgrind = version([valgrind_path, "--version"]) if valgrind_path else None
    if not valgrind:
        print("valgrind not found: instructions and heap are not measured", file=sys.stderr)

    load_before = os.getloadavg()[0]
    # A first wasm request compiles the module into wasmtime's cache, outside any timing.
    child(request(args.binary, CASES[0], "wasm", 0))
    compile_ms = statistics.median(
        child([str(args.binary), "compile"])["compile_ms"] for _ in range(3))

    outputs = {}

    def checked(case: Case, engine: str, served: dict) -> dict:
        """A measured run, which must match the first output and, for wasm, load a cached module."""
        outputs.setdefault(case, served["output"])
        if served["output"] != outputs[case]:
            sys.exit(f"{case} {engine} produced {served['output']}, not {outputs[case]}")
        if engine == "wasm" and not served["cache_hits"]:
            sys.exit(f"{case} {engine} compiled the module instead of loading it from the cache")
        return served

    wall = {(case, engine): [] for case in CASES for engine in ENGINES}
    rss = {(case, engine): [] for case in CASES for engine in ENGINES}
    setup = {engine: [] for engine in ENGINES}
    for round_index in range(args.rounds):
        for case in CASES:
            for engine in ENGINES[::-1] if round_index % 2 else ENGINES:
                command = request(args.binary, case, engine, case.repeat)
                served = checked(case, engine, child(command))
                wall[case, engine].append(served["batch_ms"] / case.repeat)
                rss[case, engine].append(served["peak_rss"])
                setup[engine].append(served["setup_ms"])
        print(f"round {round_index + 1}/{args.rounds}", file=sys.stderr)
    load = max(load_before, os.getloadavg()[0])

    counted = {}
    if valgrind:
        with tempfile.TemporaryDirectory() as work:
            work = Path(work)
            # valgrind hides CPU features from the program, so wasmtime looks the module up under
            # another cache key and compiles it once more here, in about a minute.
            child([valgrind_path, "--tool=none", *request(args.binary, CASES[0], "wasm", 0)])
            for case in CASES:
                for engine in ENGINES:
                    command = request(args.binary, case, engine, 1)
                    count, served = instructions(valgrind_path, command, work / "callgrind.out")
                    checked(case, engine, served)
                    heap, served = peak_heap(valgrind_path, command, work / "massif.out")
                    counted[case, engine] = (count, heap, checked(case, engine, served)["guest_bytes"])
                    print(f"counted {case.document} {case.operation} {engine}", file=sys.stderr)

    timed = f"median of {args.rounds} batches; {cpu_name}; {rustc}"
    history = [entry({"document": "module", "operation": "compile", "engine": "wasm"},
                     "wall", "Wall time", "ms", round(compile_ms, 1),
                     {"rustc": rustc, "cpu": cpu}, f"median of 3 compiles; {cpu_name}; {rustc}")]
    for case in CASES:
        for engine in ENGINES:
            dimensions = {"document": case.document, "operation": case.operation,
                          "engine": engine}
            history.append(entry(dimensions, "wall", "Wall time", "ms",
                                 round(statistics.median(wall[case, engine]), 3),
                                 {"rustc": rustc, "cpu": cpu}, timed))
            history.append(entry(dimensions, "rss", "Peak RSS", "MiB",
                                 round(statistics.median(rss[case, engine]) / MIB, 1),
                                 {"rustc": rustc}, f"median of {args.rounds} processes; {rustc}"))
            if (case, engine) not in counted:
                continue
            count, heap, guest = counted[case, engine]
            counted_by = {"rustc": rustc, "valgrind": valgrind}
            history.append(entry(dimensions, "instructions", "Instructions", "instructions",
                                 count, counted_by, f"one callgrind run; {valgrind}; {rustc}"))
            history.append(entry(dimensions, "heap", "Peak heap", "MiB", round(heap / MIB, 2),
                                 counted_by, f"one massif run; {valgrind}; {rustc}"))
            if guest is not None:
                history.append(entry(dimensions, "guest-memory", "Guest memory", "MiB",
                                     round(guest / MIB, 2), {"rustc": rustc},
                                     "the instance's linear memory after the request"))
    if args.json:
        args.json.parent.mkdir(parents=True, exist_ok=True)
        args.json.write_text(json.dumps(history, indent=2) + "\n")
    if args.readme:
        commit = version(["git", "-C", str(ROOT), "describe", "--always", "--dirty"])
        caption = (f"Median wall time per request over {args.rounds} batches, and median peak RSS "
                   f"of the process serving a batch, on {html.escape(cpu_name)} with a 1-minute "
                   f"load average of {load:.1f}, run at commit {commit} with {rustc} on "
                   f"{datetime.date.today().isoformat()}.")
        write_readme(args.readme, readme_table(wall, rss, setup, compile_ms, caption))


if __name__ == "__main__":
    main()
