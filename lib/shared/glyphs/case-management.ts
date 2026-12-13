// The case-management engine's pictograms (see STYLE.md). Write `d` only; `npm run glyphs
// -- case-management` fills the bounds and registers the programs whose glyph is drawn.
import type { Glyph } from "../glyph";

export const caseManagementGlyphs = {} as const satisfies Record<string, Glyph>;
