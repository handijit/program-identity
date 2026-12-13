// The project-and-records engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- project-and-records` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const projectAndRecordsGlyphs = {
  "milestone-flag-timeline": {
    d: "M5 21V3.5M5 4h13l-2.5 3.5L18 11H5M5 17h4.5M11.5 15l2 2-2 2-2-2zM13.5 17h2.5M18 15l2 2-2 2-2-2z",
    cx: 12.5,
    cy: 12.25,
    w: 15,
    h: 17.5,
  },
  "lab-flask-lightbulb": {
    d: "M9.5 3h5M10.5 3v6L5.2 18.2A1.8 1.8 0 0 0 6.8 21h10.4a1.8 1.8 0 0 0 1.6-2.8L13.5 9V3M7.5 15h9",
    cx: 12,
    cy: 12,
    w: 14.21,
    h: 18.01,
  },
  "document-version-stack": {
    d: "M11.5 7h6a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5h-6a2.5 2.5 0 0 1-2.5-2.5v-9a2.5 2.5 0 0 1 2.5-2.5zM5 17V5.5A2.5 2.5 0 0 1 7.5 3H16M12.5 12h4M12.5 16h4",
    cx: 12.5,
    cy: 12,
    w: 15,
    h: 18,
  },
  "archive-drawer": {
    d: "M7.5 3h9a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-9a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM5 12h14M10 7.5h4M10 16.5h4",
    cx: 12,
    cy: 12,
    w: 14,
    h: 18,
  },
  "registry-stamp-envelope": {
    d: "M5.5 5h13a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-9a2.5 2.5 0 0 1 2.5-2.5zM3.73 5.73l6.72 5.5M20.27 5.73l-6.72 5.5M12 10.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4z",
    cx: 12,
    cy: 12,
    w: 18,
    h: 14,
  },
  "progress-billing-crane": {
    d: "M6 21h6M9 21V3L4 7h16L9 3M17 7v4M14.5 11h5v4h-5z",
    cx: 12,
    cy: 12,
    w: 16,
    h: 18,
  },
  "blueprint-tape-measure": {
    d: "M5.5 5h7a2.5 2.5 0 0 1 2.5 2.5V18H5.5A2.5 2.5 0 0 1 3 15.5v-8A2.5 2.5 0 0 1 5.5 5zM9 9a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5zM15 14h6v4h-6M18 14v2",
    cx: 12,
    cy: 11.5,
    w: 18,
    h: 13,
  },
  "conference-lanyard-badge": {
    d: "M10 8V4.5h4V8M5.5 8h13a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-7a2.5 2.5 0 0 1 2.5-2.5zM8 12a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM12.5 12.5h4.5M12.5 16h3",
    cx: 12,
    cy: 12.25,
    w: 18,
    h: 15.5,
  },
} as const satisfies Record<string, Glyph>;
