"""Writes text-layer.pdf: four pages of text whose characters pdfium reports in unusual ways.

Page 1 sets one sentence on two lines, the first of which ends in "exam-".
Page 2 has a font that maps "x" to U+1D465 and "K" to U+20BB7, both above U+FFFF.
Page 3 has a font that maps "h" to half of a surrogate pair, between two lines of plain text.
Page 4 has a no-break space, and a space that starts a line, in 9-point text, where pdfium gives
them no size, Hebrew letters around an emoji, which pdfium lists back to front, and a glyph with the
character code 2 and no Unicode value.
"""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from make_hostile import stream, write_pdf  # noqa: E402

PAGES = [
    b"BT /F1 12 Tf 72 700 Td (A line that ends in an exam-) Tj ET "
    b"BT /F1 12 Tf 72 684 Td (ple word and goes on) Tj ET",
    b"BT /F2 12 Tf 72 700 Td (let x=2 and axb) Tj ET BT /F2 12 Tf 72 660 Td (abKcd) Tj ET",
    b"BT /F1 12 Tf 72 700 Td (First line) Tj ET BT /F2 12 Tf 72 680 Td (a h b) Tj ET "
    b"BT /F1 12 Tf 72 660 Td (Last line) Tj ET",
    b"BT /F2 9 Tf 72 730 Td (Table\\2401) Tj ET BT /F1 9 Tf 72 718 Td ( 2) Tj ET "
    b"BT /F2 12 Tf 72 700 Td (PQEPQ) Tj ET "
    b"BT /F1 12 Tf 72 660 Td (3 ) Tj /F3 12 Tf (\\002) Tj /F1 12 Tf ( 4) Tj ET",
]
# UTF-16 code units, in hexadecimal.
CHARACTERS = {"x": "D835DC65", "K": "D842DFB7", "h": "D835", "P": "05D0", "Q": "05D1", "E": "D83DDE00", "\xa0": "00A0"}


def main() -> None:
    out = pathlib.Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    mappings = "\n".join(f"<{ord(code):02X}> <{units}>" for code, units in CHARACTERS.items())
    to_unicode = (
        "/CIDInit /ProcSet findresource begin 12 dict begin begincmap\n"
        "1 begincodespacerange <00> <FF> endcodespacerange\n"
        f"{len(CHARACTERS)} beginbfchar\n{mappings}\nendbfchar\n"
        "endcmap end end"
    )
    # Objects: catalog 1, pages 2, fonts 3 and 4, the second font's map 5, the third font 6 and its
    # glyph 7, then a page and its content per page.
    kids = " ".join(f"{8 + 2 * i} 0 R" for i in range(len(PAGES))).encode()
    font = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding"
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [%s] /Count %d >>" % (kids, len(PAGES)),
        font + b" >>",
        font + b" /ToUnicode 5 0 R >>",
        stream(b"", to_unicode.encode()),
        b"<< /Type /Font /Subtype /Type3 /FontBBox [0 0 600 600] /FontMatrix [0.001 0 0 0.001 0 0] "
        b"/CharProcs << /a2 7 0 R >> /Encoding << /Differences [2 /a2] >> "
        b"/FirstChar 2 /LastChar 2 /Widths [600] >>",
        stream(b"", b"600 0 0 0 600 600 d1 100 100 400 400 re f"),
    ]
    for content in PAGES:
        objects.append(
            b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
            b"/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 6 0 R >> >> /Contents %d 0 R >>"
            % (len(objects) + 2)
        )
        objects.append(stream(b"", content))
    write_pdf(out / "text-layer.pdf", objects)


if __name__ == "__main__":
    main()
