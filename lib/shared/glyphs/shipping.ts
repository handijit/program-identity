// The shipping engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- shipping` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const shippingGlyphs = {
  "parcel-delivery": {
    d: "M10 5h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM13 5v4h3V5M3 9h2.5M3 12h2.5M3 15h2.5",
    cx: 12,
    cy: 12,
    w: 18,
    h: 14,
  },
} as const satisfies Record<string, Glyph>;
