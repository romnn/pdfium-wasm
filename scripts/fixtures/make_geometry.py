"""Writes geometry.pdf: one page turned a quarter clockwise, with a crop box it inherits.

The page tree's crop box, [-10 60 500 800], reaches past the media box, [0 0 612 792], so the
visible box is their intersection, [0 60 500 792]. The page shows "Geometry" in 20 pt Helvetica
with its baseline's start at (100, 600).
"""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from make_hostile import stream, write_pdf  # noqa: E402


def main() -> None:
    out = pathlib.Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [4 0 R] /Count 1 /MediaBox [0 0 612 792] "
        b"/CropBox [-10 60 500 800] >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
        b"<< /Type /Page /Parent 2 0 R /Rotate 90 "
        b"/Resources << /Font << /F1 3 0 R >> >> /Contents 5 0 R >>",
        stream(b"", b"BT /F1 20 Tf 100 600 Td (Geometry) Tj ET"),
    ]
    write_pdf(out / "geometry.pdf", objects)


if __name__ == "__main__":
    main()
