// The restaurant engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- restaurant` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const restaurantGlyphs = {
  "restaurant-cloche": {
    d: "M4.5 16.5a7.5 7.5 0 0 1 15 0zM3 20h18M12 9V6.5M10.5 5.5h3",
    cx: 12,
    cy: 12.75,
    w: 18,
    h: 14.5,
  },
  "latte-cup-saucer": {
    d: "M5 9h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h1.5a2.5 2.5 0 0 1 0 5H16M4 21h15M8.5 3c-.8.8-.8 1.7 0 2.5M12.5 3c-.8.8-.8 1.7 0 2.5",
    cx: 12,
    cy: 12,
    w: 16,
    h: 18,
  },
  "burger-and-fries": {
    d: "M4 11c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5zM4 14.5c1.5-1 2.5 1 4 0s2.5 1 4 0 2.5 1 4 0 2.5 1 4 0M4.5 17.5h15v1a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5z",
    cx: 12,
    cy: 12.75,
    w: 16,
    h: 16.5,
  },
  "chafing-dish": {
    d: "M4 10.5h16v2.5a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 13zM3 10.5h18M7 16.5 5.5 21M17 16.5l1.5 4.5M12 19.5h.01M9 7.5c0-1 1-1.5 1-2.5M14 7.5c0-1 1-1.5 1-2.5",
    cx: 12,
    cy: 13,
    w: 18,
    h: 16,
  },
} as const satisfies Record<string, Glyph>;
