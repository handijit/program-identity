// The workforce-and-hr engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- workforce-and-hr` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const workforceAndHrGlyphs = {
  "proximity-card-reader": {
    d: "M5.5 3h3A2.5 2.5 0 0 1 11 5.5v13A2.5 2.5 0 0 1 8.5 21h-3A2.5 2.5 0 0 1 3 18.5v-13A2.5 2.5 0 0 1 5.5 3zM7 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM14 9.5a3.5 3.5 0 0 1 0 5M17 7a7 7 0 0 1 0 10M7 17.5h.01",
    cx: 11.05,
    cy: 12,
    w: 16.1,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
