//! A page's characters grouped into words, each with the box around its glyphs.

use super::document::{LINE_END_HYPHEN_MARK, PageChar};
use super::geometry::PageRect;

/// One word of a page's text: characters between whitespace, with a raised or lowered marker,
/// such as a footnote number, split off the word it follows.
#[derive(Debug, Clone, PartialEq)]
pub struct PageWord {
    /// The word's characters.
    pub text: String,
    /// The union of its glyphs' tight boxes, in page coordinates.
    pub bounds: PageRect,
}

/// The box the shim returns for a character pdfium has no box for.
const NO_BOX: PageRect = PageRect {
    left: 0.0,
    bottom: 0.0,
    right: 0.0,
    top: 0.0,
};

/// Groups `chars`, in pdfium's text order, into words.
/// They hold [`LINE_END_HYPHEN_MARK`] where a line ends in a hyphen, and NUL for a glyph pdfium
/// knows no character for, which adds nothing to its word.
pub(super) fn group(chars: &[PageChar]) -> Vec<PageWord> {
    let mut words = Vec::new();
    let mut word = Word::default();
    for &PageChar { unicode, bounds } in chars {
        let Some(unicode) = unicode.filter(|c| !c.is_whitespace()) else {
            word.finish(&mut words);
            continue;
        };
        if unicode == '\0' {
            continue;
        }
        let bounds = (bounds != NO_BOX).then_some(bounds);
        if unicode == LINE_END_HYPHEN_MARK {
            word.push('-', bounds);
            word.finish(&mut words);
            continue;
        }
        if let (Some(previous), Some(next)) = (word.last_glyph, bounds)
            && unicode.is_alphanumeric()
            && is_marker_boundary(previous, next)
        {
            word.finish(&mut words);
        }
        word.push(unicode, bounds);
    }
    word.finish(&mut words);
    words
}

/// The word being read.
#[derive(Default)]
struct Word {
    text: String,
    bounds: Option<PageRect>,
    /// The box of its last alphanumeric glyph, which a marker after it is measured against.
    last_glyph: Option<PageRect>,
}

impl Word {
    fn push(&mut self, unicode: char, bounds: Option<PageRect>) {
        self.text.push(unicode);
        if let Some(glyph) = bounds {
            self.bounds = Some(self.bounds.map_or(glyph, |word| word.union(glyph)));
            if unicode.is_alphanumeric() {
                self.last_glyph = Some(glyph);
            }
        }
    }

    /// Ends the word, keeping it only if one of its characters has a box.
    fn finish(&mut self, words: &mut Vec<PageWord>) {
        let text = std::mem::take(&mut self.text);
        if let Some(bounds) = self.bounds.take() {
            words.push(PageWord { text, bounds });
        }
        self.last_glyph = None;
    }
}

/// Whether the alphanumeric glyph at `next` is a marker that sits raised or lowered beside the
/// alphanumeric glyph at `previous`, or the glyph after such a marker: noticeably smaller, off
/// its baseline and centre, still overlapping it vertically, and close to it horizontally.
/// The thresholds are pdfium-embed's, tuned on real documents.
fn is_marker_boundary(previous: PageRect, next: PageRect) -> bool {
    const MAX_SIZE_RATIO: f32 = 0.85;
    const MIN_BASELINE_OFFSET: f32 = 0.28;
    const MIN_CENTER_OFFSET: f32 = 0.22;
    const MIN_VERTICAL_OVERLAP: f32 = 0.10;
    const GAP: std::ops::RangeInclusive<f32> = -0.35..=1.0;

    let (previous_height, next_height) = (previous.height(), next.height());
    let taller = previous_height.max(next_height);
    let shorter = previous_height.min(next_height);
    if taller <= f32::EPSILON || shorter / taller > MAX_SIZE_RATIO {
        return false;
    }
    let baseline_offset = (previous.bottom - next.bottom).abs() / taller;
    let center_offset =
        (f32::midpoint(previous.bottom, previous.top) - f32::midpoint(next.bottom, next.top)).abs()
            / taller;
    let overlap = (previous.top.min(next.top) - previous.bottom.max(next.bottom)).max(0.0)
        / shorter.max(f32::EPSILON);
    let gap = (next.left - previous.right) / taller;
    baseline_offset >= MIN_BASELINE_OFFSET
        && center_offset >= MIN_CENTER_OFFSET
        && overlap >= MIN_VERTICAL_OVERLAP
        && GAP.contains(&gap)
}

#[cfg(test)]
mod tests {
    use super::{LINE_END_HYPHEN_MARK, NO_BOX, PageWord, group};
    use crate::{PageChar, PageRect};

    /// A glyph of `size` points on the baseline `y`, from `x` to `x + width`.
    fn glyph(unicode: char, x: f32, width: f32, y: f32, size: f32) -> PageChar {
        PageChar {
            unicode: Some(unicode),
            bounds: PageRect {
                left: x,
                bottom: y,
                right: x + width,
                top: y + size,
            },
        }
    }

    /// Glyphs 10 points tall and 6 wide, set side by side on the baseline 100 from `x`.
    fn line(text: &str, x: f32) -> Vec<PageChar> {
        text.chars()
            .zip(0u16..)
            .map(|(c, i)| glyph(c, x + 6.0 * f32::from(i), 6.0, 100.0, 10.0))
            .collect()
    }

    fn texts(words: &[PageWord]) -> Vec<&str> {
        words.iter().map(|word| word.text.as_str()).collect()
    }

    #[test]
    fn splits_at_whitespace_and_invalid_code_points() {
        let mut chars = line("ab cd", 0.0);
        chars.push(PageChar {
            unicode: None,
            bounds: NO_BOX,
        });
        chars.extend(line("ef", 40.0));
        let words = group(&chars);
        assert_eq!(texts(&words), ["ab", "cd", "ef"]);
        assert_eq!(
            words.first().map(|word| word.bounds),
            Some(PageRect {
                left: 0.0,
                bottom: 100.0,
                right: 12.0,
                top: 110.0
            })
        );
    }

    /// A character without a box keeps its text, but does not stretch the box to the origin, and
    /// a word of such characters alone is left out.
    #[test]
    fn leaves_boxless_characters_out_of_the_box() {
        let mut chars = line("ab", 50.0);
        chars.push(PageChar {
            unicode: Some('c'),
            bounds: NO_BOX,
        });
        chars.push(glyph(' ', 0.0, 0.0, 0.0, 0.0));
        chars.push(PageChar {
            unicode: Some('d'),
            bounds: NO_BOX,
        });
        let words = group(&chars);
        assert_eq!(texts(&words), ["abc"]);
        assert_eq!(words.first().map(|word| word.bounds.left), Some(50.0));
    }

    /// A hyphen at a line end closes its word, and a glyph without a character does not.
    #[test]
    fn ends_a_word_at_a_line_end_hyphen() {
        let mut chars = line("ab", 50.0);
        chars.push(glyph('\0', 62.0, 6.0, 100.0, 10.0));
        chars.push(glyph(LINE_END_HYPHEN_MARK, 68.0, 3.0, 103.0, 1.0));
        chars.extend(line("cd", 0.0));
        let words = group(&chars);
        assert_eq!(texts(&words), ["ab-", "cd"]);
        assert_eq!(words.first().map(|word| word.bounds.left), Some(50.0));
    }

    /// A footnote marker set smaller and raised right after its word, without a space, is a word
    /// of its own; a glyph of the same size on the same baseline is not.
    #[test]
    fn splits_off_a_raised_marker() {
        let mut chars = line("Total", 0.0);
        chars.push(glyph('3', 36.5, 4.0, 105.0, 6.0));
        assert_eq!(texts(&group(&chars)), ["Total", "3"]);

        let mut chars = line("Total", 0.0);
        chars.push(glyph('3', 36.0, 6.0, 100.0, 10.0));
        assert_eq!(texts(&group(&chars)), ["Total3"]);

        // Punctuation is never a marker.
        let mut chars = line("Total", 0.0);
        chars.push(glyph('*', 36.5, 4.0, 105.0, 6.0));
        assert_eq!(texts(&group(&chars)), ["Total*"]);
    }

    /// Each of the marker's conditions alone keeps a smaller glyph in its word: a size close to
    /// its predecessor's, a baseline or centre near its predecessor's, no vertical overlap with
    /// it, or a gap too wide.
    #[test]
    fn keeps_a_glyph_that_misses_any_marker_condition() {
        let after_total = |marker: PageChar| {
            let mut chars = line("Total", 0.0);
            chars.push(marker);
            group(&chars)
        };
        for (why, marker) in [
            ("size ratio 0.9", glyph('3', 30.5, 5.0, 105.0, 9.0)),
            ("baseline offset 0.05", glyph('3', 30.5, 4.0, 99.5, 6.0)),
            ("centre offset 0.1", glyph('3', 30.5, 4.0, 103.0, 6.0)),
            ("no overlap", glyph('3', 30.5, 4.0, 112.0, 6.0)),
            ("gap 1.5", glyph('3', 45.0, 4.0, 105.0, 6.0)),
            ("gap -0.5", glyph('3', 25.0, 4.0, 105.0, 6.0)),
        ] {
            assert_eq!(texts(&after_total(marker)), ["Total3"], "{why}");
        }
        // Lowered rather than raised splits as well.
        assert_eq!(
            texts(&after_total(glyph('3', 30.5, 4.0, 97.0, 6.0))),
            ["Total", "3"]
        );
    }

    /// The marker is measured against the last letter or digit of its own word: a period in
    /// between, much smaller than a marker, does not stand in for it, and a word after whitespace
    /// starts with nothing to measure against.
    #[test]
    fn measures_a_marker_against_its_own_words_last_letter() {
        let mut chars = line("Total", 0.0);
        chars.push(glyph('.', 30.0, 2.0, 100.0, 1.5));
        chars.push(glyph('3', 32.5, 4.0, 105.0, 6.0));
        assert_eq!(texts(&group(&chars)), ["Total.", "3"]);

        // Measured against the "l" before the space, the raised "3" would split off the "(".
        let mut chars = line("Total ", 0.0);
        chars.push(glyph('(', 36.0, 3.0, 100.0, 10.0));
        chars.push(glyph('3', 39.5, 4.0, 105.0, 6.0));
        assert_eq!(texts(&group(&chars)), ["Total", "(3"]);
    }
}
