// The accommodation engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- accommodation` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const accommodationGlyphs = {
  "hotel-bell": {
    d: "M4 17a8 8 0 0 1 16 0zM3 20.5h18M12 9V6.5M10 6.5h4",
    cx: 12,
    cy: 13.5,
    w: 18,
    h: 14,
  },
} as const satisfies Record<string, Glyph>;
