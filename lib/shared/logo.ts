import { BRAND } from "./brand";
import { ProgramIdentityError } from "./errors";
import { glyphOf, type GlyphName } from "./glyphs";
import { layoutFor, placeGlyph } from "./layout";
import { PROGRAM_IDENTITY_TEXTS } from "./texts";
import { escapeXml } from "./xml";

/** What `programLogoSvg` and `programLogoMarkup` draw. */
export type ProgramLogoOptions = {
  /** The program's pictogram. */
  glyph: GlyphName;
  /** The rendered size in px: it picks the layout and the stroke weight. */
  size: number;
  /** Draws the construction lines (full layout only): the pictogram's box and centres, the logo box. */
  guides?: boolean;
  /** The accessible name. Default `PROGRAM_IDENTITY_TEXTS.logoLabel`. */
  label?: string;
  /** Prefix of the gradient, pattern and clip ids, unique per page when several logos share one. */
  idPrefix?: string;
};

/** The tile in its 100-unit space, to compose into a larger SVG. */
export type ProgramLogoMarkup = { defs: string; body: string };

/** The official logo on the band: 48.69 units wide, centred on y 87 (the band's middle). */
const LOGO_WIDTH = 48.69;
const LOGO_CENTER = 87;
/** The descender of the logo's j reaches below its viewBox; the drawn height centres it. */
const LOGO_DRAWN_HEIGHT = 1121.971;

const ID_PATTERN = /^[A-Za-z][\w-]*$/;
const fixed = (value: number, digits: number): string => value.toFixed(digits);

const checkSize = (size: number): void => {
  if (!Number.isFinite(size) || size <= 0)
    throw new ProgramIdentityError(
      "INVALID_SIZE",
      `The size must be a positive number of pixels, not ${String(size)}`
    );
};

const logoMarkup = (): string => {
  const scale = LOGO_WIDTH / BRAND.logo.width;
  const x = 50 - LOGO_WIDTH / 2;
  const y = LOGO_CENTER - (LOGO_DRAWN_HEIGHT * scale) / 2;
  return (
    `<g transform="translate(${fixed(x, 3)} ${fixed(y, 3)}) scale(${fixed(scale, 7)})">` +
    `<path fill="${BRAND.accent}" d="${BRAND.logo.dot}"/>` +
    `<path fill="${BRAND.onPrimary}" d="${BRAND.logo.body}"/></g>`
  );
};

/**
 * The tile of a program at a size, in its 100-unit space (D35): the cobalt karo with its glow,
 * fading dot grid and thin white edge, the pictogram, and by size the deep cobalt band with the
 * official Han Dijit logo (96 px and up), a slim band (32–95 px) or no band with a heavier
 * pictogram (below 32 px).
 */
export const programLogoMarkup = ({
  glyph,
  size,
  guides = false,
  idPrefix = "hd",
}: Omit<ProgramLogoOptions, "label">): ProgramLogoMarkup => {
  checkSize(size);
  if (!ID_PATTERN.test(idPrefix))
    throw new ProgramIdentityError(
      "INVALID_ID",
      `The id prefix must start with a letter and hold letters, digits, "_" or "-": "${idPrefix}"`
    );
  const pictogram = glyphOf(glyph);
  const layout = layoutFor(size);
  const place = placeGlyph(pictogram, size);
  const id = (name: string): string => `${idPrefix}-${name}`;
  const white = BRAND.onPrimary;
  const [from, hold, to] = BRAND.surface.gradient;

  const defs = [
    `<linearGradient id="${id("cobalt")}" x1="0" y1="0" x2="1" y2="1">`,
    `<stop offset="${from!.offset}" stop-color="${from!.color}"/>`,
    `<stop offset="${hold!.offset}" stop-color="${hold!.color}"/>`,
    `<stop offset="${to!.offset}" stop-color="${to!.color}"/></linearGradient>`,
    `<radialGradient id="${id("glow")}" cx="0.22" cy="0.1" r="0.8">`,
    `<stop offset="0" stop-color="${white}" stop-opacity="0.16"/>`,
    `<stop offset="1" stop-color="${white}" stop-opacity="0"/></radialGradient>`,
    `<pattern id="${id("dots")}" width="6.25" height="6.25" patternUnits="userSpaceOnUse">`,
    `<circle cx="3.125" cy="3.125" r="0.5" fill="${white}" fill-opacity="0.2"/></pattern>`,
    `<linearGradient id="${id("fade")}" x1="0" y1="0" x2="0" y2="1">`,
    `<stop offset="0" stop-color="${white}"/>`,
    `<stop offset="0.62" stop-color="${white}" stop-opacity="0"/></linearGradient>`,
    `<mask id="${id("dotmask")}"><rect width="100" height="100" fill="url(#${id("fade")})"/></mask>`,
    `<clipPath id="${id("clip")}"><rect width="100" height="100" rx="27.6"/></clipPath>`,
  ].join("");

  const dots = size >= 48;
  const band = layout.name !== "none";
  const body = [
    `<g clip-path="url(#${id("clip")})">`,
    `<rect width="100" height="100" fill="url(#${id("cobalt")})"/>`,
    `<rect width="100" height="100" fill="url(#${id("glow")})"/>`,
    dots
      ? `<rect width="100" height="100" fill="url(#${id("dots")})" mask="url(#${id("dotmask")})"/>`
      : "",
    band
      ? `<rect y="${layout.bandY}" width="100" height="${layout.bandH}" fill="${BRAND.deep}"/>` +
        `<rect y="${layout.bandY}" width="100" height="0.6" fill="${BRAND.surface.line.color}" fill-opacity="${BRAND.surface.line.alpha}"/>`
      : "",
    `</g>`,
    size >= 32
      ? `<rect x="0.4" y="0.4" width="99.2" height="99.2" rx="27.2" fill="none" stroke="${white}" stroke-opacity="0.22" stroke-width="0.8"/>`
      : "",
    `<g transform="translate(${fixed(place.x, 3)} ${fixed(place.y, 3)}) scale(${fixed(place.scale, 4)})" fill="none" stroke="${white}" stroke-width="${fixed(place.stroke, 3)}" stroke-linecap="round" stroke-linejoin="round"><path d="${pictogram.d}"/></g>`,
    layout.name === "full" ? logoMarkup() : "",
    guides && layout.name === "full"
      ? guideMarkup(layout.center, layout.boxW, layout.boxH)
      : "",
  ].join("");
  return { defs, body };
};

const guideMarkup = (center: number, boxW: number, boxH: number): string =>
  [
    `<g fill="none" stroke="#ffffff" stroke-width="0.35">`,
    `<line x1="50" y1="0" x2="50" y2="100" stroke-opacity="0.7" stroke-dasharray="1.2 1.2"/>`,
    `<line x1="0" y1="${center}" x2="100" y2="${center}" stroke-opacity="0.7" stroke-dasharray="1.2 1.2"/>`,
    `<rect x="${50 - boxW / 2}" y="${center - boxH / 2}" width="${boxW}" height="${boxH}" stroke-opacity="0.9"/>`,
    `<line x1="0" y1="${LOGO_CENTER}" x2="100" y2="${LOGO_CENTER}" stroke-opacity="0.7" stroke-dasharray="1.2 1.2"/>`,
    `<rect x="25.66" y="82.45" width="${LOGO_WIDTH}" height="9.1" stroke-opacity="0.9"/>`,
    `<rect x="8" y="8" width="84" height="84" rx="20" stroke-opacity="0.45" stroke-dasharray="0.6 1"/>`,
    `</g>`,
  ].join("");

/**
 * A program's logo at a size as a standalone SVG document (`size` × `size` px, a 100-unit
 * viewBox), with `role="img"` and the label as its accessible name and title.
 */
export const programLogoSvg = (options: ProgramLogoOptions): string => {
  const { defs, body } = programLogoMarkup(options);
  const label = escapeXml(options.label ?? PROGRAM_IDENTITY_TEXTS.logoLabel);
  const size = options.size;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${label}">` +
    `<title>${label}</title><defs>${defs}</defs>${body}</svg>`
  );
};
