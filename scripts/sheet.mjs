// A contact sheet of one engine's glyphs for review: each glyph in the template at 160, 32 and
// 16 px with its program id (or "unregistered"), written to <dir>/<engine>.png. It bundles the
// source on the fly into its own folder (node_modules/.cache), so it needs no build and several
// drawers can run it at once.
//
//   npm run sheet -- <engine> <dir>
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { rollup } from "rollup";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const [engine, outDir] = process.argv.slice(2);
if (engine === undefined || outDir === undefined) {
  console.error("Usage: npm run sheet -- <engine> <dir>");
  process.exit(2);
}

// The source as plain JavaScript: types stripped, extensionless imports and the package's own
// name resolved to lib/, the peers and Node left to node_modules.
const SELF = /^@handijitcom\/program-identity(?:\/(node))?$/;
const source = {
  name: "source",
  resolveId(id, importer) {
    const self = SELF.exec(id);
    if (self) return join(ROOT, "lib", `${self[1] ?? "index"}.ts`);
    if (id.startsWith(".") && importer)
      return `${resolve(dirname(importer), id)}.ts`;
    return null;
  },
  transform(code, id) {
    return id.endsWith(".ts") ? stripTypeScriptTypes(code) : null;
  },
};

const work = join(
  ROOT,
  "node_modules/.cache/program-identity",
  `sheet-${process.pid}`
);
try {
  const bundle = await rollup({
    input: {
      index: join(ROOT, "lib/index.ts"),
      node: join(ROOT, "lib/node.ts"),
    },
    external: [/^node:/, /^@resvg\//, /^@handijitcom\/ui/],
    plugins: [source],
    onwarn: () => undefined,
  });
  await bundle.write({ dir: work, format: "es" });
  // The renderer loads the brand font beside itself.
  cpSync(join(ROOT, "lib/node/fonts"), join(work, "fonts"), {
    recursive: true,
  });
  const { GLYPHS_BY_ENGINE, PROGRAMS_BY_ENGINE, programLogoMarkup } =
    await import(pathToFileURL(join(work, "index.js")).href);
  const { renderPng } = await import(pathToFileURL(join(work, "node.js")).href);

  const glyphs = GLYPHS_BY_ENGINE[engine];
  if (glyphs === undefined) throw new Error(`Unknown engine "${engine}"`);
  const owners = new Map(
    Object.entries(PROGRAMS_BY_ENGINE[engine]).map(([id, entry]) => [
      entry.glyph,
      id,
    ])
  );
  const names = Object.keys(glyphs);
  const CELL_W = 260;
  const CELL_H = 210;
  const COLUMNS = Math.max(1, Math.min(6, names.length));
  const rows = Math.max(1, Math.ceil(names.length / COLUMNS));
  let defs = "";
  let body = "";
  names.forEach((glyph, index) => {
    const x = 20 + (index % COLUMNS) * CELL_W;
    const y = 20 + Math.floor(index / COLUMNS) * CELL_H;
    for (const [size, dx, dy] of [
      [160, 0, 0],
      [32, 176, 0],
      [16, 176, 48],
    ]) {
      const tile = programLogoMarkup({
        glyph,
        size,
        idPrefix: `g${index}s${size}`,
      });
      defs += tile.defs;
      body += `<g transform="translate(${x + dx} ${y + dy}) scale(${size / 100})">${tile.body}</g>`;
    }
    const label = owners.get(glyph) ?? "unregistered";
    body += `<text x="${x}" y="${y + 184}" font-family="Archivo" font-weight="600" font-size="13" fill="#091122">${label}</text>`;
    body += `<text x="${x}" y="${y + 200}" font-family="Archivo" font-weight="600" font-size="11" fill="#515b6e">${glyph}</text>`;
  });
  const width = 40 + COLUMNS * CELL_W;
  const height = 40 + rows * CELL_H;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#ffffff"/><defs>${defs}</defs>${body}</svg>`;
  mkdirSync(outDir, { recursive: true });
  const file = resolve(outDir, `${engine}.png`);
  writeFileSync(file, renderPng(svg));
  console.log(`sheet: ${names.length} glyphs → ${file}`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
