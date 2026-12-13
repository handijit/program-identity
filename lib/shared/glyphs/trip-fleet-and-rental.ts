// The trip-fleet-and-rental engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- trip-fleet-and-rental` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const tripFleetAndRentalGlyphs = {
  "semi-truck": {
    d: "M3 15V6.5a1.5 1.5 0 0 1 1.5-1.5h10v10M16 15V9h2.5l2.5 3.5V15M3 15h1.5M8.5 15h2M14.5 15h2.5M21 15h0M6.5 13.75a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5zM12.5 13.75a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5zM19 13.75a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5z",
    cx: 12,
    cy: 11.12,
    w: 18,
    h: 12.25,
  },
  "car-key-rental-tag": {
    d: "M10.5 9V4.5L12 3l1.5 1.5V9M9.5 9h5a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-5a2.5 2.5 0 0 1-2.5-2.5v-7a2.5 2.5 0 0 1 2.5-2.5zM12 12a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3zM12 17.5h.01",
    cx: 12,
    cy: 12,
    w: 10,
    h: 18,
  },
  "motorcycle-side": {
    d: "M6 13.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM18 13.5a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM4.5 11.5H10.5L12.5 9.5H16.5L14.5 14.5H9.5ZM16.5 9.5l1.5 7M15 6.5h2l.8 3M6 16.5l1.5-5",
    cx: 12,
    cy: 13,
    w: 18,
    h: 13,
  },
  "car-price-tag": {
    d: "M5 16H3.5v-3l2-.8L8 8h7l3 4 2 .5a1 1 0 0 1 1 1V16h-1.5M9.5 16h5M7.25 14.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM16.75 14.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM8.5 12h9",
    cx: 12.25,
    cy: 13.25,
    w: 17.5,
    h: 10.5,
  },
  "lpg-gas-cylinder": {
    d: "M8 9h8a3 3 0 0 1 3 3v6.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5V12a3 3 0 0 1 3-3zM9 9V5.5h6V9M12 5.5V3.5M5 14.5h14",
    cx: 12,
    cy: 12.25,
    w: 14,
    h: 17.5,
  },
  "water-carboy": {
    d: "M10 5.5V3h4v2.5l3.5 2A2.5 2.5 0 0 1 19 9.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5V9.7a2.5 2.5 0 0 1 1.5-2.2zM12 10.5l2.2 3.4a2.6 2.6 0 1 1-4.4 0z",
    cx: 12,
    cy: 12,
    w: 14,
    h: 18,
  },
  "route-pins-path": {
    d: "M6 16a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM8 18h6.5a2.5 2.5 0 0 0 0-5h-5a2.5 2.5 0 0 1 0-5H11M17.5 12c-2-2-3.5-3.5-3.5-5.5a3.5 3.5 0 0 1 7 0c0 2-1.5 3.5-3.5 5.5zM17.5 6.5h.01",
    cx: 12.5,
    cy: 11.5,
    w: 17,
    h: 17,
  },
} as const satisfies Record<string, Glyph>;
