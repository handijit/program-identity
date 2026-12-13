import { Resvg } from "@resvg/resvg-js";
import { describe, expect, test } from "vitest";

import { GLYPH_NAMES, GLYPHS, glyphOf, isGlyphName } from "../../lib/index";

describe("glyph library", () => {
  // The declared bounds feed the optical formula, so they must be the drawn geometry.
  test.each(GLYPH_NAMES)(
    "%s: declared bounds are its drawn bounds on the 24 grid",
    (name) => {
      const glyph = GLYPHS[name];
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path d="${glyph.d}" fill="none" stroke="#000" stroke-width="0.002"/></svg>`;
      const box = new Resvg(svg).getBBox()!;
      expect(box.width).toBeCloseTo(glyph.w, 1);
      expect(box.height).toBeCloseTo(glyph.h, 1);
      expect(box.x + box.width / 2).toBeCloseTo(glyph.cx, 1);
      expect(box.y + box.height / 2).toBeCloseTo(glyph.cy, 1);
      expect(box.x).toBeGreaterThanOrEqual(2.5);
      expect(box.x + box.width).toBeLessThanOrEqual(21.5);
    }
  );

  test("names", () => {
    expect(isGlyphName("car")).toBe(true);
    expect(isGlyphName("toString")).toBe(false);
    expect(isGlyphName(3)).toBe(false);
    expect(glyphOf("flame")).toBe(GLYPHS.flame);
    expect(() => glyphOf("boat")).toThrow(
      /Unknown glyph "boat" \(known: car, tire/
    );
  });
});
