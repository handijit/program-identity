// The restaurant engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- restaurant` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const restaurantGlyphs = {
  "restaurant-cloche": {
    d: "M4.5 16.5a7.5 7.5 0 0 1 15 0zM3 20h18M12 9V6.5M10.5 5.5h3",
    cx: 12,
    cy: 12.75,
    w: 18,
    h: 14.5,
  },
} as const satisfies Record<string, Glyph>;
