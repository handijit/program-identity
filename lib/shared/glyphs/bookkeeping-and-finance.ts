// The bookkeeping-and-finance engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- bookkeeping-and-finance` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const bookkeepingAndFinanceGlyphs = {
  "coin-stack": {
    d: "M3 7a5 2 0 1 0 10 0a5 2 0 1 0-10 0zM3 7v10a5 2 0 0 0 10 0V7M3 12a5 2 0 0 0 10 0M16.5 11.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9z",
    cx: 12,
    cy: 12.75,
    w: 18,
    h: 15.5,
  },
  "card-installments": {
    d: "M5 5.5h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM3 9.5h18M4.5 20.5h3M10.5 20.5h3M16.5 20.5h3",
    cx: 12,
    cy: 13,
    w: 18,
    h: 15,
  },
} as const satisfies Record<string, Glyph>;
