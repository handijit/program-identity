import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";

import {
  ProgramIdentityError,
  type ProgramDeclaration,
} from "@handijitcom/program-identity";

import { buildProgramIdentity } from "./build";

export const USAGE = `Usage: handijit-program-identity build [--out <dir>]

Reads "handijitProgram": { "name", "glyph" } from ./package.json and writes the program's
icons (icns, ico, PNG set), SVGs, in-app logo and download page image into <dir> (default: build).`;

/** The streams and folder the CLI works with; the bin passes the process's. */
export type CliContext = {
  cwd: string;
  log: (line: string) => void;
  error: (line: string) => void;
};

/** The program's declaration from a package.json. */
export const readDeclaration = (packageJson: string): ProgramDeclaration => {
  const manifest = JSON.parse(readFileSync(packageJson, "utf8")) as {
    handijitProgram?: ProgramDeclaration;
  };
  const declared = manifest.handijitProgram;
  if (declared === null || typeof declared !== "object")
    throw new ProgramIdentityError(
      "NO_PROGRAM",
      `${packageJson} declares no "handijitProgram": { "name": "…", "glyph": "…" }`
    );
  return declared;
};

/** Runs `handijit-program-identity <args>`; resolves to the exit code. */
export const runCli = (
  args: readonly string[],
  context: CliContext
): number => {
  let parsed;
  try {
    parsed = parseArgs({
      args: [...args],
      allowPositionals: true,
      options: {
        out: { type: "string", default: "build" },
        help: { type: "boolean" },
      },
    });
  } catch (error) {
    context.error(`${(error as Error).message}\n\n${USAGE}`);
    return 2;
  }
  const { positionals, values } = parsed;
  if (values.help === true) {
    context.log(USAGE);
    return 0;
  }
  if (positionals.length !== 1 || positionals[0] !== "build") {
    context.error(USAGE);
    return 2;
  }
  try {
    const out = resolve(context.cwd, values.out);
    const { program, files } = buildProgramIdentity({
      program: readDeclaration(resolve(context.cwd, "package.json")),
      out,
    });
    context.log(
      `${program.displayName} (${program.id}, ${program.glyph}): ${files.length} files in ${out}`
    );
    return 0;
  } catch (error) {
    if (!(error instanceof ProgramIdentityError)) throw error;
    context.error(`${error.code}: ${error.message}`);
    return 1;
  }
};
