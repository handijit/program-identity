#!/bin/sh
# The gate measures the source; this measures the tarball a consumer installs. It packs the built
# package, installs the tarball into an empty project with its peers, loads every entry by its
# published name as an ES module and as CommonJS, and runs the bin in a program's folder. Run it
# after `npm run build`. Network access is needed for the peers.
set -e

ROOT="$(pwd)"
TARBALL="$ROOT/$(npm pack --silent | tail -n 1)"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"; rm -f "$TARBALL"' EXIT
cd "$WORK"
npm init -y >/dev/null
npm pkg set 'handijitProgram.name=Oto Servis Takip Programı' handijitProgram.glyph=car
# --ignore-scripts as in CI: resvg's native binary is a prebuilt optional package, no install script.
npm install --ignore-scripts --no-audit --no-fund --loglevel=error \
  "$TARBALL" @handijitcom/ui@^3.21.0 @handijitcom/utils@^1.0.0 \
  react@^19.0.0 react-dom@^19.0.0 react-bootstrap-icons@^1.11.0

cat > esm.mjs <<'JS'
import { displayName, programId, programLogoSvg } from "@handijitcom/program-identity";
import { ProgramLogo } from "@handijitcom/program-identity/react";
import { renderPng } from "@handijitcom/program-identity/node";

if (displayName("Oto Servis Takip Programı") !== "Han Dijit Oto Servis") throw new Error("ESM: the pure entry is broken");
if (programId("Beyaz Eşya Servis Takip Programı") !== "beyaz-esya-servis") throw new Error("ESM: programId is broken");
const png = renderPng(programLogoSvg({ glyph: "car", size: 64 }));
if (png.length < 100 || Buffer.from(png).readUInt32BE(16) !== 64) throw new Error("ESM: the node entry is broken");
if (typeof ProgramLogo !== "function") throw new Error("ESM: the react entry is broken");
console.log("@handijitcom/program-identity, /react, /node: ESM OK");
JS

cat > cjs.cjs <<'JS'
const { GLYPHS } = require("@handijitcom/program-identity");
const { ProgramLogo } = require("@handijitcom/program-identity/react");
const { ico } = require("@handijitcom/program-identity/node");

if (GLYPHS.car.w !== 17) throw new Error("CJS: the pure entry is broken");
if (ico([]).length !== 6 || typeof ProgramLogo !== "function") throw new Error("CJS: the node or react entry is broken");
console.log("@handijitcom/program-identity, /react, /node: CJS OK");
JS

node esm.mjs
node cjs.cjs
npx --no-install handijit-program-identity build --out icons
test -s icons/oto-servis.icns
test -s icons/oto-servis.ico
test -s icons/download/oto-servis-1200x630.png
echo "handijit-program-identity build: OK"
