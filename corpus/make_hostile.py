"""Writes the hostile PDFs the safety tests use into corpus/hostile/.

hang.pdf      A one-page document whose page is a function-based shading (type 1) with a
              PostScript calculator function of about a million operators. pdfium evaluates
              the function once per device pixel, so a render takes hours, and every
              operator is valid: nothing in the file is malformed.
membomb.pdf   A one-page document whose content stream is 16 million line segments: 288 MB
              once inflated, from a 700 KB Flate stream. pdfium inflates a content stream
              whole before it parses it, then keeps an object per path. (An image bomb does
              not work: pdfium decodes Flate images a scanline at a time.)
"""

import pathlib
import sys
import zlib


def write_pdf(path: pathlib.Path, objects: list[bytes]) -> None:
    out = bytearray(b"%PDF-1.7\n%\xe2\xe3\xcf\xd3\n")
    offsets = []
    for number, body in enumerate(objects, start=1):
        offsets.append(len(out))
        out += b"%d 0 obj\n" % number + body + b"\nendobj\n"
    xref = len(out)
    out += b"xref\n0 %d\n0000000000 65535 f \n" % (len(objects) + 1)
    for offset in offsets:
        out += b"%010d 00000 n \n" % offset
    out += b"trailer\n<< /Size %d /Root 1 0 R >>\nstartxref\n%d\n%%%%EOF\n" % (
        len(objects) + 1,
        xref,
    )
    path.write_bytes(bytes(out))


def stream(dictionary: bytes, data: bytes) -> bytes:
    return b"<< %s /Length %d >>\nstream\n" % (dictionary, len(data)) + data + b"\nendstream"


def page_objects(resources: bytes, content: bytes, extra: list[bytes]) -> list[bytes]:
    return [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources %s /Contents 4 0 R >>"
        % resources,
        stream(b"", content),
        *extra,
    ]


def hang(path: pathlib.Path) -> None:
    # x y -> r g b; the body keeps two numbers on the stack and does real arithmetic.
    body = b"exch dup mul sqrt exch " * 200_000
    program = b"{ " + body + b"pop dup dup }"
    function = stream(
        b"/FunctionType 4 /Domain [0 1 0 1] /Range [0 1 0 1 0 1] /Filter /FlateDecode",
        zlib.compress(program, 9),
    )
    shading = b"<< /ShadingType 1 /ColorSpace /DeviceRGB /Domain [0 1 0 1] " \
        b"/Matrix [612 0 0 792 0 0] /Function 6 0 R >>"
    write_pdf(
        path,
        page_objects(b"<< /Shading << /Sh0 5 0 R >> >>", b"/Sh0 sh", [shading, function]),
    )


def membomb(path: pathlib.Path) -> None:
    segment = b"0 0 m 612 792 l S\n"
    compressor = zlib.compressobj(9)
    data = b"".join(compressor.compress(segment * 100_000) for _ in range(160)) + compressor.flush()
    objects = page_objects(b"<< >>", b"", [])
    objects[3] = stream(b"/Filter /FlateDecode", data)
    write_pdf(path, objects)


def main() -> None:
    out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "corpus/hostile")
    out.mkdir(parents=True, exist_ok=True)
    hang(out / "hang.pdf")
    membomb(out / "membomb.pdf")


if __name__ == "__main__":
    main()
