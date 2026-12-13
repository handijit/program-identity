// The device-integration engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- device-integration` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const deviceIntegrationGlyphs = {
  "truck-weighbridge": {
    d: "M3 14V6a2 2 0 0 1 2-2h8.5v10M13.5 7.5H17l3.5 3.5V14H3M7 14a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5zM16.5 14a1.75 1.75 0 1 0 0 3.5a1.75 1.75 0 1 0 0-3.5zM3 19v2h18v-2",
    cx: 12,
    cy: 12.5,
    w: 18,
    h: 17,
  },
  "barcode-scale": {
    d: "M3.5 6.5h17M12 6.5V10M7.5 10h9a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-2.5 2.5h-9a2.5 2.5 0 0 1-2.5-2.5v-6a2.5 2.5 0 0 1 2.5-2.5zM8.5 14h7M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01",
    cx: 12,
    cy: 13.75,
    w: 17,
    h: 14.5,
  },
  "utility-meter-factory": {
    d: "M7.5 3h9a2.5 2.5 0 0 1 2.5 2.5v13a2.5 2.5 0 0 1-2.5 2.5h-9a2.5 2.5 0 0 1-2.5-2.5v-13a2.5 2.5 0 0 1 2.5-2.5zM8 6.5h8v4h-8zM8.5 17a3.5 3.5 0 0 1 7 0M12 17l2-2.5",
    cx: 12,
    cy: 12,
    w: 14,
    h: 18,
  },
  "queue-ticket-number": {
    d: "M4 5h16M7 5v14l2-1.5 2 1.5 2-1.5 2 1.5 2-1.5V5M10 9.5h4M9.5 13h5",
    cx: 12,
    cy: 12,
    w: 16,
    h: 14,
  },
  "pharmacy-duty-screen": {
    d: "M5.5 4h13a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-13a2.5 2.5 0 0 1-2.5-2.5v-7a2.5 2.5 0 0 1 2.5-2.5zM12 16v4M8.5 20h7M12 7v6M9 10h6",
    cx: 12,
    cy: 12,
    w: 18,
    h: 16,
  },
  "log-chain-shield": {
    d: "M12 3l7 2.5V11c0 4.5-3 8-7 10-4-2-7-5.5-7-10V5.5zM9 10h6M9 14h6",
    cx: 12,
    cy: 12,
    w: 14,
    h: 18,
  },
} as const satisfies Record<string, Glyph>;
