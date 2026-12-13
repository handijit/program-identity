// The project-and-records engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- project-and-records` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const projectAndRecordsGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
