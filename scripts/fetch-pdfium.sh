#!/usr/bin/env bash
# Fetches depot_tools and the pdfium checkout at the revisions scripts/pins.sh names, under
# build/.
# Safe to run again: it drops earlier patches and syncs to the pinned revision.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd -P)"
BUILD="$ROOT/build"
. "$ROOT/scripts/pins.sh"
mkdir -p "$BUILD"
cd "$BUILD"
checkout_pinned depot_tools https://chromium.googlesource.com/chromium/tools/depot_tools.git \
  "$DEPOT_TOOLS_REV"
export PATH="$BUILD/depot_tools:$PATH"
export DEPOT_TOOLS_UPDATE=0
if [ ! -f .gclient ]; then
  gclient config --unmanaged https://pdfium.googlesource.com/pdfium.git \
    --custom-var checkout_configuration=minimal
  echo "target_os = [ 'emscripten' ]" >> .gclient
fi
if [ -d pdfium ]; then
  # Drop earlier patches so they apply again on a clean tree.
  find pdfium -name .git -prune -execdir git checkout -q -- . \;
fi
# A fresh depot_tools downloads gsutil on first use, and parallel downloads race for its lock,
# so fetch it once first.
# Its exit status does not matter: it fails afterwards for want of luci-auth, which anonymous
# downloads do not need.
python3 depot_tools/gsutil.py version > /dev/null 2>&1 || true
# Syncing again resumes, so one retry covers a dropped connection.
gclient sync -r "pdfium@$PDFIUM_REV" --no-history --shallow --nohooks ||
  gclient sync -r "pdfium@$PDFIUM_REV" --no-history --shallow --nohooks
# testing/BUILD.gn names //third_party/simdutf unconditionally, but DEPS checks it out only
# together with V8, which the minimal configuration skips.
SIMDUTF_REV=$(sed -n "s/.*'simdutf_revision': '\([0-9a-f]*\)'.*/\1/p" pdfium/DEPS)
if [ "$(git -C pdfium/third_party/simdutf rev-parse HEAD 2>/dev/null)" != "$SIMDUTF_REV" ]; then
  rm -rf pdfium/third_party/simdutf
  git init -q pdfium/third_party/simdutf
  git -C pdfium/third_party/simdutf fetch -q --depth 1 \
    https://chromium.googlesource.com/chromium/src/third_party/simdutf "$SIMDUTF_REV"
  git -C pdfium/third_party/simdutf checkout -q FETCH_HEAD
fi
test "$(git -C pdfium rev-parse HEAD)" = "$PDFIUM_REV"
echo "pdfium $PDFIUM_REV"
