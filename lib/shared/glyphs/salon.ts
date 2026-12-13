// The salon engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- salon` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const salonGlyphs = {
  "beauty-face-mask": {
    d: "M8 13h8v8h-8zM9.5 13V7.5L14.5 4.5V13",
    cx: 12,
    cy: 12.75,
    w: 8,
    h: 16.5,
  },
  "hair-dryer-blow": {
    d: "M10 5h5.5a4 4 0 0 1 0 8H10L7.5 12V6zM14.5 13l-1 7.5h-3l.75-7.5M3 7.5h2M3 10.5h2M15.5 9h.01",
    cx: 11.25,
    cy: 12.75,
    w: 16.5,
    h: 15.5,
  },
  "laser-handpiece-beam": {
    d: "M11 3h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM10.5 13l.5 2h2l.5-2M12 15v3M12 21h.01M8.5 19.5l-1.5 1M15.5 19.5l1.5 1",
    cx: 12,
    cy: 12,
    w: 10,
    h: 18,
  },
  "barber-pole": {
    d: "M8.5 5v14M15.5 5v14M7 5h10M7 19h10M12 5V3.5M12 19v1.5M8.5 10.5l7-4M8.5 15.5l7-4",
    cx: 12,
    cy: 12,
    w: 10,
    h: 17,
  },
  "spa-hot-stones": {
    d: "M5 18a7 2.5 0 1 0 14 0a7 2.5 0 1 0-14 0zM7 13a5 2 0 1 0 10 0a5 2 0 1 0-10 0zM9 8.5a3 1.5 0 1 0 6 0a3 1.5 0 1 0-6 0zM12 7c0-2 1.5-3.5 3.5-3.5 0 2-1.5 3.5-3.5 3.5z",
    cx: 12,
    cy: 12,
    w: 14,
    h: 17,
  },
} as const satisfies Record<string, Glyph>;
