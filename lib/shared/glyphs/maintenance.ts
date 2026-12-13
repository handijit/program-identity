// The maintenance engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- maintenance` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const maintenanceGlyphs = {} as const satisfies Record<string, Glyph>;
