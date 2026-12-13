import { ProgramIdentityError } from "./errors";
import { glyphOf, type GlyphName } from "./glyphs";
import { PROGRAM_IDENTITY_TEXTS } from "./texts";
import { escapeXml } from "./xml";

/**
 * The macOS menu-bar (tray) icon on its 16 grid: the pictogram alone, sized by equal drawn area
 * capped by a 15 × 14 box and centred on (8, 8), so it fills the menu bar's 16 pt like a system
 * icon. One stroke for every glyph, heavy enough to read at 16 px; the @2x image is the same
 * drawing at 32 px.
 */
export const TRAY_LAYOUT = {
  grid: 16,
  center: 8,
  boxW: 15,
  boxH: 14,
  area: 150,
  stroke: 1.5,
} as const;

/** What `traySvg` draws. */
export type TraySvgOptions = {
  glyph: GlyphName;
  /** The rendered size in px: 16 for the image, 32 for its @2x. */
  size: number;
  /** The accessible name. Default `PROGRAM_IDENTITY_TEXTS.logoLabel`. */
  label?: string;
};

/**
 * The tray icon as an SVG document: the pictogram in pure black on a transparent ground, as macOS
 * wants a template image (it recolours it for light and dark menu bars).
 */
export const traySvg = ({ glyph, size, label }: TraySvgOptions): string => {
  if (!Number.isFinite(size) || size <= 0)
    throw new ProgramIdentityError(
      "INVALID_SIZE",
      `The size must be a positive number of pixels, not ${String(size)}`
    );
  const pictogram = glyphOf(glyph);
  const { grid, center, boxW, boxH, area, stroke } = TRAY_LAYOUT;
  const scale = Math.min(
    Math.sqrt(area / (pictogram.w * pictogram.h)),
    boxW / pictogram.w,
    boxH / pictogram.h
  );
  const x = center - pictogram.cx * scale;
  const y = center - pictogram.cy * scale;
  const name = escapeXml(label ?? PROGRAM_IDENTITY_TEXTS.logoLabel);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${grid} ${grid}" role="img" aria-label="${name}">` +
    `<title>${name}</title>` +
    `<g transform="translate(${x.toFixed(3)} ${y.toFixed(3)}) scale(${scale.toFixed(4)})" fill="none" stroke="#000000" stroke-width="${(stroke / scale).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round"><path d="${pictogram.d}"/></g></svg>`
  );
};
