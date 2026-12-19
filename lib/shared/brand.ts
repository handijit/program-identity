import {
  effectValues,
  fonts,
  fontWeights,
  logos,
  themes,
  typography,
} from "@handijitcom/ui/design";

// Every colour, the logo and the font come from @handijitcom/ui/design, the single source of the
// Han Dijit identity (program-docs ORTAK.md section 15). Only the template's geometry and the
// opacities of its white drawing are this package's own.
const light = themes.light;
const surface = effectValues.light.brandSurface;

export const BRAND = {
  /** The cobalt of the tile and the program page image (cobalt 600). */
  primary: light.primary,
  /** The band and the end of the surface gradient (cobalt 800). */
  deep: light["brand-surface-deep"],
  /** The white drawing: pictogram, logo, edge, dots, glow. */
  onPrimary: light["on-primary"],
  /** The coral dot of the Han Dijit mark. */
  accent: light.accent,
  /** The website's cobalt surface: its diagonal gradient, hairline, glow and dot grid. */
  surface,
  /** The official horizontal Han Dijit logo (body and dot paths). */
  logo: logos.horizontal,
  /** The display family (Archivo), its weight and tracking for the program's name. */
  display: {
    family: fonts.display.split(",")[0]!.trim(),
    weight: fontWeights.semibold,
    tracking: typography.h1.letterSpacing,
  },
} as const;
