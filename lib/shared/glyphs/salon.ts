// The salon engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- salon` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const salonGlyphs = {} as const satisfies Record<string, Glyph>;
