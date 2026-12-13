// The maintenance engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- maintenance` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const maintenanceGlyphs = {
  "industrial-pump-wrench": {
    d: "M11 8a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM11 13h.01M11 8h8M15.9 12H19M19 6.5v7M8.5 17.33L6.5 21h9l-2-3.67",
    cx: 12.5,
    cy: 13.75,
    w: 13,
    h: 14.5,
  },
  "machine-fault-alert": {
    d: "M12 4L20.5 19.5H3.5zM12 9v4M12 16.25h.01",
    cx: 12,
    cy: 11.75,
    w: 17,
    h: 15.5,
  },
  "office-building-wrench": {
    d: "M6 21V5.5A2.5 2.5 0 0 1 8.5 3h7A2.5 2.5 0 0 1 18 5.5V21M4 21h16M9.5 7h.01M14.5 7h.01M9.5 11h.01M14.5 11h.01M10.5 21v-5.5h3V21",
    cx: 12,
    cy: 12,
    w: 16,
    h: 18,
  },
  "fleet-vehicles-row": {
    d: "M8.5 16H7V11.5A2.5 2.5 0 0 1 9.5 9h7l4.5 4.5V16h-1.5M12.5 16h3M16.5 9v4.5H21M10.5 15.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM17.5 15.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM5 13.5H3V7.5A2.5 2.5 0 0 1 5.5 5H13",
    cx: 12,
    cy: 12.25,
    w: 18,
    h: 14.5,
  },
  "car-maintenance-calendar": {
    d: "M4 19.5V14a2 2 0 0 1 2-2h7.5l3 3.5v4zM16.5 15.5L21 11M9.5 12V9M7.5 9h4M19.5 15l1 1.7a1.15 1.15 0 1 1-2 0z",
    cx: 12.5,
    cy: 14.25,
    w: 17,
    h: 10.5,
  },
  "fuel-pump-nozzle": {
    d: "M4 21V5.5A2.5 2.5 0 0 1 6.5 3h5A2.5 2.5 0 0 1 14 5.5V21M3 21h12M7 7h4v3.5H7zM14 11h1.5A1.5 1.5 0 0 1 17 12.5v4a1.5 1.5 0 0 0 3 0V8l-2.5-2.5",
    cx: 11.5,
    cy: 12,
    w: 17,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
