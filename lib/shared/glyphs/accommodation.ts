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
  "room-key-tag": {
    d: "M7.5 4a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0 -7zM11 7.5h9.5M17.5 7.5v3M20.5 7.5v2M7.5 11v2.5M6 13.5h3a1.5 1.5 0 0 1 1.5 1.5v4.5a1.5 1.5 0 0 1 -1.5 1.5h-3a1.5 1.5 0 0 1 -1.5 -1.5v-4.5a1.5 1.5 0 0 1 1.5 -1.5z",
    cx: 12.25,
    cy: 12.5,
    w: 16.5,
    h: 17,
  },
  "guesthouse-window-shutters": {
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
  "wedding-hall-chandelier": {
    d: "M9 10a5 5 0 1 0 0 10a5 5 0 1 0 0 -10zM15 7.5a5 5 0 1 0 0 10a5 5 0 1 0 0 -10zM13 5.5h4l1 1.25-3 2.5-3-2.5z",
    cx: 12,
    cy: 12.75,
    w: 16,
    h: 14.5,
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
