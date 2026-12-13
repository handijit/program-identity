// The sales-crm engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- sales-crm` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const salesCrmGlyphs = {} as const satisfies Record<string, Glyph>;
