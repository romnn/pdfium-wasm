#!/usr/bin/env bash
# Downloads the public PDF that scripts/bench.py measures, and checks it against
# SHA256SUMS.public, so a changed upstream file fails here rather than moving the benchmarks.
# naca-tr1135-p1.pdf, beside this script, is page 1 of NACA Technical Report 1135
# (https://ntrs.nasa.gov/citations/19930091059), a U.S. government work in the public domain,
# committed because NASA's server is not always reachable from CI.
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
sha256sum -c "$CORPUS/SHA256SUMS.public"
