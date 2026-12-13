// The sales-crm engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- sales-crm` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const salesCrmGlyphs = {
  "coupon-megaphone": {
    d: "M3.5 9.5h4L17 4.5v15l-9.5-5h-4zM7.5 9.5v5M9 15.3l1.2 4.7h2.3l-1-3.8M20.5 10v4",
    cx: 12,
    cy: 12.25,
    w: 17,
    h: 15.5,
  },
  "handshake-funnel": {
    d: "M3.5 4h17L14 12.5V18l-4 2.5v-8zM6.56 8h10.88",
    cx: 12,
    cy: 12.25,
    w: 17,
    h: 16.5,
  },
  "washing-machine-tag": {
    d: "M8.5 3h7a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1 -2.5 2.5h-7a2.5 2.5 0 0 1 -2.5 -2.5v-13a2.5 2.5 0 0 1 2.5 -2.5zM6 9.5h12M9.5 5.5V7M9.5 12v3",
    cx: 12,
    cy: 12,
    w: 12,
    h: 18,
  },
  "tractor-side": {
    d: "M5.5 10.5V4h5.5l1.5 6.5M12.5 10.5H19a1 1 0 0 1 1 1V14M16 10.5V7M8 10.5a5 5 0 1 0 0 10a5 5 0 1 0 0 -10zM8 15.5h.01M18 15.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0 -5z",
    cx: 11.75,
    cy: 12.25,
    w: 17.5,
    h: 16.5,
  },
  "cardboard-box-spec": {
    d: "M12 3 20.5 7.5v9L12 21l-8.5-4.5v-9zM3.5 7.5 12 12l8.5-4.5M12 12v9M7.75 5.25l8.5 4.5",
    cx: 12,
    cy: 12,
    w: 17,
    h: 18,
  },
  "industrial-press": {
    d: "M3.5 3h17v4h-17zM5.5 7v14M18.5 7v14M3 21h18M12 7v3M8.5 10h7v3h-7zM9.5 18h5",
    cx: 12,
    cy: 12,
    w: 18,
    h: 18,
  },
  "lathe-chuck": {
    d: "M3 5.5H21V9.5H17.5A2.5 2.5 0 0 0 15 12V14.5H18.5V19.5H6.5V14.5H10V12A2.5 2.5 0 0 0 7.5 9.5H7C4.8 9.5 3 8 3 5.5Z",
    cx: 12,
    cy: 12.5,
    w: 18,
    h: 14,
  },
  "engine-piston": {
    d: "M6 11V5.5A2.5 2.5 0 0 1 8.5 3h7A2.5 2.5 0 0 1 18 5.5V11zM6 6.5h12M10.5 11 10 14.5M13.5 11l.5 3.5M12 14a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0 -7z",
    cx: 12,
    cy: 12,
    w: 12,
    h: 18,
  },
  "injection-mold-pellets": {
    d: "M10 3h4v2.5h-4zM10 5.5V7c-2 1-3 2.5-3 4.5V19a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-7.5c0-2-1-3.5-3-4.5V5.5M7 13.5h10",
    cx: 12,
    cy: 12,
    w: 10,
    h: 18,
  },
  "fabric-roll-swatch": {
    d: "M5.5 3h11a1.5 1.5 0 0 1 1.5 1.5v0a1.5 1.5 0 0 1 -1.5 1.5h-11a1.5 1.5 0 0 1 -1.5 -1.5v0a1.5 1.5 0 0 1 1.5 -1.5zM5.5 18h11a1.5 1.5 0 0 1 1.5 1.5v0a1.5 1.5 0 0 1 -1.5 1.5h-11a1.5 1.5 0 0 1 -1.5 -1.5v0a1.5 1.5 0 0 1 1.5 -1.5zM6.5 6v12M15.5 6v12M6.5 10.5l9-3M6.5 15.5l9-3M15.5 12.5c3 0 5 2 5 5.5",
    cx: 12.25,
    cy: 12,
    w: 16.5,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
