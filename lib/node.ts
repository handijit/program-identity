// The Node entry: the identity set written to disk, and the CLI.
export {
  buildProgramIdentity,
  ICO_SIZES,
  PNG_SIZES,
  SVG_SIZES,
  TRAY_ICO_SIZES,
  type BuildOptions,
  type BuildResult,
} from "./node/build";
export { readDeclaration, runCli, USAGE, type CliContext } from "./node/cli";
export { ico, icns, ICNS_TYPES, type IconImage } from "./node/icons";
export { downloadImageSvg, macIconSvg } from "./node/images";
export { drawnWidth, renderPng } from "./node/render";
