// The specialty-retail engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- specialty-retail` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const specialtyRetailGlyphs = {
  "recycling-bale": {
    d: "M13.6 7.3L18 15M14.59 14.07L18 15L18.93 11.59M16.8 18.5L8 18.5M10.5 16L8 18.5L10.5 21M5.6 15.7L10 8M10.93 11.41L10 8L6.59 8.93",
    cx: 12.26,
    cy: 14.15,
    w: 13.33,
    h: 13.7,
  },
  "flower-bouquet": {
    d: "M8 4l2 2.5L12 4l2 2.5L16 4v4a4 4 0 0 1-8 0zM12 12v9M12 18c-2.5 0-4-1.5-4.5-3.5 2.5 0 4 1.5 4.5 3.5zM12 16.5c2.5 0 4-1.5 4.5-3.5-2.5 0-4 1.5-4.5 3.5z",
    cx: 12,
    cy: 12.5,
    w: 9,
    h: 17,
  },
  "gold-ring-gem": {
    d: "M12 9a6 6 0 1 0 0 12a6 6 0 1 0 0-12zM9 6l1.5-2.5h3L15 6l-3 3zM9 6h6",
    cx: 12,
    cy: 12.25,
    w: 12,
    h: 17.5,
  },
  "grocery-cart": {
    d: "M3 4h2.5l2.2 10.5h9.8l2-7.5H6.4M9 17.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM16 17.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM10 7V4h3v3",
    cx: 11.25,
    cy: 12.25,
    w: 16.5,
    h: 16.5,
  },
  "vending-machine": {
    d: "M6.5 3h11a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-11a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM7 6h7v9h-7zM7 10.5h7M17 7h.01M17 10.5h.01M7 18h7",
    cx: 12,
    cy: 12,
    w: 16,
    h: 18,
  },
  "window-curtain": {
    d: "M3 4h18M4.5 4v16.5H8.5c-.5-2.5-2-4.5-2-7.5S9.5 7.5 10 4M19.5 4v16.5h-4c.5-2.5 2-4.5 2-7.5S14.5 7.5 14 4M3 20.5h18",
    cx: 12,
    cy: 12.25,
    w: 18,
    h: 16.5,
  },
  "medicine-box-capsule": {
    d: "M13.15 18.8L18.8 13.15A3.5 3.5 0 0 0 13.85 8.2L8.2 13.85A3.5 3.5 0 0 0 13.15 18.8zM15.97 15.97L11.03 11.03M6.5 3.5v5M4 6h5",
    cx: 11.91,
    cy: 11.66,
    w: 15.83,
    h: 16.33,
  },
} as const satisfies Record<string, Glyph>;
