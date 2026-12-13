// The ai-tools engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- ai-tools` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const aiToolsGlyphs = {} as const satisfies Record<string, Glyph>;
