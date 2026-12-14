// The specialty-retail engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- specialty-retail` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const specialtyRetailGlyphs = {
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
  "medicine-box-capsule": {
    d: "M13.15 18.8L18.8 13.15A3.5 3.5 0 0 0 13.85 8.2L8.2 13.85A3.5 3.5 0 0 0 13.15 18.8zM15.97 15.97L11.03 11.03M6.5 3.5v5M4 6h5",
    cx: 11.91,
    cy: 11.66,
    w: 15.83,
    h: 16.33,
  },
} as const satisfies Record<string, Glyph>;
