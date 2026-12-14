// The pure entry: the template, the glyph library, the names and the registry. Browser-safe.
export { BRAND } from "./shared/brand";
export {
  ProgramIdentityError,
  type ProgramIdentityErrorCode,
} from "./shared/errors";
export {
  GLYPHS,
  GLYPHS_BY_ENGINE,
  GLYPH_NAMES,
  INTERNAL_GLYPHS,
  glyphOf,
  isGlyphName,
  type Glyph,
  type GlyphName,
} from "./shared/glyphs";
export {
  LAYOUTS,
  layoutFor,
  placeGlyph,
  strokeWeightFor,
  type Layout,
  type LayoutName,
  type Placement,
} from "./shared/layout";
export {
  programLogoMarkup,
  programLogoSvg,
  type ProgramLogoMarkup,
  type ProgramLogoOptions,
} from "./shared/logo";
export {
  BRAND_NAME,
  GENERIC_WORDS,
  displayName,
  programId,
} from "./shared/names";
export {
  INTERNAL_PROGRAMS,
  PROGRAMS,
  PROGRAMS_BY_ENGINE,
  assertValidRegistry,
  resolveProgram,
  type ProgramDeclaration,
  type ProgramEntry,
  type ProgramIdentity,
  type ProgramRegistry,
} from "./shared/registry";
export { PROGRAM_IDENTITY_TEXTS } from "./shared/texts";
export { TRAY_LAYOUT, traySvg, type TraySvgOptions } from "./shared/tray";
export { escapeXml } from "./shared/xml";
