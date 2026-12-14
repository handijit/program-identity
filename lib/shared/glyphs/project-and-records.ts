// The project-and-records engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- project-and-records` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const projectAndRecordsGlyphs = {
  "building-coin": {
    d: "M3 10h9v11H3zM3 10V6.5M7.5 10V6.5M12 10V6.5M6 13.5h.01M9 13.5h.01M6 17.5h.01M9 17.5h.01M17 13a4 4 0 1 0 0 8a4 4 0 1 0 0-8z",
    cx: 12,
    cy: 13.75,
    w: 18,
    h: 14.5,
  },
} as const satisfies Record<string, Glyph>;
