import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import {
  programLogoSvg,
  PROGRAM_IDENTITY_TEXTS,
  resolveProgram,
  traySvg,
  type ProgramDeclaration,
  type ProgramIdentity,
  type ProgramRegistry,
} from "@handijitcom/program-identity";

import { ico, icns, ICNS_TYPES } from "./icons";
import { DOWNLOAD_WIDTH, downloadImageSvg, macIconSvg } from "./images";
import { drawnWidth, renderPng } from "./render";

/** The PNG set (Linux, the Electron window) and the ICO entries, in px. */
export const PNG_SIZES: readonly number[] = [
  16, 24, 32, 48, 64, 128, 256, 512, 1024,
];
export const ICO_SIZES: readonly number[] = [16, 24, 32, 48, 64, 128, 256];
/** The size each standalone SVG is drawn for: its layout and stroke weight. */
export const SVG_SIZES = { full: 256, slim: 64, none: 16 } as const;
/** The Windows tray icon: the tile in its small layouts (a black template vanishes on a dark taskbar). */
export const TRAY_ICO_SIZES: readonly number[] = [16, 24, 32];
/** The in-app logo: the full layout, for a splash or about screen; small places use `<ProgramLogo>`. */
const IN_APP_SIZE = 256;

/** Where `buildProgramIdentity` writes and what it reads. */
export type BuildOptions = {
  program: ProgramDeclaration;
  /** The output directory; created when missing, files of the same name overwritten. */
  out: string;
  registry?: ProgramRegistry;
};

/** What was built: the program's identity and every file written (absolute paths). */
export type BuildResult = { program: ProgramIdentity; files: string[] };

/**
 * Builds a program's identity set into `out`, every file named by the program's id (D36):
 * `<id>.icns`, `<id>.ico`, `<id>.png` (1024), `png/<id>-<size>.png` (16…1024),
 * `svg/<id>-full|slim|none.svg`, `svg/<id>-logo.svg` (in-app) and
 * `download/<id>-1200x630.png`, `download/<id>-2400x1260.png`, and the tray icons:
 * `tray/<id>Template.png` and `tray/<id>Template@2x.png` (macOS template images, 16 and 32 px)
 * and `tray/<id>-tray.ico` (Windows, the tile at 16, 24, 32).
 */
export const buildProgramIdentity = ({
  program: declaration,
  out,
  registry,
}: BuildOptions): BuildResult => {
  const program = resolveProgram(declaration, registry);
  const { id, glyph } = program;
  const label = PROGRAM_IDENTITY_TEXTS.programLogoLabel(program.displayName);
  const files: string[] = [];
  const write = (path: string, data: string | Uint8Array): void => {
    const file = join(out, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, data);
    files.push(file);
  };
  // Every pixel size is drawn for itself: its layout and its stroke weight.
  const png = (size: number): Uint8Array =>
    renderPng(programLogoSvg({ glyph, size, label }));

  for (const size of PNG_SIZES) write(`png/${id}-${size}.png`, png(size));
  write(`${id}.png`, png(1024));
  write(`${id}.ico`, ico(ICO_SIZES.map((size) => ({ size, png: png(size) }))));
  write(
    `${id}.icns`,
    icns(
      ICNS_TYPES.map(([type, size]) => ({
        type,
        png: renderPng(macIconSvg(glyph, size)),
      }))
    )
  );
  for (const [layout, size] of Object.entries(SVG_SIZES))
    write(
      `svg/${id}-${layout}.svg`,
      `${programLogoSvg({ glyph, size, label })}\n`
    );
  write(
    `svg/${id}-logo.svg`,
    `${programLogoSvg({ glyph, size: IN_APP_SIZE, label })}\n`
  );
  const download = downloadImageSvg(glyph, program.displayName, drawnWidth);
  write(`download/${id}-1200x630.png`, renderPng(download));
  write(
    `download/${id}-2400x1260.png`,
    renderPng(download, DOWNLOAD_WIDTH * 2)
  );
  write(
    `tray/${id}Template.png`,
    renderPng(traySvg({ glyph, size: 16, label }))
  );
  write(
    `tray/${id}Template@2x.png`,
    renderPng(traySvg({ glyph, size: 32, label }))
  );
  write(
    `tray/${id}-tray.ico`,
    ico(TRAY_ICO_SIZES.map((size) => ({ size, png: png(size) })))
  );
  return { program, files };
};
