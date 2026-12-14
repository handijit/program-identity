import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { Resvg } from "@resvg/resvg-js";
import { describe, expect, test } from "vitest";

import {
  GLYPH_NAMES,
  GLYPHS,
  GLYPHS_BY_ENGINE,
  glyphOf,
  INTERNAL_GLYPHS,
  INTERNAL_PROGRAMS,
  isGlyphName,
  PROGRAMS,
  PROGRAMS_BY_ENGINE,
  resolveProgram,
} from "../../lib/index";

/** The drawn geometry's box on the 24 grid, as scripts/glyph-bounds.mjs measures it. */
const drawnBox = (
  d: string
): { x: number; y: number; width: number; height: number } =>
  new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path d="${d}" fill="none" stroke="#000" stroke-width="0.002"/></svg>`
  ).getBBox()!;

describe("glyph library", () => {
  // The declared bounds feed the optical formula, so they must be the drawn geometry: a mismatch
  // means `npm run glyphs -- <engine>` was not run after editing a `d`.
  test.each(GLYPH_NAMES)(
    "%s: declared bounds are its drawn bounds, within 3..21",
    (name) => {
      const glyph = GLYPHS[name];
      const box = drawnBox(glyph.d);
      expect(box.width).toBeCloseTo(glyph.w, 1);
      expect(box.height).toBeCloseTo(glyph.h, 1);
      expect(box.x + box.width / 2).toBeCloseTo(glyph.cx, 1);
      expect(box.y + box.height / 2).toBeCloseTo(glyph.cy, 1);
      expect(box.x).toBeGreaterThanOrEqual(2.99);
      expect(box.y).toBeGreaterThanOrEqual(2.99);
      expect(box.x + box.width).toBeLessThanOrEqual(21.01);
      expect(box.y + box.height).toBeLessThanOrEqual(21.01);
    }
  );

  test("a glyph is defined in one engine file only", () => {
    const names = Object.values(GLYPHS_BY_ENGINE).flatMap((glyphs) =>
      Object.keys(glyphs)
    );
    expect(names.length).toBe(new Set(names).size);
    const internal = Object.keys(INTERNAL_GLYPHS);
    expect(names.some((name) => internal.includes(name))).toBe(false);
    expect(names.length + internal.length).toBe(GLYPH_NAMES.length);
  });

  test("the development programs own the internal glyphs, outside the catalogue", () => {
    expect(
      Object.values(INTERNAL_PROGRAMS)
        .map((entry) => entry.glyph as string)
        .sort()
    ).toEqual(Object.keys(INTERNAL_GLYPHS).sort());
    for (const id of Object.keys(INTERNAL_PROGRAMS))
      expect(Object.hasOwn(PROGRAMS, id)).toBe(false);
    expect(
      resolveProgram({ name: "Şablon Programı", glyph: "program-frame" })
    ).toEqual({
      id: "sablon",
      name: "Şablon Programı",
      displayName: "Han Dijit Şablon",
      glyph: "program-frame",
    });
    expect(() =>
      resolveProgram({ name: "Başka Program", glyph: "program-frame" })
    ).toThrow(/belongs to "sablon"/);
  });

  test("every glyph belongs to a registered program of its engine, and every program's glyph exists once", () => {
    for (const [engine, glyphs] of Object.entries(GLYPHS_BY_ENGINE)) {
      const used = Object.values(
        PROGRAMS_BY_ENGINE[engine as keyof typeof PROGRAMS_BY_ENGINE]
      ).map((entry) => entry.glyph as string);
      // An unregistered glyph is a typo in its name or a forgotten `npm run glyphs -- <engine>`.
      expect(Object.keys(glyphs).sort(), engine).toEqual([...used].sort());
    }
    const glyphs = Object.values(PROGRAMS).map((entry) => entry.glyph);
    expect(glyphs.length).toBe(new Set(glyphs).size);
    for (const glyph of glyphs) expect(isGlyphName(glyph)).toBe(true);
  });

  test("names", () => {
    expect(isGlyphName("car")).toBe(true);
    expect(isGlyphName("toString")).toBe(false);
    expect(isGlyphName(3)).toBe(false);
    expect(glyphOf("flame")).toBe(GLYPHS.flame);
    expect(() => glyphOf("boat")).toThrow('Unknown glyph "boat"');
  });
});

// The registry is generated from program-docs (scripts/sync-programs.mjs); where program-docs is
// checked out beside this repository, the generated files must match it.
const DOCS = join(import.meta.dirname, "../../../program-docs/programlar");
describe.runIf(existsSync(DOCS))("registry against program-docs", () => {
  test("every registered program is in program-docs with its name, engine and glyph", () => {
    const records = new Map<
      string,
      { id: string; name: string; engine: string; glyph: string }
    >();
    for (const file of readdirSync(DOCS).filter((name) =>
      name.endsWith(".json")
    ))
      for (const record of JSON.parse(
        readFileSync(join(DOCS, file), "utf8")
      ) as {
        id: string;
        name: string;
        engine: string;
        glyph: string;
      }[])
        records.set(record.id, record);
    expect(Object.keys(PROGRAMS_BY_ENGINE).sort()).toEqual(
      [...new Set([...records.values()].map((record) => record.engine))].sort()
    );
    for (const [engine, programs] of Object.entries(PROGRAMS_BY_ENGINE))
      for (const [id, entry] of Object.entries(programs))
        expect(records.get(id), id).toEqual(
          expect.objectContaining({ ...entry, engine })
        );
    // A drawn glyph always has its program registered.
    for (const record of records.values())
      if (isGlyphName(record.glyph))
        expect(PROGRAMS, record.id).toHaveProperty([record.id]);
  });
});
