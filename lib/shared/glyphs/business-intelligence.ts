// The business-intelligence engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- business-intelligence` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const businessIntelligenceGlyphs = {
  "spreadsheet-dashboard": {
    d: "M5.5 3h13a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM3 8.5h18M9 3v18M13.5 17.5v-3.5M17 17.5v-6",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
  "kpi-gauge": {
    d: "M5.99 19.01A8.5 8.5 0 1 1 18.01 19.01M12 13l4-4.5M12 13h.01",
    cx: 12,
    cy: 11.75,
    w: 17,
    h: 14.51,
  },
  "bi-panel-grid": {
    d: "M5.5 3h13a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM3 11h18M12 11v10M6.5 8l3-2.5 3 1.5 4.5-3M7.5 14a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM15.5 18v-2M18 18v-4",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
