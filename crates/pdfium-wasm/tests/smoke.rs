//! Every operation on well-formed and damaged documents, and the sandbox's configuration.

mod common;

use color_eyre::eyre::{self, WrapErr as _};
use common::{TEXT_PAGES, fixture, read_text_fixture};
use indoc::formatdoc;
#[cfg(feature = "cache")]
use pdfium_wasm::CacheStatus;
use pdfium_wasm::wasmtime::OptLevel;
use pdfium_wasm::{
    DisplayRect, Error, Limits, MODULE, PageChar, PageGeometry, PageRect, PageSize, PageWord,
    RenderedPage, Sandbox,
};

#[test]
fn the_module_is_webassembly() {
    assert_eq!(MODULE.get(..4), Some(&b"\0asm"[..]));
}

/// Page count, size, text and a render of a plain three-page document.
#[test]
fn reads_and_renders_a_document() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    assert_eq!(document.page_count()?, TEXT_PAGES);
    assert!(!document.is_encrypted()?);
    assert!(document.page_text(1, 100_000)?.contains("page 2 of 3"));
    assert_eq!(
        document.page_size(0)?,
        PageSize {
            width_pts: 612.0,
            height_pts: 792.0
        }
    );
    // US Letter at 144 DPI; the title is black Helvetica on white, so a correct render has
    // thousands of dark pixels.
    let rendered = document.render_page(0, 144, 2048)?;
    assert_eq!((rendered.width, rendered.height), (1224, 1584));
    let (pixels, _) = rendered.rgba.as_chunks::<4>();
    let ink = pixels.iter().filter(|[red, ..]| *red < 128).count();
    assert!(ink > 1_000, "only {ink} dark pixels");
    // Asking past the last page fails only that call.
    assert!(matches!(
        document.page_text(TEXT_PAGES, 100),
        Err(Error::Page { page: 3 })
    ));
    assert_eq!(document.page_count()?, TEXT_PAGES);
    Ok(())
}

/// A document keeps the page it read last, and still answers each call for the page it names.
#[test]
fn every_call_reads_the_page_it_names() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    for page in [0, 1, 1, 0, 2] {
        let name = format!("page {} of 3", page + 1);
        assert!(document.page_text(page, 100_000)?.contains(&name));
        assert!(matches!(
            document.page_geometry(TEXT_PAGES),
            Err(Error::Page { page: TEXT_PAGES })
        ));
        let runs = document.page_text_segments(page, 100_000)?;
        assert!(runs.iter().any(|run| run.text.contains(&name)), "{runs:?}");
    }
    Ok(())
}

/// A page with more characters than allowed fails without being read; the limit does not
/// poison the document.
#[test]
fn bounds_page_text() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    assert!(matches!(
        document.page_text(0, 10),
        Err(Error::TextTooLong {
            page: 0,
            max_chars: 10
        })
    ));
    // Callers pass `usize::MAX` for no limit.
    assert!(document.page_text(0, usize::MAX)?.contains("page 1 of 3"));
    Ok(())
}

/// Each character comes with its box in page coordinates: text.pdf's title starts at (72, 700)
/// in 24 pt Helvetica, and geometry.pdf's text at (100, 600) in 20 pt, before its rotation.
#[test]
fn reads_character_boxes() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    for (name, title, (x, baseline), size) in [
        (
            "text.pdf",
            "pdfium-wasm fixture, page 1 of 3",
            (72.0, 700.0),
            24.0,
        ),
        ("geometry.pdf", "Geometry", (100.0, 600.0), 20.0),
    ] {
        let mut document = sandbox.open(&fixture(name)?, Limits::default())?;
        let chars = document.page_chars(0, 100_000)?;
        let text: String = chars.iter().filter_map(|c| c.unicode).collect();
        assert!(text.starts_with(title), "{name}: {text}");
        let first = chars.first().map(|c| c.bounds);
        assert!(
            first.is_some_and(
                |PageRect {
                     left, bottom, top, ..
                 }| {
                    (x..x + 2.0).contains(&left)
                        && (baseline - size..baseline).contains(&bottom)
                        && (baseline..baseline + size).contains(&top)
                }
            ),
            "{name}: {first:?}"
        );
        for c in chars
            .iter()
            .filter(|c| c.unicode.is_some_and(char::is_alphanumeric))
        {
            assert!(c.bounds.right > c.bounds.left, "{name}: {c:?}");
        }
    }
    Ok(())
}

/// A page with more characters than allowed fails without being read, as for its text.
#[test]
fn bounds_page_chars() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    assert!(matches!(
        document.page_chars(0, 10),
        Err(Error::TextTooLong {
            page: 0,
            max_chars: 10
        })
    ));
    assert!(matches!(
        document.page_chars(TEXT_PAGES, 10),
        Err(Error::Page { page: 3 })
    ));
    // Callers pass `usize::MAX` for no limit.
    let first = document.page_chars(0, usize::MAX)?.first().copied();
    assert_eq!(first.and_then(|c| c.unicode), Some('p'));
    Ok(())
}

/// geometry.pdf's first page inherits a crop box that reaches past its media box, and turns a
/// quarter clockwise.
#[test]
fn reads_page_geometry() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("geometry.pdf")?, Limits::default())?;
    assert_eq!(
        document.page_geometry(0)?,
        PageGeometry {
            visible_box: PageRect {
                left: 0.0,
                bottom: 60.0,
                right: 500.0,
                top: 792.0
            },
            rotation_degrees: 90,
        }
    );
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    assert_eq!(
        document.page_geometry(1)?,
        PageGeometry {
            visible_box: PageRect {
                left: 0.0,
                bottom: 0.0,
                right: 612.0,
                top: 792.0
            },
            rotation_degrees: 0,
        }
    );
    assert!(matches!(
        document.page_geometry(TEXT_PAGES),
        Err(Error::Page { page: 3 })
    ));
    Ok(())
}

/// Words are what whitespace separates, each boxed around its own glyphs, and a raised footnote
/// marker stored right after its word is a word of its own.
#[test]
fn groups_characters_into_words() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    let words = document.page_words(0, 100_000)?;
    let text = document.page_text(0, 100_000)?;
    assert_eq!(
        words
            .iter()
            .map(|word| word.text.as_str())
            .collect::<Vec<_>>(),
        text.split_whitespace().collect::<Vec<_>>()
    );
    for word in &words {
        assert!(
            word.bounds.right > word.bounds.left && word.bounds.top > word.bounds.bottom,
            "{word:?}"
        );
    }
    // The title, 24 pt from (72, 700), is the first word's line.
    let first = words
        .first()
        .map(|word| (word.text.as_str(), word.bounds.left));
    assert!(
        first.is_some_and(|(text, left)| text == "pdfium-wasm" && (72.0..74.0).contains(&left)),
        "{first:?}"
    );

    let mut document = sandbox.open(&fixture("words.pdf")?, Limits::default())?;
    let words = document.page_words(0, 1000)?;
    assert_eq!(
        words
            .iter()
            .map(|word| word.text.as_str())
            .collect::<Vec<_>>(),
        ["Income", "Total", "3", "and", "Tax", "4"]
    );
    Ok(())
}

/// A run is the rectangle around one text object's characters, with the text inside it: each
/// line of text.pdf is one `Tj`, and so one run whose box is its glyphs' boxes together.
#[test]
fn reads_text_runs() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    let segments = document.page_text_segments(0, 100_000)?;
    let chars = document.page_chars(0, 100_000)?;
    // The page's lines from its characters, split at pdfium's generated line breaks, each with
    // the box around its glyphs; pdfium leaves glyphs narrower or shorter than 0.01 points, such
    // as spaces, out of a run's box.
    let mut lines: Vec<(String, Option<PageRect>)> = Vec::new();
    let (mut text, mut bounds) = (String::new(), None::<PageRect>);
    for c in &chars {
        if matches!(c.unicode, Some('\r' | '\n')) {
            if !text.is_empty() {
                lines.push((std::mem::take(&mut text), bounds.take()));
            }
            continue;
        }
        text.extend(c.unicode);
        let glyph = c.bounds;
        if glyph.width() >= 0.01 && glyph.height() >= 0.01 {
            bounds = Some(bounds.map_or(glyph, |line| line.union(glyph)));
        }
    }
    lines.push((text, bounds));
    assert_eq!(
        segments
            .iter()
            .map(|segment| (segment.text.trim().to_owned(), Some(segment.bounds)))
            .collect::<Vec<_>>(),
        lines
            .into_iter()
            .map(|(text, bounds)| (text.trim().to_owned(), bounds))
            .collect::<Vec<_>>()
    );
    assert!(matches!(
        document.page_text_segments(0, 10),
        Err(Error::TextTooLong {
            page: 0,
            max_chars: 10
        })
    ));
    assert!(matches!(
        document.page_text_segments(TEXT_PAGES, 10),
        Err(Error::Page { page: 3 })
    ));

    // One line in one font, drawn by two `Tj`s, is two runs.
    let two = one_page_pdf(b"BT /F1 12 Tf 72 700 Td (Hello ) Tj (World) Tj ET");
    let mut document = sandbox.open(&two, Limits::default())?;
    let texts: Vec<String> = document
        .page_text_segments(0, 100)?
        .into_iter()
        .map(|segment| segment.text.trim().to_owned())
        .collect();
    assert_eq!(texts, ["Hello", "World"]);
    Ok(())
}

/// Six text objects drawn on top of each other are six runs, each with its own characters only.
/// Each object has its own letters, since pdfium drops text drawn twice in one place.
#[test]
fn overlapping_runs_keep_their_own_text() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let objects = [
        "abcdefghij",
        "klmnopqrst",
        "uvwxyzABCD",
        "EFGHIJKLMN",
        "OPQRSTUVWX",
        "YZ01234567",
    ];
    let content: Vec<u8> = objects
        .iter()
        .flat_map(|text| format!("BT /F1 12 Tf 72 700 Td ({text}) Tj ET\n").into_bytes())
        .collect();
    let mut document = sandbox.open(&one_page_pdf(&content), Limits::default())?;
    let texts: Vec<String> = document
        .page_text_segments(0, 100)?
        .into_iter()
        .map(|segment| segment.text.trim_end().to_owned())
        .collect();
    assert_eq!(texts, objects);
    Ok(())
}

/// What each call reads from one page of text-layer.pdf.
struct TextLayer {
    text: String,
    chars: Vec<PageChar>,
    words: Vec<PageWord>,
    segments: Vec<String>,
}

impl TextLayer {
    fn read(page: u32) -> eyre::Result<Self> {
        let sandbox = Sandbox::new()?;
        let mut document = sandbox.open(&fixture("text-layer.pdf")?, Limits::default())?;
        Ok(Self {
            text: document.page_text(page, 1000)?,
            chars: document.page_chars(page, 1000)?,
            words: document.page_words(page, 1000)?,
            segments: document
                .page_text_segments(page, 1000)?
                .into_iter()
                .map(|segment| segment.text)
                .collect(),
        })
    }

    fn characters(&self) -> String {
        self.chars.iter().filter_map(|c| c.unicode).collect()
    }

    fn words(&self) -> Vec<&str> {
        self.words.iter().map(|word| word.text.as_str()).collect()
    }
}

/// Every call reads a hyphen at a line end as the hyphen the page shows, and the halves of the
/// hyphenated word are two words, each with its box on its own line.
#[test]
fn a_hyphen_at_a_line_end_ends_its_word() -> eyre::Result<()> {
    let page = TextLayer::read(0)?;
    let text = "A line that ends in an exam-ple word and goes on";
    assert_eq!(page.text, text);
    assert_eq!(page.characters(), text);
    assert_eq!(
        page.segments,
        ["A line that ends in an exam-", "ple word and goes on"]
    );
    let halves: Vec<&PageWord> = page
        .words
        .iter()
        .filter(|word| ["exam-", "ple"].contains(&word.text.as_str()))
        .collect();
    assert_eq!(halves.len(), 2, "{:?}", page.words);
    for word in halves {
        assert!(word.bounds.height() < 12.0, "{word:?}");
    }
    Ok(())
}

/// A character above U+FFFF, which pdfium lists as two surrogates, is one character to every call.
#[test]
fn reads_characters_above_the_bmp() -> eyre::Result<()> {
    let page = TextLayer::read(1)?;
    let lines = ["let \u{1d465}=2 and a\u{1d465}b", "ab\u{20bb7}cd"];
    assert_eq!(page.text.lines().collect::<Vec<_>>(), lines);
    assert_eq!(page.characters().lines().collect::<Vec<_>>(), lines);
    assert_eq!(page.segments, lines);
    assert_eq!(
        page.words(),
        ["let", "\u{1d465}=2", "and", "a\u{1d465}b", "ab\u{20bb7}cd"]
    );
    assert!(page.chars.iter().all(|c| c.unicode.is_some()));
    Ok(())
}

/// Half of a surrogate pair is one replacement character, and the page keeps its other text.
#[test]
fn an_invalid_character_costs_no_other_text() -> eyre::Result<()> {
    let page = TextLayer::read(2)?;
    let lines = ["First line", "a \u{fffd} b", "Last line"];
    assert_eq!(page.text.lines().collect::<Vec<_>>(), lines);
    assert_eq!(page.segments, lines);
    Ok(())
}

/// An emoji between right-to-left letters is one character, a glyph whose character code is 2 is not
/// taken for a hyphen at a line end, and a run keeps its own spaces that pdfium gives no size, but
/// not those of the next line.
#[test]
fn reads_unusual_characters() -> eyre::Result<()> {
    let page = TextLayer::read(3)?;
    let emoji = "\u{1f600}";
    let product = "3 \u{fffd} 4";
    assert_eq!(page.text.matches(emoji).count(), 1, "{:?}", page.text);
    assert!(page.text.ends_with(product), "{:?}", page.text);
    assert_eq!(page.characters(), page.text);
    assert!(
        page.segments
            .starts_with(&["Table\u{a0}1".into(), "2".into()])
    );
    let lines: String = page.text.lines().map(str::trim_start).collect();
    assert_eq!(page.segments.concat(), lines);
    let words = page.words();
    assert!(words.iter().any(|word| word.contains(emoji)), "{words:?}");
    assert!(words.ends_with(&["3", "\u{fffd}", "4"]), "{words:?}");
    Ok(())
}

/// The box around a render's dark pixels, as fractions of its width and height.
/// A render is at most 16 384 pixels on a side, so its pixel coordinates fit `u16`.
fn ink_box(rendered: &RenderedPage) -> Option<DisplayRect> {
    let pixel = |n: usize| u16::try_from(n).ok().map(f32::from);
    let width = usize::try_from(rendered.width).ok()?;
    let height = usize::try_from(rendered.height).ok()?;
    let (pixels, _) = rendered.rgba.as_chunks::<4>();
    let mut ink = DisplayRect {
        left: f32::INFINITY,
        top: f32::INFINITY,
        right: f32::NEG_INFINITY,
        bottom: f32::NEG_INFINITY,
    };
    for (index, [red, ..]) in pixels.iter().enumerate() {
        if *red < 128 {
            let (x, y) = (pixel(index % width)?, pixel(index / width)?);
            ink = DisplayRect {
                left: ink.left.min(x),
                top: ink.top.min(y),
                right: ink.right.max(x + 1.0),
                bottom: ink.bottom.max(y + 1.0),
            };
        }
    }
    let (w, h) = (pixel(width)?, pixel(height)?);
    ink.left.is_finite().then_some(DisplayRect {
        left: ink.left / w,
        top: ink.top / h,
        right: ink.right / w,
        bottom: ink.bottom / h,
    })
}

/// On each of geometry.pdf's pages, turned by every quarter turn, the text's box mapped onto the
/// shown page lands where its render has the text's ink.
#[test]
fn maps_character_boxes_onto_renders() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("geometry.pdf")?, Limits::default())?;
    for (page, rotation) in [(0, 90), (1, 0), (2, 180), (3, 270)] {
        let geometry = document.page_geometry(page)?;
        assert_eq!(geometry.rotation_degrees, rotation);
        let text = document
            .page_chars(page, 1000)?
            .into_iter()
            .filter(|c| c.unicode.is_some_and(char::is_alphanumeric))
            .map(|c| c.bounds)
            .reduce(PageRect::union)
            .ok_or_else(|| eyre::eyre!("page {page} has no text"))?;
        let shown = geometry
            .normalized_rect(text)
            .ok_or_else(|| eyre::eyre!("page {page}: the text is not shown"))?;
        let ink = ink_box(&document.render_page(page, 144, 4096)?)
            .ok_or_else(|| eyre::eyre!("page {page} rendered no ink"))?;
        // Glyph boxes hug the ink to within a pixel or two at 144 DPI.
        let edges = [
            (shown.left, ink.left),
            (shown.top, ink.top),
            (shown.right, ink.right),
            (shown.bottom, ink.bottom),
        ];
        assert!(
            edges.iter().all(|(a, b)| (a - b).abs() < 0.002),
            "page {page}, turned {rotation}: shown {shown:?}, ink {ink:?}"
        );
    }
    Ok(())
}

/// The copy is a PDF of the asked pages, with their text; a range or size it cannot have fails
/// only that call.
#[test]
fn copies_a_page_range() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("text.pdf")?, Limits::default())?;
    let copy = document.copy_pages(1, 2, 1024 * 1024)?;
    let mut copied = sandbox.open(&copy, Limits::default())?;
    assert_eq!(copied.page_count()?, 2);
    assert!(copied.page_text(0, 100_000)?.contains("page 2 of 3"));
    assert!(copied.page_text(1, 100_000)?.contains("page 3 of 3"));

    for (start, count) in [(0, 0), (2, 2), (TEXT_PAGES, 1), (u32::MAX, 1)] {
        let result = document.copy_pages(start, count, 1024 * 1024);
        assert!(
            matches!(result, Err(Error::PageRange { start: s, count: c }) if (s, c) == (start, count)),
            "{start}+{count}: {result:?}"
        );
    }
    let result = document.copy_pages(0, 1, copy.len() / 4);
    assert!(
        matches!(result, Err(Error::CopyTooLarge { max_bytes }) if max_bytes == copy.len() / 4),
        "{result:?}"
    );
    // Neither failure poisons the document.
    document.copy_pages(0, TEXT_PAGES, 1024 * 1024)?;
    Ok(())
}

/// A copied page looks like the original: its form fields keep their values, also those they
/// inherit from a parent, and a layer that is off stays hidden.
/// A field of a page that is not copied stays out of the copy.
#[test]
fn a_copied_page_looks_the_same() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("forms.pdf")?, Limits::default())?;
    for page in 0..document.page_count()? {
        let original = document.render_page(page, 72, 200)?;
        assert!(ink_box(&original).is_some(), "page {page} is blank");
        let copy = document.copy_pages(page, 1, 1024 * 1024)?;
        let copied = sandbox
            .open(&copy, Limits::default())?
            .render_page(0, 72, 200)?;
        assert!(copied.rgba == original.rgba, "page {page} looks different");
        let holds_other_value = copy
            .windows(b"elsewhere".len())
            .any(|bytes| bytes == b"elsewhere");
        assert_eq!(holds_other_value, page == 2, "page {page}");
    }
    Ok(())
}

/// A PDF of one page whose content stream is `bytes` of noise, which pdfium cannot compress
/// much when it saves a copy.
fn noise_pdf(bytes: usize) -> Vec<u8> {
    let mut state: u64 = 0x9e37_79b9_7f4a_7c15;
    let content: Vec<u8> = (0..bytes)
        .map(|_| {
            state ^= state << 13;
            state ^= state >> 7;
            state ^= state << 17;
            b'!' + state.to_le_bytes()[0] % 90
        })
        .collect();
    one_page_pdf(&content)
}

/// A PDF of one US Letter page with `content` as its content stream, and Helvetica as `/F1`.
fn one_page_pdf(content: &[u8]) -> Vec<u8> {
    let mut pdf = b"%PDF-1.7\n".to_vec();
    let mut offsets = Vec::new();
    let objects: [&[u8]; 4] = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] \
          /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    ];
    for (number, body) in objects.iter().enumerate() {
        offsets.push(pdf.len());
        pdf.extend(format!("{} 0 obj\n", number + 1).bytes());
        pdf.extend_from_slice(body);
        pdf.extend(b"\nendobj\n");
    }
    offsets.push(pdf.len());
    pdf.extend(
        formatdoc! {"
            5 0 obj
            << /Length {} >>
            stream
        ", content.len()}
        .bytes(),
    );
    pdf.extend_from_slice(content);
    pdf.extend(b"\nendstream\nendobj\n");
    let xref = pdf.len();
    pdf.extend(b"xref\n0 6\n0000000000 65535 f \n");
    for offset in offsets {
        pdf.extend(format!("{offset:010} 00000 n \n").bytes());
    }
    pdf.extend(
        formatdoc! {"
            trailer
            << /Size 6 /Root 1 0 R >>
            startxref
            {xref}
            %%EOF
        "}
        .bytes(),
    );
    pdf
}

/// pdfium streams a copy to the host, so the instance needs the same memory whatever limit the
/// host holds the copy to.
#[test]
fn a_copy_needs_no_memory_for_its_limit() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let pdf = noise_pdf(8 * 1024 * 1024);
    let copy_with = |max_bytes: Option<usize>| -> eyre::Result<(usize, usize)> {
        let mut document = sandbox.open(&pdf, Limits::default())?;
        let copy = document.copy_pages(0, 1, max_bytes.unwrap_or(usize::MAX))?;
        Ok((copy.len(), document.memory_bytes()))
    };
    let (len, unbounded) = copy_with(None)?;
    assert!(len > 4 * 1024 * 1024, "the copy compressed to {len} bytes");
    let (_, exact) = copy_with(Some(len))?;
    assert_eq!(exact, unbounded);
    Ok(())
}

/// The pages of an encrypted document copy out decrypted, into a PDF without encryption.
#[test]
fn copies_pages_out_of_an_encrypted_document() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let mut document = sandbox.open(&fixture("encrypted.pdf")?, Limits::default())?;
    let mut copied = sandbox.open(&document.copy_pages(0, 1, 1024 * 1024)?, Limits::default())?;
    assert!(!copied.is_encrypted()?);
    assert!(copied.page_text(0, 100_000)?.contains("page 1 of 3"));
    Ok(())
}

#[test]
fn detects_encryption() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    // Encrypted with an empty user password, so it opens without one.
    let mut document = sandbox.open(&fixture("encrypted.pdf")?, Limits::default())?;
    assert!(document.is_encrypted()?);
    assert!(document.page_text(0, 100_000)?.contains("page 1 of 3"));
    Ok(())
}

#[test]
fn reports_a_document_that_needs_a_password() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let result = sandbox.open(&fixture("password.pdf")?, Limits::default());
    assert!(matches!(result, Err(Error::Password)), "{:?}", result.err());
    Ok(())
}

/// password.pdf opens with its user or its owner password, not with a wrong one, and a document
/// that is not encrypted ignores the password.
#[test]
fn opens_a_document_with_a_password() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let bytes = fixture("password.pdf")?;
    for password in ["user", "owner"] {
        let mut document = sandbox.open_with_password(&bytes, password, Limits::default())?;
        assert!(document.is_encrypted()?);
        assert!(
            document.page_text(0, 100_000)?.contains("page 1 of 3"),
            "{password}"
        );
    }
    for wrong in ["", "nope", "user\0"] {
        let result = sandbox.open_with_password(&bytes, wrong, Limits::default());
        assert!(matches!(result, Err(Error::Password)), "{wrong:?}");
    }
    let mut document =
        sandbox.open_with_password(&fixture("text.pdf")?, "anything", Limits::default())?;
    assert_eq!(document.page_count()?, TEXT_PAGES);
    // encrypted.pdf's user password is empty: that opens it, and a wrong one does not.
    let bytes = fixture("encrypted.pdf")?;
    sandbox.open_with_password(&bytes, "", Limits::default())?;
    let result = sandbox.open_with_password(&bytes, "wrong", Limits::default());
    assert!(matches!(result, Err(Error::Password)), "{:?}", result.err());
    Ok(())
}

#[test]
fn reports_bytes_that_are_not_a_pdf() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    let result = sandbox.open(b"not a pdf", Limits::default());
    assert!(
        matches!(result, Err(Error::Open { .. })),
        "{:?}",
        result.err()
    );
    Ok(())
}

/// libjpeg's fatal errors and FreeType's cmap validator leave through longjmp, which this
/// build compiles to wasm exceptions; both must come back to pdfium instead of trapping.
#[test]
fn recovers_from_longjmp_in_libjpeg_and_freetype() -> eyre::Result<()> {
    let sandbox = Sandbox::new()?;
    for name in ["broken-jpeg.pdf", "broken-cmap.pdf"] {
        let mut document = sandbox.open(&fixture(name)?, Limits::default())?;
        document.render_page(0, 144, 2048).wrap_err(name)?;
        document.page_text(0, 1000).wrap_err(name)?;
    }
    Ok(())
}

/// Dark pixels in the band of `fonts-nonembedded.pdf` where its Japanese line sits.
fn japanese_ink(sandbox: &Sandbox) -> eyre::Result<usize> {
    let mut document = sandbox.open(&fixture("fonts-nonembedded.pdf")?, Limits::default())?;
    let rendered = document.render_page(0, 144, 2048)?;
    let width = usize::try_from(rendered.width)?;
    // The line's baseline is 600 pt from the bottom: rows 330 to 390 at 144 DPI.
    let (pixels, _) = rendered.rgba.as_chunks::<4>();
    Ok(pixels
        .iter()
        .enumerate()
        .filter(|(index, [red, ..])| (330..390).contains(&(index / width)) && *red < 128)
        .count())
}

/// pdfium has no CJK font, so CJK text in a font the document does not embed renders only with
/// a fallback font passed in as bytes.
#[test]
fn draws_cjk_text_only_with_a_fallback_font() -> eyre::Result<()> {
    // Droid Sans Fallback, cut to the characters of the fixture's Japanese line.
    let font = fixture("droid-sans-fallback-subset.ttf")?;
    assert_eq!(japanese_ink(&Sandbox::new()?)?, 0);
    assert!(japanese_ink(&Sandbox::builder().fallback_font(font).build()?)? > 1_000);
    Ok(())
}

/// The wasmtime configuration and the cache are the caller's to change.
#[test]
fn builds_a_sandbox_without_a_cache() -> eyre::Result<()> {
    let builder = Sandbox::builder().configure(|config| {
        config.cranelift_opt_level(OptLevel::SpeedAndSize);
    });
    #[cfg(feature = "cache")]
    let builder = builder.cache(None);
    let sandbox = builder.build()?;
    #[cfg(feature = "cache")]
    assert_eq!(sandbox.cache_status(), &CacheStatus::Off);
    read_text_fixture(&sandbox)
}

/// A sandbox reports the cache directory it was given.
#[cfg(feature = "cache")]
#[test]
fn reports_its_cache_directory() -> eyre::Result<()> {
    let directory = std::env::temp_dir().join(format!("pdfium-wasm-cache-{}", std::process::id()));
    std::fs::create_dir_all(&directory)?;
    // wasmtime reports the canonical path, such as `/private/var` for macOS's `/var`.
    let directory = directory.canonicalize()?;
    let mut config = pdfium_wasm::wasmtime::CacheConfig::new();
    config.with_directory(&directory);
    let status = {
        let sandbox = Sandbox::builder()
            .cache(Some(
                pdfium_wasm::wasmtime::Cache::new(config).map_err(|err| eyre::eyre!("{err:#}"))?,
            ))
            .build()?;
        sandbox.cache_status().clone()
    };
    // Best effort: wasmtime's cache worker may still be writing to the directory.
    std::fs::remove_dir_all(&directory).ok();
    assert_eq!(status, CacheStatus::On { directory });
    Ok(())
}

/// Fuel would trap the first call, since the sandbox supplies none, so it fails at setup.
#[test]
fn refuses_fuel() {
    let result = Sandbox::builder()
        .configure(|config| {
            config.consume_fuel(true);
        })
        .build();
    assert!(matches!(result, Err(Error::Setup { .. })));
}
