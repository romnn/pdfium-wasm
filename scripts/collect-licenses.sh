#!/usr/bin/env bash
# Writes the license of every library compiled into pdfium.wasm to the directory $4.
# The libraries are pdfium's third-party directories its build.ninja names (under their
# directory or gn target names), plus the parts of Emscripten's runtime linked into every module.
# Usage: collect-licenses.sh <pdfium checkout> <gn output dir> <emscripten dir> <output dir>
set -euo pipefail
SRC="$1"
GN_OUT="$2"
EMSCRIPTEN="$3"
OUT="$4"
rm -rf "$OUT"
mkdir -p "$OUT"

# Copies the first of the license files $2... that exists, relative to third_party/, to $1.
copy() {
  local name="$1"
  shift
  for file in "$@"; do
    if [ -f "$SRC/third_party/$file" ]; then
      cp "$SRC/third_party/$file" "$OUT/$name"
      return
    fi
  done
  echo "no license file for $name among: $*" >&2
  exit 1
}

cp "$SRC/LICENSE" "$OUT/pdfium.txt"
cp "$EMSCRIPTEN/LICENSE" "$OUT/emscripten.txt"
RUNTIME="$EMSCRIPTEN/system/lib"
cp "$RUNTIME/libc/musl/COPYRIGHT" "$OUT/musl.txt"
cp "$RUNTIME/libcxx/LICENSE.TXT" "$OUT/libcxx.txt"
cp "$RUNTIME/libcxxabi/LICENSE.TXT" "$OUT/libcxxabi.txt"
cp "$RUNTIME/libunwind/LICENSE.TXT" "$OUT/libunwind.txt"
cp "$RUNTIME/compiler-rt/LICENSE.TXT" "$OUT/compiler-rt.txt"
LIBRARIES=$(sed -n 's/.*third_party\/\([a-z0-9_-]*\).*/\1/p' "$GN_OUT/build.ninja" | sort -u)
while read -r library; do
  case "$library" in
    abseil-cpp) copy abseil.txt abseil-cpp/LICENSE ;;
    agg23 | fx_agg) copy agg23.txt agg23/copying ;;
    fast_float) copy fast_float.txt fast_float/src/LICENSE-MIT fast_float/LICENSE-MIT ;;
    freetype | fx_freetype) copy freetype.txt freetype/FTL.TXT ;;
    harfbuzz) copy harfbuzz.txt harfbuzz/src/COPYING harfbuzz/COPYING ;;
    icu) copy icu.txt icu/LICENSE ;;
    lcms | lcms2 | fx_lcms2) copy lcms.txt lcms/LICENSE ;;
    libjpeg_turbo | jpeg)
      copy libjpeg_turbo.md libjpeg_turbo/LICENSE.md
      copy libjpeg_turbo.ijg libjpeg_turbo/README.ijg
      ;;
    libopenjpeg | libopenjpeg2 | fx_libopenjpeg) copy libopenjpeg.txt libopenjpeg/LICENSE ;;
    libpng | png) copy libpng.txt libpng/LICENSE ;;
    libtiff | tiff | fx_tiff) copy libtiff.md libtiff/LICENSE.md ;;
    simdutf) copy simdutf.txt simdutf/LICENSE ;;
    zlib) copy zlib.txt zlib/LICENSE ;;
    # Test code and fonts: nothing of them is linked into the module.
    googletest | test_fonts) ;;
    *)
      echo "no license rule for third_party/$library" >&2
      exit 1
      ;;
  esac
done <<< "$LIBRARIES"
