// The business-intelligence engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- business-intelligence` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const businessIntelligenceGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
