// The membership-courses-and-dues engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- membership-courses-and-dues` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const membershipCoursesAndDuesGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
