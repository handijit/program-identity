// The manufacturing-and-erp engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- manufacturing-and-erp` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const manufacturingAndErpGlyphs = {
  "work-order-clipboard": {
    d: "M9 4.5H7.5A2.5 2.5 0 0 0 5 7v11.5A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V7a2.5 2.5 0 0 0-2.5-2.5H15M9 3h6v3H9zM10.2 11.38L10.45 11.25L11.01 9.6L12.99 9.6L13.55 11.25L13.8 11.38L14.04 11.53L15.75 11.19L16.74 12.91L15.59 14.22L15.6 14.5L15.59 14.78L16.74 16.09L15.75 17.81L14.04 17.47L13.8 17.62L13.55 17.75L12.99 19.4L11.01 19.4L10.45 17.75L10.2 17.62L9.96 17.47L8.25 17.81L7.26 16.09L8.41 14.78L8.4 14.5L8.41 14.22L7.26 12.91L8.25 11.19L9.96 11.53ZM12 14.5h.01",
    cx: 12,
    cy: 12,
    w: 14,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
