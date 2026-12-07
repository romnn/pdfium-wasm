#!/usr/bin/env bash
# Runs the criterion bench (crates/bench/benches/pages.rs) RUNS times, 5 by default, as
# baselines run1, run2, ..., with the load average before and after each, and replaces
# results/raw/criterion/ with their estimates for scripts/summarize.py.
# Criterion writes to a directory of its own that each invocation starts empty, so no estimate
# from an earlier or differently filtered invocation can mix in.
# Arguments go to criterion, such as a filter: scripts/bench-pages.sh text-arxiv
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd -P)"
OUT="$ROOT/results/raw/criterion"
export CRITERION_HOME="$ROOT/target/criterion-pages"
rm -rf "$CRITERION_HOME"
mkdir -p "$CRITERION_HOME"
cd "$ROOT"
for run in $(seq 1 "${RUNS:-5}"); do
  echo "run$run start $(cat /proc/loadavg)" >> "$CRITERION_HOME/loads.txt"
  cargo bench -p bench --bench pages -- --save-baseline "run$run" --noplot "$@"
  echo "run$run end $(cat /proc/loadavg)" >> "$CRITERION_HOME/loads.txt"
done
# Collect into a staging directory, and replace the saved results only once every run has
# produced estimates, so a filter that matches nothing cannot wipe them.
STAGE="$OUT.new"
rm -rf "$STAGE"
mkdir -p "$STAGE"
cp "$CRITERION_HOME/loads.txt" "$STAGE/"
(cd "$CRITERION_HOME" && find . -path '*/run[0-9]*/estimates.json' -print0 |
  xargs -0 --no-run-if-empty cp --parents -t "$STAGE")
for run in $(seq 1 "${RUNS:-5}"); do
  if ! compgen -G "$STAGE/*/*/run$run/estimates.json" > /dev/null; then
    echo "run$run produced no estimates; keeping $OUT" >&2
    exit 1
  fi
done
rm -rf "$OUT"
mv "$STAGE" "$OUT"
