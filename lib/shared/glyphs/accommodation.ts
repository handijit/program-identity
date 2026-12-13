// The accommodation engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- accommodation` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const accommodationGlyphs = {} as const satisfies Record<string, Glyph>;
