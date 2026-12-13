import { fileURLToPath } from "node:url";

import { Resvg } from "@resvg/resvg-js";

// The brand font the images set text in, shipped beside the build (SIL OFL 1.1, OFL-Archivo.txt).
// resvg loads only this file, never the system's, so the result is the same on every machine.
const FONT_FILES = [
  fileURLToPath(new URL("./fonts/Archivo_600SemiBold.ttf", import.meta.url)),
];

const resvg = (svg: string, width?: number): Resvg =>
  new Resvg(svg, {
    fitTo:
      width === undefined
        ? { mode: "original" }
        : { mode: "width", value: width },
    font: {
      loadSystemFonts: false,
      fontFiles: FONT_FILES,
      defaultFontFamily: "Archivo",
    },
    shapeRendering: 2,
    textRendering: 1,
  });

/** SVG → PNG with resvg, at the SVG's own size or scaled to a width. */
export const renderPng = (svg: string, width?: number): Uint8Array =>
  resvg(svg, width).render().asPng();

/** The drawn width of an SVG's content in its own units (text measured with the brand font). */
export const drawnWidth = (svg: string): number =>
  resvg(svg).getBBox()?.width ?? 0;
