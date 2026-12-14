// The practice-management engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- practice-management` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const practiceManagementGlyphs = {
  stethoscope: {
    d: "M5 3.5H4.5v5a5 5 0 0 0 10 0v-5H14M9.5 13.5v1.5a4.5 4.5 0 0 0 9 0v-2.5M18.5 8.5a2 2 0 1 0 0 4a2 2 0 1 0 0 -4z",
    cx: 12.5,
    cy: 11.5,
    w: 16,
    h: 16,
  },
  "tooth-molar": {
    d: "M12 5c-1.5-1-3-1.5-4.5-1.5C5 3.5 3.5 5.5 3.5 8.5c0 3 1.5 4.5 2 7 .5 3 1 5.5 2.5 5.5s2-3 2.5-5c.3-1 .8-1.5 1.5-1.5s1.2.5 1.5 1.5c.5 2 1 5 2.5 5s2-2.5 2.5-5.5c.5-2.5 2-4 2-7 0-3-1.5-5-4-5-1.5 0-3 .5-4.5 1.5z",
    cx: 12,
    cy: 12.25,
    w: 17,
    h: 17.5,
  },
  "special-education-puzzle": {
    d: "M3 8h4.5a2.75 2.75 0 1 1 4 0H16v4.5a2.75 2.75 0 1 1 0 4V21H3z",
    cx: 11.82,
    cy: 12.18,
    w: 17.64,
    h: 17.64,
  },
  "veterinary-paw-cross": {
    d: "M12 12.5c-2.5 0-5 3.5-5 5.5 0 1.5 1 2.5 2.5 2.5 1 0 1.5-.5 2.5-.5s1.5.5 2.5.5c1.5 0 2.5-1 2.5-2.5 0-2-2.5-5.5-5-5.5zM5 8.75a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0 -3.5zM9 4a2 2 0 1 0 0 4a2 2 0 1 0 0 -4zM15 4a2 2 0 1 0 0 4a2 2 0 1 0 0 -4zM19 8.75a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0 -3.5z",
    cx: 12,
    cy: 12.25,
    w: 17.5,
    h: 16.5,
  },
  "diet-apple-tape": {
    d: "M12 8.5c-1.5-1-3-1.5-4.5-1.5C5 7 3.5 9.5 3.5 12.5c0 4.5 3 8.5 5.5 8.5 1.2 0 2-.7 3-.7s1.8.7 3 .7c2.5 0 5.5-4 5.5-8.5 0-3-1.5-5.5-4-5.5-1.5 0-3 .5-4.5 1.5zM12 8.5c0-2 .5-3.5 1.5-5",
    cx: 12,
    cy: 12.25,
    w: 17,
    h: 17.5,
  },
  "therapy-couch": {
    d: "M3 13.5h12.5l3-4.5a1.5 1.5 0 0 1 2.5 1v5.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM5 17.5V20M19 17.5V20M3 13.5V11",
    cx: 12,
    cy: 14.31,
    w: 18,
    h: 11.39,
  },
} as const satisfies Record<string, Glyph>;
