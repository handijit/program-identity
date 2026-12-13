// The device-integration engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- device-integration` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const deviceIntegrationGlyphs = {} as const satisfies Record<
  string,
  Glyph
>;
