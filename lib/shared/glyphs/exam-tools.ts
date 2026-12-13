// The exam-tools engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- exam-tools` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const examToolsGlyphs = {} as const satisfies Record<string, Glyph>;
