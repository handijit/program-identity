// The sales-crm engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- sales-crm` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const salesCrmGlyphs = {
  "sales-funnel": {
    d: "M3.5 4h17L14 12.5V18l-4 2.5v-8zM6.56 8h10.88",
    cx: 12,
    cy: 12.25,
    w: 17,
    h: 16.5,
  },
} as const satisfies Record<string, Glyph>;
