// The manufacturing-and-erp engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- manufacturing-and-erp` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const manufacturingAndErpGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
