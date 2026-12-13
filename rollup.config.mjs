import { cpSync } from "node:fs";

import typescript from "@rollup/plugin-typescript";
import { dts } from "rollup-plugin-dts";

// One build per entry and no chunk shared between them (section 21). An entry that needs another
// reaches it by the published name, so a program that loads several has one copy of the template.
const ENTRIES = [
  { name: "index", isClient: false, types: true },
  // The component: a client module for React Server Components bundlers.
  { name: "react", isClient: true, types: true },
  { name: "node", isClient: false, types: true },
];

// The peers, the renderer, Node's own modules and this package's entries are never bundled.
const external = [/^node:/, /^react($|\/)/, /^@resvg\//, /^@handijitcom\//];

// TypeScript alone downlevels to the tsconfig target; no Babel anywhere.
const ts = () =>
  typescript({ tsconfig: "./tsconfig.json", noEmitOnError: true });

// The brand font (and its licence) sits beside the node entry, which loads it by a relative URL.
const copyFonts = () => ({
  name: "copy-fonts",
  writeBundle() {
    cpSync("./lib/node/fonts", "./build/fonts", { recursive: true });
  },
});

export default [
  ...ENTRIES.flatMap(({ name, isClient }) => {
    const input = `./lib/${name}.ts`;
    // Rollup drops module-level directives, so the boundary is written on the output files.
    const banner = isClient ? '"use client";' : undefined;
    return [
      {
        input,
        external,
        output: [
          {
            file: `./build/${name}.mjs`,
            format: "es",
            sourcemap: true,
            banner,
          },
          {
            file: `./build/${name}.cjs`,
            format: "cjs",
            exports: "named",
            sourcemap: true,
            banner,
          },
        ],
        plugins: name === "node" ? [ts(), copyFonts()] : [ts()],
      },
      {
        // One bundled declaration per entry, written twice: TypeScript reads the format of a
        // declaration file from its extension, so the ESM entry needs a .d.mts next to the .d.ts.
        input,
        external,
        output: [
          { file: `./build/${name}.d.ts`, format: "es" },
          { file: `./build/${name}.d.mts`, format: "es" },
        ],
        plugins: [dts({ tsconfig: "./tsconfig.json" })],
      },
    ];
  }),
  {
    // The bin: an ES module that runs the node entry by its published name.
    input: "./lib/cli.ts",
    external,
    output: {
      file: "./build/cli.mjs",
      format: "es",
      banner: "#!/usr/bin/env node",
    },
    plugins: [ts()],
  },
];
