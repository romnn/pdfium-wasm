#!/usr/bin/env bash
# Downloads the public PDFs that scripts/bench.py measures, and checks them against
# SHA256SUMS.public, so a changed upstream file fails here rather than moving the benchmarks.
set -euo pipefail
CORPUS="$(cd "$(dirname "$0")" && pwd -P)"
mkdir -p "$CORPUS/public"
cd "$CORPUS/public"
# Downloads to a .part file first, so an interrupted download is not taken for a finished one.
get() {
  [ -f "$1" ] && return
  curl -sSfL --retry 3 --max-time 600 -A "pdf-corpus-fetch" -o "$1.part" "$2"
  mv "$1.part" "$1"
}
get text-arxiv-attention.pdf https://arxiv.org/pdf/1706.03762v7
get scan-naca-tr1135.pdf https://ntrs.nasa.gov/api/citations/19930091059/downloads/19930091059.pdf
sha256sum -c "$CORPUS/SHA256SUMS.public"
