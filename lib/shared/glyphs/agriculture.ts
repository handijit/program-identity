// The agriculture engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- agriculture` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const agricultureGlyphs = {
  "farm-tractor": {
    d: "M8 11a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM8 16h.01M18 15a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM5 8V3.5h6.5l1.5 5M5 8.5h15V14M13 14h2",
    cx: 12,
    cy: 12.25,
    w: 18,
    h: 17.5,
  },
  hazelnut: {
    d: "M7.5 16C6 14.5 5.5 13 5.5 11.5 5.5 8 8 5.5 12 4c4 1.5 6.5 4 6.5 7.5 0 1.5-.5 3-2 4.5M4.5 14.5l1.5 5 2.5-1 3.5 2.5 3.5-2.5 2.5 1 1.5-5c-2 1.5-4.5 2-7.5 2s-5.5-.5-7.5-2z",
    cx: 12,
    cy: 12.5,
    w: 15,
    h: 17,
  },
  "produce-crate-stack": {
    d: "M3 11h18v9h-18zM3 15.5h18M4.5 11a2.5 2.5 0 0 1 5 0a2.5 2.5 0 0 1 5 0a2.5 2.5 0 0 1 5 0M12 8.5l1.5-2.5",
    cx: 12,
    cy: 13,
    w: 18,
    h: 14,
  },
  "cow-ear-tag": {
    d: "M5 3.5C5 5.5 6 7 8 7h8c2 0 3-1.5 3-3.5M8 7l1 7M16 7l-1 7M8.3 9L4 10.5 5 12h3.6M15.7 9l4.3 1.5-1 1.5h-3.6M10 14h4a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-1a3 3 0 0 1 3-3zM10 17.5h.01M14 17.5h.01",
    cx: 12,
    cy: 12.25,
    w: 16,
    h: 17.5,
  },
  "ram-horns": {
    d: "M9 6h6l-1 11.5a2 2 0 0 1-4 0zM9 6C8 3.5 3.5 3.5 3.5 7.5c0 3 4 3.5 4 1M15 6c1-2.5 5.5-2.5 5.5 1.5 0 3-4 3.5-4 1",
    cx: 12,
    cy: 11.89,
    w: 17,
    h: 15.22,
  },
  greenhouse: {
    d: "M4 21V12a8 8 0 0 1 16 0v9M3 21h18M12 21v-6M12 17c-2.5 0-3.5-1.5-3.5-3.5 2.5 0 3.5 1.5 3.5 3.5zM12 15.5c0-2 1-3.5 3.5-3.5 0 2-1 3.5-3.5 3.5z",
    cx: 12,
    cy: 12.5,
    w: 18,
    h: 17,
  },
} as const satisfies Record<string, Glyph>;
