// The shipping engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- shipping` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const shippingGlyphs = {} as const satisfies Record<string, Glyph>;
