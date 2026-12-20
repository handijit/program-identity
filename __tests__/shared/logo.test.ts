import { describe, expect, test } from "vitest";

import {
  programLogoMarkup,
  programLogoSvg,
  ProgramIdentityError,
} from "../../lib/index";

describe("programLogoSvg", () => {
  // The golden files are the approved template (canvas "Program logo yönleri", A+): a change in
  // them is a change of the brand and needs the owner's eye.
  test.each([
    ["full", 256, false],
    ["full-guides", 256, true],
    ["slim", 64, false],
    ["slim-small", 32, false],
    ["none", 24, false],
    ["none-tiny", 16, false],
  ])("car, %s layout, matches its golden file", async (name, size, guides) => {
    await expect(
      programLogoSvg({ glyph: "car", size, guides })
    ).toMatchFileSnapshot(`./__golden__/car-${name}.svg`);
  });

  test("draws the band and logo from 96 px, a slim band from 32 px, no band below", () => {
    const full = programLogoSvg({ glyph: "flame", size: 96 });
    expect(full).toContain(
      '<rect y="74" width="100" height="26" fill="#0631b2"/>'
    );
    expect(full).toContain('fill="#e54728"');
    const slim = programLogoSvg({ glyph: "flame", size: 95 });
    expect(slim).toContain('<rect y="86" width="100" height="14"');
    expect(slim).not.toContain("#e54728");
    const none = programLogoSvg({ glyph: "flame", size: 31 });
    expect(none).not.toContain("<rect y=");
    expect(none).not.toContain('stroke-opacity="0.22"');
    expect(programLogoSvg({ glyph: "flame", size: 32 })).toContain(
      'stroke-opacity="0.22"'
    );
  });

  test("shows the dot grid from 48 px", () => {
    expect(programLogoSvg({ glyph: "tire", size: 48 })).toContain(
      'mask="url(#hd-dotmask)"'
    );
    expect(programLogoSvg({ glyph: "tire", size: 47 })).not.toContain("mask=");
  });

  test("draws guides only on the full layout", () => {
    expect(
      programLogoSvg({ glyph: "car", size: 64, guides: true })
    ).not.toContain("stroke-dasharray");
  });

  test("names itself, escapes the label and prefixes its ids", () => {
    const svg = programLogoSvg({
      glyph: "phone",
      size: 128,
      label: 'A & "B"',
      idPrefix: "x1",
    });
    expect(svg).toContain(
      'role="img" aria-label="A &amp; &quot;B&quot;"><title>A &amp; &quot;B&quot;</title>'
    );
    expect(svg).toContain('id="x1-cobalt"');
    expect(svg).not.toContain("hd-");
    expect(programLogoSvg({ glyph: "phone", size: 128 })).toContain(
      "<title>Program logosu</title>"
    );
  });

  test.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    "refuses the size %s",
    (size) => {
      expect(() => programLogoMarkup({ glyph: "car", size })).toThrow(
        expect.objectContaining({
          name: "ProgramIdentityError",
          code: "INVALID_SIZE",
        })
      );
    }
  );

  test("refuses an id prefix that is no XML name, and an unknown glyph", () => {
    expect(() =>
      programLogoMarkup({ glyph: "car", size: 64, idPrefix: "1a" })
    ).toThrow(ProgramIdentityError);
    expect(() =>
      programLogoMarkup({ glyph: "boat" as "car", size: 64 })
    ).toThrow(expect.objectContaining({ code: "UNKNOWN_GLYPH" }));
  });
});
