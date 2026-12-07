# The exact inputs of the build, sourced by fetch-pdfium.sh and build-pdfium.sh.
# PDFIUM_REV is the head of branch chromium/7881, which pdfium-binaries' chromium/7881 release
# was built from.
PDFIUM_REV=91b9d569b34be4f38eed7b3c49b227356c3aadad
DEPOT_TOOLS_REV=d18cd705fdb3541d6ff3dd5202c1e0b30f7383fc
EMSDK_REV=6f5f24bb9f054458008a460357f4c012f5808513
EMSDK_VERSION=7.0.3

# Checks out commit $3 of repository $2 into directory $1, unless it is there already.
checkout_pinned() {
  if [ "$(git -C "$1" rev-parse HEAD 2>/dev/null)" != "$3" ]; then
    rm -rf "$1"
    git init -q "$1"
    git -C "$1" fetch -q --depth 1 "$2" "$3"
    git -C "$1" checkout -q FETCH_HEAD
  fi
}
