// The exam-tools engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- exam-tools` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const examToolsGlyphs = {
  "exam-score-trend": {
    d: "M6.5 3h11a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-11a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM8 7h5M7.5 17l3-3.5 2.5 2 4-5.5",
    cx: 12,
    cy: 12,
    w: 16,
    h: 18,
  },
  "optical-bubble-sheet": {
    d: "M7.5 3h9A2.5 2.5 0 0 1 19 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5v-13A2.5 2.5 0 0 1 7.5 3zM3 12h18M9 7.5h.01M12 7.5h.01M15 7.5h.01M9 16.5h.01M12 16.5h.01M15 16.5h.01",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
  "question-card-stack": {
    d: "M4.5 17.5V5.5A2.5 2.5 0 0 1 7 3h9M10.5 7h7a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5h-7a2.5 2.5 0 0 1-2.5-2.5v-9a2.5 2.5 0 0 1 2.5-2.5zM12 11.5a2 2 0 1 1 2.8 1.8c-.6.3-.8.7-.8 1.4M14 17.5h.01",
    cx: 12.25,
    cy: 12,
    w: 15.5,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
