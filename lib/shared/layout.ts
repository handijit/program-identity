import type { Glyph } from "./glyphs";

/** The three layouts of the tile by pixel size (D35). */
export type LayoutName = "full" | "slim" | "none";

/** Where the band sits and the box the pictogram is sized into, in tile units (the tile is 100). */
export type Layout = {
  readonly name: LayoutName;
  readonly bandY: number;
  readonly bandH: number;
  /** The optical centre of the area above the band. */
  readonly center: number;
  readonly boxW: number;
  readonly boxH: number;
  /** The drawn area every pictogram gets, before the box caps it. */
  readonly area: number;
};

export const LAYOUTS: Readonly<Record<LayoutName, Layout>> = {
  full: {
    name: "full",
    bandY: 74,
    bandH: 26,
    center: 38,
    boxW: 40,
    boxH: 34,
    area: 820,
  },
  slim: {
    name: "slim",
    bandY: 86,
    bandH: 14,
    center: 44,
    boxW: 46,
    boxH: 40,
    area: 1050,
  },
  none: {
    name: "none",
    bandY: 100,
    bandH: 0,
    center: 50,
    boxW: 56,
    boxH: 50,
    area: 1450,
  },
};

/** The band and the logo from 96 px, a slim band from 32 px, no band below. */
export const layoutFor = (size: number): Layout =>
  size >= 96 ? LAYOUTS.full : size >= 32 ? LAYOUTS.slim : LAYOUTS.none;

/**
 * The one visual stroke weight, in tile units, every pictogram is drawn with at a size: heavier
 * as the icon gets smaller, so a line keeps about a pixel and a half at 16 px.
 */
export const strokeWeightFor = (size: number): number =>
  size >= 128 ? 3.4 : size >= 48 ? 4 : size >= 24 ? 5 : 6.5;

/** How a pictogram is placed on the tile: grid → tile scale, translation and stroke in grid units. */
export type Placement = {
  readonly scale: number;
  readonly x: number;
  readonly y: number;
  readonly stroke: number;
};

/**
 * Optical sizing: every pictogram gets the same drawn area, capped by the layout's box, and its
 * drawn centre sits on the box's centre; the stroke is divided by the scale, so every pictogram
 * shows the same weight.
 */
export const placeGlyph = (glyph: Glyph, size: number): Placement => {
  const layout = layoutFor(size);
  const scale = Math.min(
    Math.sqrt(layout.area / (glyph.w * glyph.h)),
    layout.boxW / glyph.w,
    layout.boxH / glyph.h
  );
  return {
    scale,
    x: 50 - glyph.cx * scale,
    y: layout.center - glyph.cy * scale,
    stroke: strokeWeightFor(size) / scale,
  };
};
