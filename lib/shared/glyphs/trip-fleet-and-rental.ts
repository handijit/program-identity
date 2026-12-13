// The trip-fleet-and-rental engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- trip-fleet-and-rental` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const tripFleetAndRentalGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
