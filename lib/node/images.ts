import {
  BRAND,
  escapeXml,
  programLogoMarkup,
  type GlyphName,
} from "@handijitcom/program-identity";

/** macOS draws an app icon inside 824 of 1024 px (Apple's icon grid); the rest stays clear. */
const MAC_TILE = 824 / 1024;

/** The program tile drawn at `tile` px, placed at (x, y) in a larger SVG. */
const placedTile = (
  glyph: GlyphName,
  tile: number,
  x: number,
  y: number,
  idPrefix: string
): { defs: string; body: string } => {
  const { defs, body } = programLogoMarkup({ glyph, size: tile, idPrefix });
  return {
    defs,
    body: `<g transform="translate(${x} ${y}) scale(${tile / 100})">${body}</g>`,
  };
};

const document = (
  width: number,
  height: number,
  defs: string,
  body: string
): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${defs}</defs>${body}</svg>`;

/** A macOS icon entry: the tile on Apple's grid, its layout picked by the tile's own pixel size. */
export const macIconSvg = (glyph: GlyphName, size: number): string => {
  const tile = size * MAC_TILE;
  const offset = (size - tile) / 2;
  const { defs, body } = placedTile(glyph, tile, offset, offset, "hd");
  return document(size, size, defs, body);
};

export const DOWNLOAD_WIDTH = 1200;
export const DOWNLOAD_HEIGHT = 630;
const TILE = 232;
const GAP = 56;
const NAME_SIZE = 64;
/** Archivo's cap height in em: the name's block is the height of its capitals. */
const CAP_HEIGHT = 0.72;
const MAX_NAME_WIDTH = 1040;

/** The program's name in Archivo, centred on the image at a baseline. */
export const nameText = (
  displayName: string,
  size: number,
  baseline: number
): string =>
  `<text x="${DOWNLOAD_WIDTH / 2}" y="${baseline}" text-anchor="middle" font-family="${BRAND.display.family}" font-weight="${BRAND.display.weight}" font-size="${size}" letter-spacing="${(BRAND.display.tracking * size).toFixed(2)}" fill="${BRAND.onPrimary}">${escapeXml(displayName)}</text>`;

/**
 * The download page image, 1200 × 630, on the brand surface (the website's cobalt gradient, glow
 * and fading dot grid): the program's logo above its display name. `measure` gives the drawn width
 * of an SVG, so a long name is set smaller to stay within 1040 px.
 */
export const downloadImageSvg = (
  glyph: GlyphName,
  displayName: string,
  measure: (svg: string) => number
): string => {
  const W = DOWNLOAD_WIDTH;
  const H = DOWNLOAD_HEIGHT;
  const width = measure(
    document(W, H, "", nameText(displayName, NAME_SIZE, H / 2))
  );
  const size =
    width > MAX_NAME_WIDTH ? (NAME_SIZE * MAX_NAME_WIDTH) / width : NAME_SIZE;
  const top = (H - (TILE + GAP + NAME_SIZE * CAP_HEIGHT)) / 2;
  const tile = placedTile(glyph, TILE, (W - TILE) / 2, top, "tile");
  const surface = BRAND.surface;
  const stops = surface.gradient
    .map((stop) => `<stop offset="${stop.offset}" stop-color="${stop.color}"/>`)
    .join("");
  const defs = [
    `<linearGradient id="surface" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient>`,
    `<radialGradient id="glow" cx="0.1" cy="0.05" r="0.7"><stop offset="0" stop-color="${surface.glow.color}" stop-opacity="${surface.glow.alpha}"/><stop offset="1" stop-color="${surface.glow.color}" stop-opacity="0"/></radialGradient>`,
    `<pattern id="dots" width="${surface.dots.cell}" height="${surface.dots.cell}" patternUnits="userSpaceOnUse"><circle cx="${surface.dots.cell / 2}" cy="${surface.dots.cell / 2}" r="${surface.dots.radius}" fill="${surface.dots.color}" fill-opacity="${surface.dots.alpha}"/></pattern>`,
    `<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="0.7" stop-color="#ffffff" stop-opacity="0"/></linearGradient>`,
    `<mask id="dotmask"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>`,
    tile.defs,
  ].join("");
  const body = [
    `<rect width="${W}" height="${H}" fill="url(#surface)"/>`,
    `<rect width="${W}" height="${H}" fill="url(#glow)"/>`,
    `<rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#dotmask)"/>`,
    tile.body,
    nameText(
      displayName,
      Number(size.toFixed(2)),
      top + TILE + GAP + NAME_SIZE * CAP_HEIGHT
    ),
  ].join("");
  return document(W, H, defs, body);
};
