"""Writes corpus/generated/fonts-nonembedded.pdf: three lines in fonts the file does not embed.

Line 1, Helvetica: a standard font, which pdfium always draws from the fonts compiled into it.
Line 2, DejaVuSans: native pdfium on Linux looks the name up among the system's fonts and
        uses DejaVu Sans when it is installed; without system fonts it substitutes its own.
Line 3, MS-Mincho with Japanese text (UniJIS-UCS2-H): native pdfium takes any installed CJK
        font; pdfium has no CJK font compiled in.
"""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from make_hostile import stream, write_pdf  # noqa: E402


def main() -> None:
    out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "corpus/generated")
    out.mkdir(parents=True, exist_ok=True)
    japanese = "日本語のテキスト、埋め込みなし".encode("utf-16-be").hex().upper().encode()
    content = (
        b"BT /F1 24 Tf 72 700 Td (Helvetica, built in) Tj ET\n"
        b"BT /F2 24 Tf 72 650 Td (DejaVu Sans, not embedded) Tj ET\n"
        b"BT /F3 24 Tf 72 600 Td <" + japanese + b"> Tj ET\n"
    )
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
        b"/Resources << /Font << /F1 5 0 R /F2 6 0 R /F3 7 0 R >> >> /Contents 4 0 R >>",
        stream(b"", content),
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
        b"<< /Type /Font /Subtype /TrueType /BaseFont /DejaVuSans /Encoding /WinAnsiEncoding "
        b"/FirstChar 32 /LastChar 126 /FontDescriptor 9 0 R >>",
        b"<< /Type /Font /Subtype /Type0 /BaseFont /MS-Mincho /Encoding /UniJIS-UCS2-H "
        b"/DescendantFonts [8 0 R] >>",
        b"<< /Type /Font /Subtype /CIDFontType0 /BaseFont /MS-Mincho "
        b"/CIDSystemInfo << /Registry (Adobe) /Ordering (Japan1) /Supplement 6 >> "
        b"/FontDescriptor 10 0 R /DW 1000 >>",
        b"<< /Type /FontDescriptor /FontName /DejaVuSans /Flags 32 /FontBBox [-1021 -463 1793 1232] "
        b"/ItalicAngle 0 /Ascent 928 /Descent -236 /CapHeight 729 /StemV 80 >>",
        b"<< /Type /FontDescriptor /FontName /MS-Mincho /Flags 6 /FontBBox [0 -141 1000 859] "
        b"/ItalicAngle 0 /Ascent 859 /Descent -141 /CapHeight 700 /StemV 80 >>",
    ]
    write_pdf(out / "fonts-nonembedded.pdf", objects)


if __name__ == "__main__":
    main()
