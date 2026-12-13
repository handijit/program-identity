import { fileURLToPath } from "node:url";

import { library } from "@handijitcom/config/vitest";
import { mergeConfig } from "vitest/config";

const lib = fileURLToPath(new URL("./lib/", import.meta.url));

// Testing Library's cleanup and act environment; the jsdom project only.
const DOM_SETUP = "./vitest.setup.dom.ts";

// Node (the template, the files, the CLI) and jsdom (the component) projects, 100 % coverage.
// The logic-free entry barrels and the bin are measured by the surface and CLI tests.
const preset = library({
  barrels: ["lib/index.ts", "lib/react.ts", "lib/node.ts", "lib/cli.ts"],
});

const projects = preset.test?.projects?.map((project) =>
  typeof project === "object" &&
  "test" in project &&
  project.test?.name === "jsdom"
    ? mergeConfig(project, { test: { setupFiles: [DOM_SETUP] } })
    : project
);

export default mergeConfig(
  { ...preset, test: { ...preset.test, projects } },
  {
    test: {
      // Rendering PNGs is slower on a shared CI runner; the long tests set their own timeouts.
      testTimeout: 20_000,
    },
    resolve: {
      // The published names of this package's entries point at their barrels, as in
      // tsconfig.json: the entries import each other by those names, as consumers do.
      alias: [
        {
          find: /^@handijitcom\/program-identity$/,
          replacement: `${lib}index.ts`,
        },
        {
          find: /^@handijitcom\/program-identity\/(react|node)$/,
          replacement: `${lib}$1.ts`,
        },
      ],
    },
  }
);
