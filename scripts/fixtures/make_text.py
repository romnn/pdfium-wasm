"""Writes text.pdf: three US Letter pages of Helvetica text, a standard font pdfium has built in.

Page n starts with "pdfium-wasm fixture, page n of 3" and has a paragraph below it.
"""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from make_hostile import stream, write_pdf  # noqa: E402

PAGES = 3
PARAGRAPH = [
    "The quick brown fox jumps over the lazy dog.",
    "Pack my box with five dozen liquor jugs.",
    "Sphinx of black quartz, judge my vow.",
]


def main() -> None:
    out = pathlib.Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    # Objects: catalog 1, pages 2, font 3, then a page and its content per page.
    kids = " ".join(f"{4 + 2 * i} 0 R" for i in range(PAGES)).encode()
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [%s] /Count %d >>" % (kids, PAGES),
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    ]
    for page in range(1, PAGES + 1):
        lines = [f"BT /F1 24 Tf 72 700 Td (pdfium-wasm fixture, page {page} of {PAGES}) Tj ET"]
        lines += [f"BT /F1 14 Tf 72 {650 - 24 * i} Td ({text}) Tj ET" for i, text in enumerate(PARAGRAPH)]
        content_object = 5 + 2 * (page - 1)
        objects.append(
            b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
            b"/Resources << /Font << /F1 3 0 R >> >> /Contents %d 0 R >>" % content_object
        )
        objects.append(stream(b"", "\n".join(lines).encode()))
    write_pdf(out / "text.pdf", objects)


if __name__ == "__main__":
    main()
