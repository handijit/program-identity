import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, describe, expect, test } from "vitest";

import {
  ICNS_TYPES,
  ICO_SIZES,
  PNG_SIZES,
  readDeclaration,
  runCli,
  USAGE,
} from "../../lib/node";
import { icnsElements, icoEntries, pngSize } from "../support/png";

const dirs: string[] = [];
afterEach(() => {
  for (const dir of dirs.splice(0))
    rmSync(dir, { recursive: true, force: true });
});

const program = (
  manifest: unknown
): {
  cwd: string;
  out: string[];
  err: string[];
  run: (...args: string[]) => number;
} => {
  const cwd = mkdtempSync(join(tmpdir(), "program-identity-"));
  dirs.push(cwd);
  writeFileSync(
    join(cwd, "package.json"),
    typeof manifest === "string" ? manifest : JSON.stringify(manifest)
  );
  const out: string[] = [];
  const err: string[] = [];
  return {
    cwd,
    out,
    err,
    run: (...args) =>
      runCli(args, {
        cwd,
        log: (line) => out.push(line),
        error: (line) => err.push(line),
      }),
  };
};

const OTO = {
  name: "x",
  handijitProgram: { name: "Oto Servis Takip Programı", glyph: "car" },
};

describe("handijit-program-identity build", () => {
  test("writes the whole set, named by the program's id", () => {
    const p = program(OTO);
    expect(p.run("build", "--out", "icons")).toBe(0);
    const dir = join(p.cwd, "icons");
    expect(p.out).toEqual([
      `Han Dijit Oto Servis (oto-servis, car): 18 files in ${dir}`,
    ]);
    const read = (file: string): Buffer => readFileSync(join(dir, file));

    expect(pngSize(read("oto-servis.png"))).toEqual({
      width: 1024,
      height: 1024,
    });
    for (const size of PNG_SIZES)
      expect(pngSize(read(`png/oto-servis-${size}.png`))).toEqual({
        width: size,
        height: size,
      });

    const icoData = read("oto-servis.ico");
    const entries = icoEntries(icoData);
    expect(entries.map((entry) => entry.size)).toEqual(
      ICO_SIZES.map((size) => size % 256)
    );
    entries.forEach((entry, index) => {
      const png = icoData.subarray(entry.offset, entry.offset + entry.length);
      expect(pngSize(png).width).toBe(ICO_SIZES[index]);
    });

    const elements = icnsElements(read("oto-servis.icns"));
    expect(
      elements.map((element) => [element.type, pngSize(element.png).width])
    ).toEqual(ICNS_TYPES.map(([type, size]) => [type, size]));

    for (const layout of ["full", "slim", "none", "logo"])
      expect(read(`svg/oto-servis-${layout}.svg`).toString()).toMatch(
        /^<svg [^>]*aria-label="Han Dijit Oto Servis logosu"/
      );
    expect(read("svg/oto-servis-none.svg").toString()).not.toContain(
      'height="26"'
    );
    expect(pngSize(read("download/oto-servis-1200x630.png"))).toEqual({
      width: 1200,
      height: 630,
    });
    expect(pngSize(read("download/oto-servis-2400x1260.png"))).toEqual({
      width: 2400,
      height: 1260,
    });

    // macOS's own tool must read the icns.
    if (process.platform === "darwin") {
      const iconset = join(p.cwd, "check.iconset");
      execFileSync("iconutil", [
        "-c",
        "iconset",
        join(dir, "oto-servis.icns"),
        "-o",
        iconset,
      ]);
      expect(readdirSync(iconset)).toContain("icon_512x512@2x.png");
    }
  }, 120_000);

  test("writes into build by default", () => {
    const p = program({
      handijitProgram: { name: "Kombi Servis Takip Programı", glyph: "flame" },
    });
    expect(p.run("build")).toBe(0);
    expect(existsSync(join(p.cwd, "build", "kombi-servis.icns"))).toBe(true);
  }, 120_000);

  test("refuses a glyph another program owns, and a package without a program", () => {
    const taken = program({
      handijitProgram: { name: "Oto Galeri Takip Programı", glyph: "car" },
    });
    expect(taken.run("build")).toBe(1);
    expect(taken.err[0]).toMatch(
      /^GLYPH_TAKEN: The glyph "car" belongs to "oto-servis"/
    );
    expect(existsSync(join(taken.cwd, "build"))).toBe(false);
    for (const manifest of [{}, { handijitProgram: null }]) {
      const missing = program(manifest);
      expect(missing.run("build")).toBe(1);
      expect(missing.err[0]).toMatch(/^NO_PROGRAM: /);
    }
  });

  test("help and usage", () => {
    const p = program(OTO);
    expect(p.run("--help")).toBe(0);
    expect(p.out).toEqual([USAGE]);
    expect(p.run()).toBe(2);
    expect(p.run("make")).toBe(2);
    expect(p.run("build", "--colour")).toBe(2);
    expect(p.err[2]).toMatch(/Unknown option '--colour'/);
  });

  test("lets an unexpected failure through", () => {
    const p = program("{ not json");
    expect(() => p.run("build")).toThrow(SyntaxError);
    expect(() => readDeclaration(join(p.cwd, "missing.json"))).toThrow(
      /ENOENT/
    );
  });
});
