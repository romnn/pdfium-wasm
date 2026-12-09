"""Writes geometry.pdf: four pages turned 90, 0, 180 and 270 degrees clockwise, with a crop box
they inherit.

The page tree's crop box, [-10 60 500 800], reaches past the media box, [0 0 612 792], so the
visible box is their intersection, [0 60 500 792]. Each page shows "Geometry" in 20 pt Helvetica
with its baseline's start at (100, 600).
"""

import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from make_hostile import stream, write_pdf  # noqa: E402

ROTATIONS = [90, 0, 180, 270]


def main() -> None:
    out = pathlib.Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    # Objects: catalog 1, pages 2, font 3, content 4, then a page per rotation.
    kids = " ".join(f"{5 + i} 0 R" for i in range(len(ROTATIONS))).encode()
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [%s] /Count %d /MediaBox [0 0 612 792] "
        b"/CropBox [-10 60 500 800] >>" % (kids, len(ROTATIONS)),
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
        stream(b"", b"BT /F1 20 Tf 100 600 Td (Geometry) Tj ET"),
    ]
    for rotation in ROTATIONS:
        objects.append(
            b"<< /Type /Page /Parent 2 0 R /Rotate %d "
            b"/Resources << /Font << /F1 3 0 R >> >> /Contents 4 0 R >>" % rotation
        )
    write_pdf(out / "geometry.pdf", objects)


if __name__ == "__main__":
    main()
