// The agriculture engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- agriculture` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const agricultureGlyphs = {} as const satisfies Record<string, Glyph>;
