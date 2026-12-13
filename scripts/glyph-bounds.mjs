// Fills the drawn bounds (cx, cy, w, h) of every glyph in lib/shared/glyphs/<engine>.ts from its
// `d`, measured by resvg on the 24 grid, then registers the engine's programs whose glyph is now
// drawn (scripts/sync-programs.mjs). A drawer writes only `d` and runs:
//
//   npm run glyphs -- <engine> [engine …]   (default: every engine)
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { Resvg } from "@resvg/resvg-js";

import { GLYPH_DIR, syncPrograms, writeFormatted } from "./sync-programs.mjs";

/** `{ d: "…" }`, with or without the bounds written by an earlier run. */
const ENTRY =
  /\{\s*d\s*:\s*"([^"]*)"\s*,?(?:\s*cx\s*:\s*[-\d.]+\s*,\s*cy\s*:\s*[-\d.]+\s*,\s*w\s*:\s*[-\d.]+\s*,\s*h\s*:\s*[-\d.]+\s*,?)?\s*\}/g;

const round = (value) => Number(value.toFixed(2));

/** The geometry's bounds: a hairline stroke, so open paths and dots count, and nothing more. */
export const boundsOf = (d) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path d="${d}" fill="none" stroke="#000" stroke-width="0.002"/></svg>`;
  const box = new Resvg(svg).getBBox();
  if (box === undefined) throw new Error(`Nothing drawn by "${d}"`);
  return {
    cx: round(box.x + box.width / 2),
    cy: round(box.y + box.height / 2),
    w: round(box.width),
    h: round(box.height),
    x: box.x,
    y: box.y,
  };
};

const engines = process.argv.slice(2);
const files = readdirSync(GLYPH_DIR)
  .filter((name) => name.endsWith(".ts") && name !== "all.ts")
  .filter(
    (name) => engines.length === 0 || engines.includes(name.slice(0, -3))
  );
let count = 0;
for (const file of files) {
  const path = join(GLYPH_DIR, file);
  const source = readFileSync(path, "utf8").replace(ENTRY, (_, d) => {
    const { cx, cy, w, h, x, y } = boundsOf(d);
    count += 1;
    if (x < 2.99 || y < 2.99 || x + w > 21.01 || y + h > 21.01)
      console.warn(
        `glyphs/${file}: "${d.slice(0, 32)}…" leaves the 3..21 area`
      );
    return `{ d: "${d}", cx: ${cx}, cy: ${cy}, w: ${w}, h: ${h} }`;
  });
  await writeFormatted(path, source);
}
console.log(`glyph-bounds: ${count} glyphs in ${files.length} files`);
await syncPrograms(engines);
