import { useId, type ReactElement } from "react";

import { programLogoSvg, type GlyphName } from "@handijitcom/program-identity";

/** The props of `<ProgramLogo>`. */
export type ProgramLogoProps = {
  /** The program's pictogram. */
  glyph: GlyphName;
  /** The rendered size in px; it picks the layout (full, slim, none) and the stroke weight. */
  size: number;
  /** The accessible name, e.g. "Han Dijit Oto Servis logosu". Default "Program logosu". */
  label?: string;
  className?: string;
};

/**
 * A program's logo, the same SVG as `programLogoSvg` (the markup is the package's own, never
 * user input), with ids unique on the page.
 */
export const ProgramLogo = ({
  glyph,
  size,
  label,
  className,
}: ProgramLogoProps): ReactElement => {
  const idPrefix = `hd${useId().replace(/[^\w-]/g, "")}`;
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{
        __html: programLogoSvg({ glyph, size, label, idPrefix }),
      }}
    />
  );
};
