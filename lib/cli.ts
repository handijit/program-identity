// The bin: `handijit-program-identity build [--out <dir>]` in the program's folder.
import { runCli } from "@handijitcom/program-identity/node";

process.exitCode = runCli(process.argv.slice(2), {
  cwd: process.cwd(),
  log: (line) => process.stdout.write(`${line}\n`),
  error: (line) => process.stderr.write(`${line}\n`),
});
