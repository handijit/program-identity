import { describe, expect, test } from "vitest";

import {
  assertValidRegistry,
  PROGRAMS,
  PROGRAMS_BY_ENGINE,
  resolveProgram,
} from "../../lib/index";

const code = (code: string): unknown => expect.objectContaining({ code });

describe("registry", () => {
  test("the registered programs are valid: keyed by their ids, one glyph each", () => {
    expect(() => assertValidRegistry(PROGRAMS)).not.toThrow();
    for (const id of ["oto-servis", "lastik-oteli", "klima-servis"])
      expect(PROGRAMS).toHaveProperty([id]);
    const ids = Object.values(PROGRAMS_BY_ENGINE).flatMap((programs) =>
      Object.keys(programs)
    );
    expect(ids.length).toBe(new Set(ids).size);
    expect(ids.length).toBe(Object.keys(PROGRAMS).length);
  });

  test("refuses two programs sharing a glyph", () => {
    expect(() =>
      assertValidRegistry({
        "oto-servis": { name: "Oto Servis Takip Programı", glyph: "car" },
        "oto-galeri": { name: "Oto Galeri Takip Programı", glyph: "car" },
      })
    ).toThrow(code("GLYPH_TAKEN"));
  });

  test("refuses a key that is not the program's id, and an unknown glyph", () => {
    expect(() =>
      assertValidRegistry({
        oto: { name: "Oto Servis Takip Programı", glyph: "car" },
      })
    ).toThrow(code("INVALID_NAME"));
    expect(() =>
      assertValidRegistry({
        "oto-servis": { name: "Oto Servis", glyph: "boat" as "car" },
      })
    ).toThrow(code("UNKNOWN_GLYPH"));
  });

  test("resolves a registered program", () => {
    expect(
      resolveProgram({
        name: " Oto  Servis Takip Programı",
        glyph: "car",
        id: "oto-servis",
      })
    ).toEqual({
      id: "oto-servis",
      name: "Oto Servis Takip Programı",
      displayName: "Han Dijit Oto Servis",
      glyph: "car",
    });
  });

  test("refuses another program's glyph, a changed glyph, a wrong id and an unknown glyph", () => {
    expect(() =>
      resolveProgram({ name: "Oto Galeri Takip Programı", glyph: "car" })
    ).toThrow(code("GLYPH_TAKEN"));
    expect(() =>
      resolveProgram({ name: "Oto Servis Takip Programı", glyph: "tire" })
    ).toThrow(code("GLYPH_MISMATCH"));
    expect(() =>
      resolveProgram({
        name: "Oto Servis Takip Programı",
        glyph: "car",
        id: "oto-servis-takip-programi",
      })
    ).toThrow(code("INVALID_NAME"));
    expect(() =>
      resolveProgram({ name: "Oto Servis Takip Programı", glyph: "boat" })
    ).toThrow(code("UNKNOWN_GLYPH"));
  });

  test("lets a program not registered yet through with a free glyph", () => {
    expect(
      resolveProgram({ name: "Oto Galeri Takip Programı", glyph: "car" }, {})
    ).toMatchObject({
      id: "oto-galeri",
      glyph: "car",
    });
  });
});
