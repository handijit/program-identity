/**
 * A pictogram on the 24 grid: one path drawn with a round-capped, round-joined stroke whose width
 * the template sets, and its drawn bounds (the geometry, stroke excluded) for optical sizing. The
 * bounds are written by `npm run glyphs` (scripts/glyph-bounds.mjs); a drawer writes only `d`.
 */
export type Glyph = {
  readonly d: string;
  readonly cx: number;
  readonly cy: number;
  readonly w: number;
  readonly h: number;
};
