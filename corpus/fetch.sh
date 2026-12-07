#!/usr/bin/env bash
# Rebuilds the corpus: public PDFs (checked against SHA256SUMS.public), files from pdfium's
# own test resources at the built revision, and the generated hostile PDFs.
set -euo pipefail
CORPUS="$(cd "$(dirname "$0")" && pwd -P)"
UA="pdf-corpus-fetch"
mkdir -p "$CORPUS/public" "$CORPUS/pdfium-testing"
cd "$CORPUS/public"
# Downloads to a .part file first, so an interrupted download is not taken for a finished one.
get() {
  [ -f "$1" ] && return
  curl -sSfL --max-time 600 -A "$UA" -o "$1.part" "$2"
  mv "$1.part" "$1"
}
get text-arxiv-attention.pdf https://arxiv.org/pdf/1706.03762v7
get pages-iso32000-2008.pdf https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf
get fonts-unicode16-full.pdf https://www.unicode.org/versions/Unicode16.0.0/UnicodeStandard-16.0.pdf
get fonts-unicode-hiragana.pdf https://www.unicode.org/charts/PDF/U3040.pdf
get fonts-unicode-cyrillic.pdf https://www.unicode.org/charts/PDF/U0400.pdf
get scan-naca-tr1135.pdf https://ntrs.nasa.gov/api/citations/19930091059/downloads/19930091059.pdf
if [ ! -f image-eso-ar2021-p1-30.pdf ]; then
  # ESO's 2021 annual report is 309 MB; its first 30 pages keep 41 large photos.
  get image-eso-ar2021.pdf https://www.eso.org/public/archives/annualreports/pdf/ar_2021.pdf
  grep image-eso-ar2021.pdf "$CORPUS/SHA256SUMS.public" | sha256sum -c -
  qpdf image-eso-ar2021.pdf --pages . 1-30 -- image-eso-ar2021-p1-30.pdf
  rm image-eso-ar2021.pdf
fi
grep -v "image-eso-ar2021.pdf" "$CORPUS/SHA256SUMS.public" | sha256sum -c -
cd "$CORPUS/pdfium-testing"
for f in jpx_lzw bug_631912 bug_1646 bug_42270471 bug_1591 bug_1919 annotation_stamp_with_ap \
  363015187 text_form_multiple rotated_text_90 bug_431824298; do
  cp "$CORPUS/../build/pdfium/testing/resources/$f.pdf" .
done
python3 -I "$CORPUS/make_hostile.py" "$CORPUS/hostile"
python3 -I "$CORPUS/make_fonts.py" "$CORPUS/generated"
python3 -I "$CORPUS/make_malformed.py" "$CORPUS/generated"
# A document that needs a user password.
qpdf --encrypt user owner 256 -- "$CORPUS/public/text-arxiv-attention.pdf" "$CORPUS/generated/password.pdf"
