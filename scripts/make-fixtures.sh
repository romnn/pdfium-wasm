#!/usr/bin/env bash
# Regenerates the PDFs the tests read, in crates/pdfium-wasm/tests/fixtures/.
# Needs python3, uv, qpdf (for the encrypted fixtures), and Debian's DejaVu Sans 2.37 and
# fonts-droid-fallback (for broken-cmap and the fallback font).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd -P)"
OUT="$ROOT/crates/pdfium-wasm/tests/fixtures"
mkdir -p "$OUT"
for script in make_text make_geometry make_words make_text_layer make_forms make_hostile make_fonts \
  make_malformed; do
  python3 -I "$ROOT/scripts/fixtures/$script.py" "$OUT"
done
# broken-cmap.pdf embeds a modified DejaVu Sans, whose license travels with it.
cp /usr/share/doc/fonts-dejavu-core/copyright "$OUT/broken-cmap.LICENSE.txt"
# The fallback font for fonts-nonembedded.pdf: Droid Sans Fallback, cut to its Japanese line.
uv run --no-project --with fonttools pyftsubset \
  /usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf \
  --text="日本語のテキスト、埋め込みなし" --output-file="$OUT/droid-sans-fallback-subset.ttf"
cp /usr/share/doc/fonts-droid-fallback/copyright "$OUT/droid-sans-fallback-subset.LICENSE.txt"
zcat /usr/share/doc/fonts-droid-fallback/NOTICE.gz > "$OUT/droid-sans-fallback-subset.NOTICE.txt"
# Encrypted documents, one that needs a user password and one that opens without; qpdf
# encrypts with a fresh ID on every run.
qpdf --encrypt user owner 256 -- "$OUT/text.pdf" "$OUT/password.pdf"
qpdf --encrypt "" owner 256 -- "$OUT/text.pdf" "$OUT/encrypted.pdf"
