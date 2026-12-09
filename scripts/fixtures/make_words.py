"""Writes words.pdf: one line of 14 pt Helvetica with footnote markers in 8 pt, raised 6 pt with
text rise right after the word they mark, as payslips and reports set them: "Income Total³ and Tax⁴".
"""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from make_hostile import stream, write_pdf  # noqa: E402

CONTENT = (
    b"BT /F1 14 Tf 72 700 Td (Income Total) Tj "
    b"/F1 8 Tf 6 Ts (3) Tj "
    b"/F1 14 Tf 0 Ts ( and Tax) Tj "
    b"/F1 8 Tf 6 Ts (4) Tj ET"
)


def main() -> None:
    out = pathlib.Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [4 0 R] /Count 1 >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
        b"/Resources << /Font << /F1 3 0 R >> >> /Contents 5 0 R >>",
        stream(b"", CONTENT),
    ]
    write_pdf(out / "words.pdf", objects)


if __name__ == "__main__":
    main()
