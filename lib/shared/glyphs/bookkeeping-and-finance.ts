// The bookkeeping-and-finance engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- bookkeeping-and-finance` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const bookkeepingAndFinanceGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
