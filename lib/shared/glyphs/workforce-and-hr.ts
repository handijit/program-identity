// The workforce-and-hr engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- workforce-and-hr` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const workforceAndHrGlyphs = {} as const satisfies Record<string, Glyph>;
