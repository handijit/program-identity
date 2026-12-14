// The trip-fleet-and-rental engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- trip-fleet-and-rental` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const tripFleetAndRentalGlyphs = {
  "car-key-rental-tag": {
    d: "M10.5 9V4.5L12 3l1.5 1.5V9M9.5 9h5a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-5a2.5 2.5 0 0 1-2.5-2.5v-7a2.5 2.5 0 0 1 2.5-2.5zM12 12a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM12 17.5h.01",
    cx: 12,
    cy: 12,
    w: 10,
    h: 18,
  },
  "car-price-tag": {
    d: "M5 16H3.5v-3l2-.8L8 8h7l3 4 2 .5a1 1 0 0 1 1 1V16h-1.5M9.5 16h5M7.25 14.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM16.75 14.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM8.5 12h9",
    cx: 12.25,
    cy: 13.25,
    w: 17.5,
    h: 10.5,
  },
} as const satisfies Record<string, Glyph>;
