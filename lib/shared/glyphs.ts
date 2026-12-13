import { ProgramIdentityError } from "./errors";
import type { Glyph } from "./glyph";
import { GLYPHS } from "./glyphs/all";

export type { Glyph } from "./glyph";
export { GLYPHS, GLYPHS_BY_ENGINE } from "./glyphs/all";

// Han Dijit's sector pictograms, one file per engine in ./glyphs, drawn in one stroke system
// (./glyphs/STYLE.md) for this template, not taken from an icon set.

/** The name of a pictogram in the library. */
export type GlyphName = keyof typeof GLYPHS;

/** The library's pictogram names, engine by engine. */
export const GLYPH_NAMES = Object.keys(GLYPHS) as readonly GlyphName[];

/** Whether a value names a pictogram of the library. */
export const isGlyphName = (value: unknown): value is GlyphName =>
  typeof value === "string" && Object.hasOwn(GLYPHS, value);

/** The pictogram of a name; an unknown name is refused with `UNKNOWN_GLYPH`. */
export const glyphOf = (name: string): Glyph => {
  if (!isGlyphName(name))
    throw new ProgramIdentityError("UNKNOWN_GLYPH", `Unknown glyph "${name}"`);
  return GLYPHS[name];
};
