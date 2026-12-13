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
  "room-key": {
    d: "M7 3.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7zM9.5 9.5 20 20M15.5 15.5l2.5-2.5M18 18l2-2",
    cx: 11.75,
    cy: 11.75,
    w: 16.5,
    h: 16.5,
  },
  bed: {
    d: "M3 5v15.5M3 16.5h18v4M3 12.5h18v4M7.5 10h.01M11 8h5a1.5 1.5 0 0 1 1.5 1.5v1.5a1.5 1.5 0 0 1 -1.5 1.5h-5a1.5 1.5 0 0 1 -1.5 -1.5v-1.5a1.5 1.5 0 0 1 1.5 -1.5z",
    cx: 12,
    cy: 12.75,
    w: 18,
    h: 15.5,
  },
  "sailboat-mooring-cleat": {
    d: "M3 16.5h18l-2.5 4h-13zM12 3v13.5M12 4 5 13.5h7M14.5 7l4.5 6.5h-4.5z",
    cx: 12,
    cy: 11.75,
    w: 18,
    h: 17.5,
  },
  "rental-house-permit": {
    d: "M4 10 12 3.5 20 10V18.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5zM8.5 14l2.5 2.5 4.5-4.5",
    cx: 12,
    cy: 12.25,
    w: 16,
    h: 17.5,
  },
  chandelier: {
    d: "M12 3v8.5M4.5 11.5h15M4.5 11.5c0 3 3.5 5 7.5 5s7.5-2 7.5-5M4.5 11.5V8.5M8.5 11.5V8.5M15.5 11.5V8.5M19.5 11.5V8.5M12 16.5V19",
    cx: 12,
    cy: 11,
    w: 15,
    h: 16,
  },
  "football-pitch-goal": {
    d: "M4.5 5h15a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1 -1.5 1.5h-15a1.5 1.5 0 0 1 -1.5 -1.5v-11a1.5 1.5 0 0 1 1.5 -1.5zM12 5v14M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0 -6z",
    cx: 12,
    cy: 12,
    w: 18,
    h: 14,
  },
  "parking-barrier-gate": {
    d: "M4.5 8h2.5a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1 -1.5 1.5h-2.5a1.5 1.5 0 0 1 -1.5 -1.5v-10a1.5 1.5 0 0 1 1.5 -1.5zM8.5 9h11a1.5 1.5 0 0 1 0 3h-11M12.5 9v3M16.5 9v3M5.75 5v.01",
    cx: 12,
    cy: 13,
    w: 18,
    h: 16,
  },
  "suitcase-airplane": {
    d: "M6.5 7h11a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1 -2.5 2.5h-11a2.5 2.5 0 0 1 -2.5 -2.5v-8a2.5 2.5 0 0 1 2.5 -2.5zM9 7V4.5h6V7M8.5 7v13M15.5 7v13",
    cx: 12,
    cy: 12.25,
    w: 16,
    h: 15.5,
  },
} as const satisfies Record<string, Glyph>;
