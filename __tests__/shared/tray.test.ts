import { describe, expect, test } from "vitest";

import { GLYPHS, TRAY_LAYOUT, traySvg } from "../../lib/index";

const placement = (
  svg: string
): { x: number; y: number; scale: number; stroke: number } => {
  const match =
    /translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)".*stroke-width="([\d.]+)"/.exec(
      svg
    )!;
  return {
    x: Number(match[1]),
    y: Number(match[2]),
    scale: Number(match[3]),
    stroke: Number(match[4]),
  };
};

describe("traySvg", () => {
  test("car, 16 px, matches its golden file", async () => {
    await expect(traySvg({ glyph: "car", size: 16 })).toMatchFileSnapshot(
      "./__golden__/car-tray.svg"
    );
  });

  test("the @2x image is the same drawing at 32 px", () => {
    const one = traySvg({ glyph: "flame", size: 16 });
    const two = traySvg({ glyph: "flame", size: 32 });
    expect(two).toBe(
      one.replace('width="16" height="16"', 'width="32" height="32"')
    );
  });

  test("pure black pictogram on a transparent ground, named", () => {
    const svg = traySvg({ glyph: "phone", size: 16, label: "A & B" });
    expect(svg).toContain('stroke="#000000"');
    expect(svg).not.toContain("<rect");
    expect(svg).toContain('aria-label="A &amp; B"><title>A &amp; B</title>');
    expect(traySvg({ glyph: "phone", size: 16 })).toContain(
      "<title>Program logosu</title>"
    );
  });

  test("equal drawn area capped by the 15 × 14 box, centred on 8, one stroke weight", () => {
    for (const [name, glyph] of Object.entries(GLYPHS)) {
      const place = placement(
        traySvg({ glyph: name as keyof typeof GLYPHS, size: 16 })
      );
      const w = glyph.w * place.scale;
      const h = glyph.h * place.scale;
      expect(w).toBeLessThanOrEqual(TRAY_LAYOUT.boxW + 0.01);
      expect(h).toBeLessThanOrEqual(TRAY_LAYOUT.boxH + 0.01);
      expect(Math.max(w, h)).toBeGreaterThan(12);
      expect(place.x + glyph.cx * place.scale).toBeCloseTo(8, 2);
      expect(place.y + glyph.cy * place.scale).toBeCloseTo(8, 2);
      expect(place.stroke * place.scale).toBeCloseTo(TRAY_LAYOUT.stroke, 2);
    }
    // The tire is not capped: it gets the area.
    const tire = placement(traySvg({ glyph: "tire", size: 16 }));
    expect((18 * tire.scale) ** 2).toBeCloseTo(TRAY_LAYOUT.area, 0);
  });

  test.each([0, Number.NaN])(
    "refuses the size %s, and an unknown glyph",
    (size) => {
      expect(() => traySvg({ glyph: "car", size })).toThrow(
        expect.objectContaining({ code: "INVALID_SIZE" })
      );
      expect(() => traySvg({ glyph: "boat" as "car", size: 16 })).toThrow(
        expect.objectContaining({ code: "UNKNOWN_GLYPH" })
      );
    }
  );
});
