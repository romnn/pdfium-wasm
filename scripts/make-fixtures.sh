#!/usr/bin/env bash
# Regenerates the PDFs the tests read, in crates/pdfium-wasm/tests/fixtures/.
# Needs python3, qpdf (for the encrypted fixture) and Debian's DejaVu Sans 2.37 (for broken-cmap).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd -P)"
OUT="$ROOT/crates/pdfium-wasm/tests/fixtures"
mkdir -p "$OUT"
for script in make_text make_hostile make_fonts make_malformed; do
  python3 -I "$ROOT/scripts/fixtures/$script.py" "$OUT"
done
# broken-cmap.pdf embeds a modified DejaVu Sans, whose license travels with it.
cp /usr/share/doc/fonts-dejavu-core/copyright "$OUT/broken-cmap.LICENSE.txt"
# Encrypted documents, one that needs a user password and one that opens without; qpdf
# encrypts with a fresh ID on every run.
qpdf --encrypt user owner 256 -- "$OUT/text.pdf" "$OUT/password.pdf"
qpdf --encrypt "" owner 256 -- "$OUT/text.pdf" "$OUT/encrypted.pdf"
