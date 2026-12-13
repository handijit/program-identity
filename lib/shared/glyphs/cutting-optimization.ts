// The cutting-optimization engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- cutting-optimization` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const cuttingOptimizationGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
