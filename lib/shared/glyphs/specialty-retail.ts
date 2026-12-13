// The specialty-retail engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- specialty-retail` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const specialtyRetailGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
