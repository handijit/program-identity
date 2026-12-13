// The shipping engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- shipping` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const shippingGlyphs = {
  "parcel-shipping-label": {
    d: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9M8 5.25l8 4.5",
    cx: 12,
    cy: 12,
    w: 16,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
