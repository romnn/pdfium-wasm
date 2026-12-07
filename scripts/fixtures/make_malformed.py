"""Writes PDFs whose damage sends pdfium's C libraries through setjmp/longjmp, which the wasm
build compiles to wasm exceptions, into the directory given as its argument:

broken-jpeg.pdf   A DCT image whose scan names a component its frame does not have: libjpeg
                  stops with "Invalid component ID" through its error_exit, which longjmps
                  back to pdfium.
broken-cmap.pdf   Text in an embedded TrueType font (DejaVu Sans, from the host) whose format 4
                  cmap claims 32767 segments, more than the table holds: FreeType's validator
                  raises FT_INVALID_TOO_SHORT at every validation level, a longjmp out of
                  tt_face_build_cmaps, the function a standalone WASI build was reported to
                  crash in.
"""

import hashlib
import pathlib
import struct
import sys
import zlib

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from make_hostile import page_objects, stream, write_pdf  # noqa: E402

DEJAVU = pathlib.Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf")
# DejaVu Sans 2.37, as Debian's fonts-dejavu-core ships it.
DEJAVU_SHA256 = "b4c632e3cdf9acc7f28758fb5a323c8524d7fc6660d46904d9b6cbe2809c419c"

# A 16x16 baseline JPEG whose scan header names component 2 of a one-component frame.
JPEG_HEADER = bytes.fromhex(
    "ffd8ffe000104a46494600010100000100010000"
    "ffdb004300" + "08" * 64 +
    "ffc0000b080010001001011100"
    "ffc4001f0000010501010101010100000000000000000102030405060708090a0b"
    "ffda0008010200003f00"
)


def broken_jpeg(path: pathlib.Path) -> None:
    data = JPEG_HEADER + bytes(range(256)) * 8 + b"\xff\xd9"
    image = stream(
        b"/Type /XObject /Subtype /Image /Width 16 /Height 16 /ColorSpace /DeviceGray "
        b"/BitsPerComponent 8 /Filter /DCTDecode",
        data,
    )
    write_pdf(
        path,
        page_objects(b"<< /XObject << /Im0 5 0 R >> >>", b"q 200 0 0 200 100 400 cm /Im0 Do Q", [image]),
    )


def corrupt_cmap(font: bytes) -> bytes:
    font = bytearray(font)
    (tables,) = struct.unpack_from(">H", font, 4)
    for i in range(tables):
        tag, _, offset, _ = struct.unpack_from(">4sIII", font, 12 + 16 * i)
        if tag != b"cmap":
            continue
        (subtables,) = struct.unpack_from(">H", font, offset + 2)
        for j in range(subtables):
            _, _, sub = struct.unpack_from(">HHI", font, offset + 4 + 8 * j)
            if struct.unpack_from(">H", font, offset + sub)[0] == 4:
                struct.pack_into(">H", font, offset + sub + 6, 0xFFFE)
                return bytes(font)
    raise SystemExit("no format 4 cmap in " + str(DEJAVU))


def broken_cmap(path: pathlib.Path) -> None:
    original = DEJAVU.read_bytes()
    if hashlib.sha256(original).hexdigest() != DEJAVU_SHA256:
        raise SystemExit(f"{DEJAVU} is not the DejaVu Sans this fixture was made from")
    font = corrupt_cmap(original)
    objects = page_objects(
        b"<< /Font << /F1 5 0 R >> >>",
        b"BT /F1 32 Tf 72 600 Td (Text in a font with a broken cmap) Tj ET",
        [
            b"<< /Type /Font /Subtype /TrueType /BaseFont /DejaVuSans /Encoding /WinAnsiEncoding "
            b"/FontDescriptor 6 0 R >>",
            b"<< /Type /FontDescriptor /FontName /DejaVuSans /Flags 32 "
            b"/FontBBox [-1021 -463 1793 1232] /ItalicAngle 0 /Ascent 928 /Descent -236 "
            b"/CapHeight 729 /StemV 80 /FontFile2 7 0 R >>",
            stream(b"/Length1 %d /Filter /FlateDecode" % len(font), zlib.compress(font, 9)),
        ],
    )
    write_pdf(path, objects)


def main() -> None:
    out = pathlib.Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    broken_jpeg(out / "broken-jpeg.pdf")
    broken_cmap(out / "broken-cmap.pdf")


if __name__ == "__main__":
    main()
