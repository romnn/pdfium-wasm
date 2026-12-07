#!/usr/bin/env bash
# Builds pdfium and the C ABI shim into one WASI module, build/out/pdfium.wasm, with Emscripten
# in standalone, pure-WASI mode, from the revisions scripts/pins.sh names.
#
# Runs again from scratch: every step resets or overwrites what it produced.
#   scripts/build-pdfium.sh          fetch, patch, configure, build, link
#   SKIP_FETCH=1 scripts/build-pdfium.sh   reuse the checkout, which must be at the pinned
#                                          revision (patches are reapplied)
#   SIMD=1 scripts/build-pdfium.sh   build with wasm SIMD128 into build/out-simd instead
set -euo pipefail

# The physical path: Emscripten's cache keys on the toolchain path.
ROOT="$(cd "$(dirname "$0")/.." && pwd -P)"
BUILD="$ROOT/build"
SRC="$BUILD/pdfium"
OUT="$BUILD/out${SIMD:+-simd}"
GN_OUT="$SRC/out/wasm${SIMD:+-simd}"
SIMD_FLAGS=()
[ -n "${SIMD:-}" ] && SIMD_FLAGS=(-msimd128)
. "$ROOT/scripts/pins.sh"
EMSDK="$BUILD/emsdk"
EMSCRIPTEN="$EMSDK/upstream/emscripten"
export EM_CONFIG="$EMSDK/.emscripten"
export PATH="$BUILD/depot_tools:$EMSCRIPTEN:$EMSDK/upstream/bin:$PATH"
export DEPOT_TOOLS_UPDATE=0

step() { printf '\n== %s\n' "$*"; }

if [ -z "${SKIP_FETCH:-}" ]; then
  step "fetch pdfium $PDFIUM_REV"
  "$ROOT/scripts/fetch-pdfium.sh"
fi
test "$(git -C "$SRC" rev-parse HEAD)" = "$PDFIUM_REV"

step "emsdk $EMSDK_VERSION"
checkout_pinned "$EMSDK" https://github.com/emscripten-core/emsdk.git "$EMSDK_REV"
if [ ! -x "$EMSCRIPTEN/emcc" ] || ! "$EMSCRIPTEN/emcc" --version 2>/dev/null | grep -q " $EMSDK_VERSION "; then
  "$EMSDK/emsdk" install "$EMSDK_VERSION"
  "$EMSDK/emsdk" activate "$EMSDK_VERSION"
fi

step "patch"
# Reset first so the patches apply to a clean tree on every run.
git -C "$SRC" checkout -q -- .
git -C "$SRC/build" checkout -q -- .
rm -rf "$SRC/build/config/wasm"
patch -p1 -d "$SRC" -i "$ROOT/patches/pdfium-binaries/pdfium-wasm.patch"
patch -p1 -d "$SRC/build" -i "$ROOT/patches/pdfium-binaries/build-wasm.patch"
mkdir -p "$SRC/build/config/wasm"
cp "$ROOT/patches/wasm-config.gn" "$SRC/build/config/wasm/BUILD.gn"
if [ -n "${SIMD:-}" ]; then
  sed -i 's/"-sWASM_LEGACY_EXCEPTIONS=0",/"-sWASM_LEGACY_EXCEPTIONS=0", "-msimd128",/' \
    "$SRC/build/config/wasm/BUILD.gn"
fi

step "configure"
mkdir -p "$GN_OUT"
cat > "$GN_OUT/args.gn" <<EOF
is_debug = false
is_component_build = false
treat_warnings_as_errors = false
pdf_is_standalone = true
pdf_is_complete_lib = true
pdf_enable_v8 = false
pdf_enable_xfa = false
pdf_use_partition_alloc = false
pdf_use_libyuv = false
target_os = "emscripten"
target_cpu = "wasm"
is_clang = false
use_custom_libcxx = false
emscripten_path = "$EMSCRIPTEN/"
EOF
(cd "$SRC" && buildtools/linux64/gn gen "$GN_OUT")

step "build libpdfium.a"
"$SRC/third_party/ninja/ninja" -C "$GN_OUT" pdfium

step "link pdfium.wasm"
mkdir -p "$OUT"
COMMON=(-O2 -sSUPPORT_LONGJMP=wasm -sWASM_LEGACY_EXCEPTIONS=0 ${SIMD_FLAGS[@]+"${SIMD_FLAGS[@]}"})
em++ "${COMMON[@]}" -I"$SRC" -I"$SRC/public" -c "$ROOT/shim/pdfium_wasm.cc" -o "$OUT/shim.o" -std=c++20 -fno-exceptions
EXPORTS=$(sed -n 's/^PW_EXPORT("\([a-z_0-9]*\)").*/_\1/p' "$ROOT/shim/pdfium_wasm.cc" | paste -sd, -)
em++ "${COMMON[@]}" \
  -sSTANDALONE_WASM -sPURE_WASI --no-entry \
  -sFILESYSTEM=0 \
  -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=16MB -sMAXIMUM_MEMORY=4GB \
  -sSTACK_SIZE=8MB \
  -sERROR_ON_UNDEFINED_SYMBOLS=1 \
  -sEXPORTED_FUNCTIONS="$EXPORTS,_malloc,_free" \
  -Wl,--stack-first \
  "$OUT/shim.o" "$GN_OUT/obj/libpdfium.a" \
  -o "$OUT/pdfium.wasm"

echo "$PDFIUM_REV" > "$OUT/pdfium.rev"
ls -l "$OUT/pdfium.wasm"

if [ -z "${SIMD:-}" ]; then
  step "publish to crates/pdfium-wasm/module"
  # The module and its notices are assembled beside the old ones and replace them together, so
  # a failure leaves the published module as it was.
  MODULE="$ROOT/crates/pdfium-wasm/module"
  rm -rf "$MODULE.new"
  mkdir -p "$MODULE.new"
  "$ROOT/scripts/collect-licenses.sh" "$SRC" "$GN_OUT" "$EMSCRIPTEN" "$MODULE.new/licenses"
  cp "$OUT/pdfium.wasm" "$MODULE.new/pdfium.wasm"
  rm -rf "$MODULE.old"
  mv "$MODULE" "$MODULE.old"
  mv "$MODULE.new" "$MODULE"
  rm -rf "$MODULE.old"
fi
