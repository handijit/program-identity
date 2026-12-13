// The service and work order engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- service-and-work-order` fills the bounds. car, flame and snowflake are the approved design's
// (canvas "Program logo yönleri").
import type { Glyph } from "../glyph";

export const serviceAndWorkOrderGlyphs = {
  car: {
    d: "M3.5 15.5V12l2-4.5h13l2 4.5v3.5zM3.5 12h17M7 15.5v2.5M17 15.5v2.5M7 13.75h.01M17 13.75h.01",
    cx: 12,
    cy: 12.75,
    w: 17,
    h: 10.5,
  },
  tire: {
    d: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18zM12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9z",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
  wrench: {
    d: "M6.13 20.34A1.75 1.75 0 0 1 3.66 17.87L11.31 10.22A5 5 0 0 1 17.78 3.53L14.79 6.52L17.48 9.21L20.47 6.22A5 5 0 0 1 13.78 12.69Z",
    cx: 12.04,
    cy: 11.96,
    w: 17.63,
    h: 17.63,
  },
  phone: {
    d: "M9.5 3h5a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18.5v-13A2.5 2.5 0 0 1 9.5 3zM10.5 6h3M12 18h.01",
    cx: 12,
    cy: 12,
    w: 10,
    h: 18,
  },
  washer: {
    d: "M6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3zM12 9a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9zM7.5 6h3M16 6h.01",
    cx: 12,
    cy: 12,
    w: 16,
    h: 18,
  },
  flame: {
    d: "M12 21a6 6 0 0 0 6-6c0-4.5-3.5-6.5-4.5-11-2 2-3.5 4.5-3.5 7-1-.8-1.6-2-1.8-3.2C6.9 10 6 12.6 6 15a6 6 0 0 0 6 6z",
    cx: 12,
    cy: 12.5,
    w: 12,
    h: 17,
  },
  snowflake: {
    d: "M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.8 12 7.3l2.5-2.5M9.5 19.2 12 16.7l2.5 2.5",
    cx: 12,
    cy: 12,
    w: 15.6,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
