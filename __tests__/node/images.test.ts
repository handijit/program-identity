import { describe, expect, test } from "vitest";

import {
  downloadImageSvg,
  drawnWidth,
  macIconSvg,
  renderPng,
} from "../../lib/node";
import { pngSize } from "../support/png";

describe("images", () => {
  test("the mac icon draws the tile in 824 of 1024 px, its layout by the tile's size", () => {
    const big = macIconSvg("car", 1024);
    expect(big).toContain('<g transform="translate(100 100) scale(8.24)">');
    expect(big).toContain("#fb6041");
    // 16 px → a 12.9 px tile: no band.
    expect(macIconSvg("car", 16)).not.toContain('<rect y="86"');
    expect(macIconSvg("car", 64)).toContain('<rect y="86"');
  });

  test("the program page image: logo above the display name, a long name set smaller", () => {
    const short = downloadImageSvg("car", "Han Dijit Oto Servis", drawnWidth);
    expect(short).toContain('font-size="64"');
    expect(short).toContain(">Han Dijit Oto Servis</text>");
    const long = downloadImageSvg("car", "Han Dijit A & B", () => 2080);
    expect(long).toContain('font-size="32"');
    expect(long).toContain(">Han Dijit A &amp; B</text>");
  });

  test("measures text with the bundled Archivo, and renders at a width", () => {
    const text = (content: string): string =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="100"><text x="0" y="80" font-family="Archivo" font-weight="600" font-size="64">${content}</text></svg>`;
    const narrow = drawnWidth(text("İı"));
    expect(narrow).toBeGreaterThan(10);
    expect(drawnWidth(text("Han Dijit Beyaz Eşya Servis"))).toBeGreaterThan(
      narrow * 5
    );
    expect(
      drawnWidth(
        '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>'
      )
    ).toBe(0);
    expect(pngSize(renderPng(text("a"), 500))).toEqual({
      width: 500,
      height: 25,
    });
  }, 30_000);
});
