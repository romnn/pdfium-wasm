"""Writes forms.pdf: three pages whose look depends on more than what hangs off the page.

Page 1 has a text field with the value "1250" and one that is written into /Annots itself, a check
box whose type is its parent's, and a text field without an appearance, whose value "Ada" and font
are its parent's.
The parent of the check box is also the parent of the field on page 3, and its own parent.
Page 2 has a red square on a layer that is off, and a black one on no layer.
Page 3 has a text field with the value "elsewhere".
"""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from make_hostile import stream, write_pdf  # noqa: E402


def text(value: bytes) -> bytes:
    return stream(
        b"/Type /XObject /Subtype /Form /BBox [0 0 100 20] /Resources << /Font << /F1 6 0 R >> >>",
        b"BT /F1 12 Tf 4 5 Td (" + value + b") Tj ET",
    )


def main() -> None:
    out = pathlib.Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    page = b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] "
    widget = b"<< /Type /Annot /Subtype /Widget /F 4 "
    write_pdf(
        out / "forms.pdf",
        [
            b"<< /Type /Catalog /Pages 2 0 R "
            b"/AcroForm << /Fields [7 0 R 8 0 R 16 0 R] /DA (/F1 12 Tf 0 g) /NeedAppearances true "
            b"/DR << /Font << /F1 6 0 R >> >> >> "
            b"/OCProperties << /OCGs [13 0 R] /D << /OFF [13 0 R] >> >> >>",
            b"<< /Type /Pages /Kids [3 0 R 4 0 R 5 0 R] /Count 3 >>",
            page + b"/Annots [7 0 R 9 0 R 17 0 R " + widget + b"/FT /Tx /T (note) /V (1250) "
            b"/P 3 0 R /Rect [20 60 120 80] /AP << /N 11 0 R >> >>] >>",
            page + b"/Contents 14 0 R /Resources << /Properties << /L 13 0 R >> >> >>",
            page + b"/Annots [10 0 R] >>",
            b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
            widget + b"/FT /Tx /T (total) /V (1250) /P 3 0 R /Rect [20 150 120 170] "
            b"/AP << /N 11 0 R >> >>",
            b"<< /T (group) /Kids [9 0 R 10 0 R] /FT /Btn /Parent 8 0 R >>",
            widget + b"/Parent 8 0 R /T (box) /P 3 0 R /Rect [20 100 40 120] /AS /Yes "
            b"/AP << /N << /Yes 15 0 R >> >> >>",
            widget + b"/Parent 8 0 R /T (other) /FT /Tx /V (elsewhere) /P 5 0 R "
            b"/Rect [20 150 120 170] /AP << /N 12 0 R >> >>",
            text(b"1250"),
            text(b"elsewhere"),
            b"<< /Type /OCG /Name (Draft) >>",
            stream(
                b"",
                b"/OC /L BDC 1 0 0 rg 20 20 60 60 re f EMC 0 g 120 120 60 60 re f",
            ),
            stream(b"/Type /XObject /Subtype /Form /BBox [0 0 20 20]", b"0 g 4 4 12 12 re f"),
            b"<< /T (person) /FT /Tx /V (Ada) /DA (/F1 16 Tf 0 g) /Q 1 /Kids [17 0 R] >>",
            widget + b"/Parent 16 0 R /P 3 0 R /Rect [20 20 180 45] >>",
        ],
    )


if __name__ == "__main__":
    main()
