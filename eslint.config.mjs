import { library, patterns } from "@handijitcom/config/eslint";

// One layer per entry (section 21): where its code runs decides what it may import, and
// scripts/verify-build.mjs checks the same on the built files.
const ENTRIES = ["react", "node"];

// One entry reaches another by its published name, never by a relative path.
const otherEntries = (own) => ({
  group: [
    ...[...ENTRIES, "shared"]
      .filter((entry) => entry !== own)
      .flatMap((entry) => [`../${entry}`, `../${entry}/*`, `../../${entry}/*`]),
    "../index",
    "../../index",
    `@handijitcom/program-identity/${own}`,
  ],
  message:
    "Import another entry by its published name: @handijitcom/program-identity or @handijitcom/program-identity/<entry>.",
});

const NO_ELECTRON = {
  ...patterns.electron,
  message: "The package never imports Electron.",
};

const NO_REACT = {
  regex: "^react(-dom)?(/.*)?$",
  message: "Only the react entry carries React.",
};

export default [
  ...library({
    rootDir: import.meta.dirname,
    react: ["lib/react/**/*.{ts,tsx}"],
    layers: {
      // The pure entry loads anywhere: a page, a preload, main, a build script.
      index: {
        environment: "shared",
        files: ["lib/index.ts", "lib/shared/**/*.ts"],
        zod: "forbid",
        restrict: [
          {
            group: [
              "@handijitcom/program-identity",
              "@handijitcom/program-identity/*",
            ],
            message:
              "The pure entry stands alone; it depends on no other entry.",
          },
          NO_ELECTRON,
          NO_REACT,
        ],
      },
      react: {
        environment: "renderer",
        files: ["lib/react.ts", "lib/react/**/*.{ts,tsx}"],
        zod: "forbid",
        restrict: [otherEntries("react"), NO_ELECTRON],
      },
      // Node: the files, resvg and the CLI.
      node: {
        environment: "main",
        files: ["lib/node.ts", "lib/node/**/*.ts"],
        zod: "forbid",
        restrict: [otherEntries("node"), NO_ELECTRON, NO_REACT],
      },
      // The bin: runs the node entry by its published name.
      cli: {
        environment: "main",
        files: ["lib/cli.ts"],
        zod: "forbid",
        restrict: [NO_ELECTRON, NO_REACT],
      },
    },
  }),
  {
    files: ["scripts/**/*.mjs"],
    rules: { "no-console": "off" },
  },
];
