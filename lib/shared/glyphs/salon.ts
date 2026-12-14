// The salon engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- salon` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const salonGlyphs = {
  lipstick: {
    d: "M8 13h8v8h-8zM9.5 13V7.5L14.5 4.5V13",
    cx: 12,
    cy: 12.75,
    w: 8,
    h: 16.5,
  },
  "hair-dryer-blow": {
    d: "M10 5h5.5a4 4 0 0 1 0 8H10L7.5 12V6zM14.5 13l-1 7.5h-3l.75-7.5M3 7.5h2M3 10.5h2M15.5 9h.01",
    cx: 11.25,
    cy: 12.75,
    w: 16.5,
    h: 15.5,
  },
} as const satisfies Record<string, Glyph>;
