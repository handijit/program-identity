import { describe, expect, test } from "vitest";

import * as pure from "../lib/index";
import * as node from "../lib/node";
import * as react from "../lib/react";

// The public surface of every entry, name for name (NPM_PACKAGE.md section 12): a name missing
// or added here is a breaking change or a new feature, never an accident.
const EXPECTED = {
  pure: [
    "BRAND",
    "BRAND_NAME",
    "GENERIC_WORDS",
    "GLYPHS",
    "GLYPHS_BY_ENGINE",
    "GLYPH_NAMES",
    "INTERNAL_GLYPHS",
    "INTERNAL_PROGRAMS",
    "LAYOUTS",
    "PROGRAMS",
    "PROGRAMS_BY_ENGINE",
    "PROGRAM_IDENTITY_TEXTS",
    "ProgramIdentityError",
    "TRAY_LAYOUT",
    "assertValidRegistry",
    "displayName",
    "escapeXml",
    "glyphOf",
    "isGlyphName",
    "layoutFor",
    "placeGlyph",
    "programId",
    "programLogoMarkup",
    "programLogoSvg",
    "resolveProgram",
    "strokeWeightFor",
    "traySvg",
  ],
  node: [
    "ICNS_TYPES",
    "ICO_SIZES",
    "PNG_SIZES",
    "SVG_SIZES",
    "TRAY_ICO_SIZES",
    "USAGE",
    "buildProgramIdentity",
    "downloadImageSvg",
    "drawnWidth",
    "icns",
    "ico",
    "macIconSvg",
    "readDeclaration",
    "renderPng",
    "runCli",
  ],
  react: ["ProgramLogo"],
};

describe("public surface", () => {
  test.each([
    ["pure", pure],
    ["node", node],
    ["react", react],
  ] as const)("the %s entry exports exactly its names", (entry, module) => {
    expect(Object.keys(module).sort()).toEqual(EXPECTED[entry]);
  });
});
