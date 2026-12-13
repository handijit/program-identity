// The cutting-optimization engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- cutting-optimization` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const cuttingOptimizationGlyphs = {
  "cut-plan-sheet": {
    d: "M5.5 3h13a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-8a2.5 2.5 0 0 1 2.5-2.5zM10 3v13M10 9.5h11M15.5 9.5V16M3 20.5h6M12 20.5h4M19 20.5h2",
    cx: 12,
    cy: 11.75,
    w: 18,
    h: 17.5,
  },
  "laser-cut-nest": {
    d: "M5.5 3h13a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM8.5 6a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5zM13.5 17.5h4v-4zM6.5 14l2 4 2-4zM14 6h3.5v3.5H14z",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
  "glass-cutter-wheel": {
    d: "M5.5 3H12L8 21H5.5A2.5 2.5 0 0 1 3 18.5v-13A2.5 2.5 0 0 1 5.5 3zM16 3h2.5A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5H12zM6 9l2-2M17 15l1.5-1.5",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
  "panel-saw": {
    d: "M6 13L4.79 10.93L6.36 10.95L5.93 8.59L7.4 9.14L7.81 6.78L9 7.8L10.19 5.72L10.96 7.09L12.78 5.54L13.04 7.09L15.29 6.26L15 7.8L17.4 7.79L16.6 9.14L18.85 9.95L17.64 10.95L19.48 12.48L18 13M3 14h18v5H3zM12 10.5h.01",
    cx: 12,
    cy: 12.27,
    w: 18,
    h: 13.46,
  },
  "mitre-cut-profile": {
    d: "M4 20V4h16v5H9v11zM4 4l5 5",
    cx: 12,
    cy: 12,
    w: 16,
    h: 16,
  },
} as const satisfies Record<string, Glyph>;
