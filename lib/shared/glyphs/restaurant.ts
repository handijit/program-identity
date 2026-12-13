// The restaurant engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- restaurant` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const restaurantGlyphs = {} as const satisfies Record<string, Glyph>;
