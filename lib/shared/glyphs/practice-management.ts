// The practice-management engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- practice-management` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const practiceManagementGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
