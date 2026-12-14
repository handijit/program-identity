// The membership-courses-and-dues engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- membership-courses-and-dues` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const membershipCoursesAndDuesGlyphs = {
  "course-chalkboard": {
    d: "M4.5 3.5h15a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1 -1.5 1.5h-15a1.5 1.5 0 0 1 -1.5 -1.5v-8.5a1.5 1.5 0 0 1 1.5 -1.5zM7 15 5 21M17 15l2 6M7 7.5h6M7 11h3.5",
    cx: 12,
    cy: 12.25,
    w: 18,
    h: 17.5,
  },
  "abc-toy-blocks": {
    d: "M4 13h16v8H4zM12 13v8M8 5h8v8H8z",
    cx: 12,
    cy: 13,
    w: 16,
    h: 16,
  },
  "estate-gate": {
    d: "M4 21V8.5h3V21M17 21V8.5h3V21M7 12c1.5-2 3-3 5-3s3.5 1 5 3M12 12.5V21M5.5 6h.01M18.5 6h.01M3 21h18",
    cx: 12,
    cy: 13.5,
    w: 18,
    h: 15,
  },
  "sports-club-crest": {
    d: "M12 3l7.5 3v5.5c0 4.5-3.2 7.8-7.5 9.5-4.3-1.7-7.5-5-7.5-9.5V6zM12 7.5L13.06 10.04L15.8 10.26L13.71 12.06L14.35 14.74L12 13.3L9.65 14.74L10.29 12.06L8.2 10.26L10.94 10.04z",
    cx: 12,
    cy: 12,
    w: 15,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
