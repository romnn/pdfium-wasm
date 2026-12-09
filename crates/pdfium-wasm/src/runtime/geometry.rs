//! Where a page's content sits: rectangles in page coordinates, and their place on the page as
//! a viewer shows it, cropped and turned.

/// A rectangle in page coordinates: points from the page's origin, with y growing upward.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct PageRect {
    /// The left edge.
    pub left: f32,
    /// The bottom edge.
    pub bottom: f32,
    /// The right edge.
    pub right: f32,
    /// The top edge.
    pub top: f32,
}

impl PageRect {
    /// The width in points, or 0 when `right` is left of `left`.
    #[must_use]
    pub fn width(self) -> f32 {
        (self.right - self.left).max(0.0)
    }

    /// The height in points, or 0 when `top` is below `bottom`.
    #[must_use]
    pub fn height(self) -> f32 {
        (self.top - self.bottom).max(0.0)
    }

    /// Whether this rectangle and `other` share an area; touching edges do not count.
    #[must_use]
    pub fn does_overlap(self, other: Self) -> bool {
        self.left < other.right
            && self.right > other.left
            && self.bottom < other.top
            && self.top > other.bottom
    }

    /// The smallest rectangle that holds both this one and `other`.
    #[must_use]
    pub fn union(self, other: Self) -> Self {
        Self {
            left: self.left.min(other.left),
            bottom: self.bottom.min(other.bottom),
            right: self.right.max(other.right),
            top: self.top.max(other.top),
        }
    }

    /// This rectangle grown by `margin` on every side, or shrunk by a negative one.
    #[must_use]
    pub fn expand(self, margin: f32) -> Self {
        Self {
            left: self.left - margin,
            bottom: self.bottom - margin,
            right: self.right + margin,
            top: self.top + margin,
        }
    }

    /// Whether every edge, the width and the height are finite, and the rectangle has an area.
    fn is_proper(self) -> bool {
        let Self {
            left,
            bottom,
            right,
            top,
        } = self;
        [left, bottom, right, top, right - left, top - bottom]
            .into_iter()
            .all(f32::is_finite)
            && left < right
            && bottom < top
    }
}

/// A rectangle on the page as a viewer shows it, cropped to its visible box and turned by its
/// rotation, as fractions of the shown page's width and height.
///
/// The origin is the top-left corner and y grows downward, as in a render, so `top` is less than
/// `bottom`.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct DisplayRect {
    /// The left edge, from 0 at the left of the shown page to 1 at its right.
    pub left: f32,
    /// The top edge, from 0 at the top of the shown page to 1 at its bottom.
    pub top: f32,
    /// The right edge.
    pub right: f32,
    /// The bottom edge.
    pub bottom: f32,
}

/// The part of a page a viewer shows, and how it turns it.
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct PageGeometry {
    /// The page's crop box intersected with its media box, with boxes inherited from parent
    /// nodes resolved, in page coordinates before rotation.
    pub visible_box: PageRect,
    /// The page's clockwise rotation in degrees: 0, 90, 180 or 270.
    pub rotation_degrees: u16,
}

impl PageGeometry {
    /// Where the page point `(x, y)` sits on the shown page, as fractions of its width and height
    /// from its top-left corner.
    ///
    /// A point outside the visible box maps outside `0..=1`.
    /// Returns `None` for a non-finite point, and for a geometry that shows nothing: a visible box
    /// that is empty or not finite, as for a crop box that misses the media box, or a rotation
    /// that is not a quarter turn.
    #[must_use]
    pub fn normalized_point(self, x: f32, y: f32) -> Option<(f32, f32)> {
        let PageRect {
            left,
            bottom,
            right,
            top,
        } = self.visible_box;
        if !self.visible_box.is_proper() {
            return None;
        }
        // Fractions of the unturned visible box, from its top-left corner.
        let u = (x - left) / (right - left);
        let v = (top - y) / (top - bottom);
        if !u.is_finite() || !v.is_finite() {
            return None;
        }
        match self.rotation_degrees {
            0 => Some((u, v)),
            90 => Some((1.0 - v, u)),
            180 => Some((1.0 - u, 1.0 - v)),
            270 => Some((v, 1.0 - u)),
            _ => None,
        }
    }

    /// Where `rect` sits on the shown page: the part of it inside the visible box, turned with
    /// the page.
    ///
    /// Returns `None` for a rectangle that is not finite, has no area or lies wholly outside the
    /// visible box, and for a geometry that shows nothing, as
    /// [`normalized_point`](Self::normalized_point) does.
    #[must_use]
    pub fn normalized_rect(self, rect: PageRect) -> Option<DisplayRect> {
        let visible = self.visible_box;
        if !rect.is_proper() {
            return None;
        }
        let clipped = PageRect {
            left: rect.left.max(visible.left),
            bottom: rect.bottom.max(visible.bottom),
            right: rect.right.min(visible.right),
            top: rect.top.min(visible.top),
        };
        if !clipped.is_proper() {
            return None;
        }
        let corners = [
            (clipped.left, clipped.bottom),
            (clipped.left, clipped.top),
            (clipped.right, clipped.bottom),
            (clipped.right, clipped.top),
        ];
        let mut shown = DisplayRect {
            left: f32::INFINITY,
            top: f32::INFINITY,
            right: f32::NEG_INFINITY,
            bottom: f32::NEG_INFINITY,
        };
        for (x, y) in corners {
            let (u, v) = self.normalized_point(x, y)?;
            shown = DisplayRect {
                left: shown.left.min(u),
                top: shown.top.min(v),
                right: shown.right.max(u),
                bottom: shown.bottom.max(v),
            };
        }
        Some(shown)
    }
}

#[cfg(test)]
mod tests {
    use super::{DisplayRect, PageGeometry, PageRect};

    const VISIBLE: PageRect = PageRect {
        left: 100.0,
        bottom: 200.0,
        right: 300.0,
        top: 600.0,
    };

    fn turned(rotation_degrees: u16) -> PageGeometry {
        PageGeometry {
            visible_box: VISIBLE,
            rotation_degrees,
        }
    }

    /// A point a quarter across and a quarter down the unturned visible box turns with the page,
    /// which tells each turn from a mirror.
    #[test]
    fn maps_a_point_through_every_quarter_turn() {
        let point = |rotation| turned(rotation).normalized_point(150.0, 500.0);
        assert_eq!(point(0), Some((0.25, 0.25)));
        assert_eq!(point(90), Some((0.75, 0.25)));
        assert_eq!(point(180), Some((0.75, 0.75)));
        assert_eq!(point(270), Some((0.25, 0.75)));
    }

    /// Width and height clamp an inverted rectangle to 0, and overlap needs a shared area.
    #[test]
    fn measures_and_combines_rectangles() {
        let a = PageRect {
            left: 0.0,
            bottom: 0.0,
            right: 10.0,
            top: 20.0,
        };
        let touching = PageRect {
            left: 10.0,
            right: 15.0,
            ..a
        };
        assert_eq!((a.width(), a.height()), (10.0, 20.0));
        assert_eq!(PageRect { left: 12.0, ..a }.width(), 0.0);
        assert!(!a.does_overlap(touching));
        assert!(a.expand(0.5).does_overlap(touching));
        assert_eq!(a.union(touching), PageRect { right: 15.0, ..a });
        assert_eq!(
            a.expand(-1.0),
            PageRect {
                left: 1.0,
                bottom: 1.0,
                right: 9.0,
                top: 19.0
            }
        );
    }

    #[test]
    fn clips_a_rectangle_to_the_visible_box() {
        let rect = PageRect {
            left: 0.0,
            bottom: 400.0,
            right: 200.0,
            top: 1000.0,
        };
        assert_eq!(
            turned(0).normalized_rect(rect),
            Some(DisplayRect {
                left: 0.0,
                top: 0.0,
                right: 0.5,
                bottom: 0.5,
            })
        );
    }

    #[test]
    fn shows_nothing_for_a_geometry_or_rectangle_without_area() {
        let empty = PageGeometry {
            visible_box: PageRect {
                left: 0.0,
                bottom: 0.0,
                right: 0.0,
                top: 0.0,
            },
            rotation_degrees: 0,
        };
        assert_eq!(empty.normalized_point(0.0, 0.0), None);
        assert_eq!(empty.normalized_rect(VISIBLE), None);
        assert_eq!(turned(45).normalized_point(150.0, 300.0), None);
        assert_eq!(turned(0).normalized_point(f32::NAN, 300.0), None);
        let unbounded = PageGeometry {
            visible_box: PageRect {
                left: -3e38,
                bottom: -3e38,
                right: 3e38,
                top: 3e38,
            },
            rotation_degrees: 0,
        };
        assert_eq!(unbounded.normalized_point(0.0, 0.0), None);
        let outside = PageRect {
            left: 400.0,
            bottom: 200.0,
            right: 500.0,
            top: 600.0,
        };
        let inverted = PageRect {
            left: 300.0,
            right: 100.0,
            ..VISIBLE
        };
        assert_eq!(turned(0).normalized_rect(outside), None);
        assert_eq!(turned(0).normalized_rect(inverted), None);
    }
}
