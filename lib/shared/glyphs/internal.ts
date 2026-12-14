// Han Dijit's own development programs (not products, never in the store): the desktop template
// and its reference. Hand-written, outside the catalogue sync.
import type { Glyph } from "../glyph";

export const internalGlyphs = {
  // desktop-app-template: a program window, its side menu and two lines of content.
  "program-frame": {
    d: "M6 5h12a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 6 5zM9.5 5v14M13 9.5h4M13 13.5h4",
    cx: 12,
    cy: 12,
    w: 17,
    h: 14,
  },
  // desktop-app-reference: a page with a bookmark ribbon and a line, the reference to look up.
  "bookmarked-page": {
    d: "M7 3.5h10a2.5 2.5 0 0 1 2.5 2.5v12a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18V6A2.5 2.5 0 0 1 7 3.5zM9.5 3.5V11l2.5-2 2.5 2V3.5M8.5 15.5h7",
    cx: 12,
    cy: 12,
    w: 15,
    h: 17,
  },
} as const satisfies Readonly<Record<string, Glyph>>;
