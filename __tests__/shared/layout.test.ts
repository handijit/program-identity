import { describe, expect, test } from "vitest";

import {
  GLYPHS,
  LAYOUTS,
  layoutFor,
  placeGlyph,
  strokeWeightFor,
} from "../../lib/index";

describe("optical sizing", () => {
  test.each([
    [1024, "full"],
    [96, "full"],
    [95, "slim"],
    [32, "slim"],
    [31, "none"],
    [16, "none"],
  ])("%i px uses the %s layout", (size, name) => {
    expect(layoutFor(size).name).toBe(name);
  });

  test.each([
    [256, 3.4],
    [128, 3.4],
    [127, 4],
    [48, 4],
    [47, 5],
    [24, 5],
    [23, 6.5],
  ])("%i px draws with a visual stroke of %f", (size, weight) => {
    expect(strokeWeightFor(size)).toBe(weight);
  });

  test("gives every pictogram the layout's drawn area unless its box caps it", () => {
    for (const size of [256, 64, 16]) {
      const layout = layoutFor(size);
      for (const glyph of Object.values(GLYPHS)) {
        const { scale } = placeGlyph(glyph, size);
        const w = glyph.w * scale;
        const h = glyph.h * scale;
        expect(w).toBeLessThanOrEqual(layout.boxW + 1e-9);
        expect(h).toBeLessThanOrEqual(layout.boxH + 1e-9);
        const capped =
          Math.abs(w - layout.boxW) < 1e-9 || Math.abs(h - layout.boxH) < 1e-9;
        if (!capped) expect(w * h).toBeCloseTo(layout.area, 9);
      }
    }
  });

  test("the car (approved design): area 820 at full, centred on x 50 and y 38", () => {
    const place = placeGlyph(GLYPHS.car, 256);
    expect(place.scale).toBeCloseTo(Math.sqrt(820 / (17 * 10.5)), 12);
    expect(place.x + GLYPHS.car.cx * place.scale).toBeCloseTo(50, 12);
    expect(place.y + GLYPHS.car.cy * place.scale).toBeCloseTo(
      LAYOUTS.full.center,
      12
    );
  });

  test("the phone is capped by the box height", () => {
    expect(placeGlyph(GLYPHS.phone, 256).scale).toBeCloseTo(34 / 18, 12);
  });

  test("one visual stroke weight: stroke in grid units × scale is the same for every glyph", () => {
    for (const glyph of Object.values(GLYPHS)) {
      const { scale, stroke } = placeGlyph(glyph, 64);
      expect(stroke * scale).toBeCloseTo(4, 12);
    }
  });
});
