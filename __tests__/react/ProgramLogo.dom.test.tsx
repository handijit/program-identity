import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, test } from "vitest";

import { programLogoSvg } from "../../lib/index";
import { ProgramLogo } from "../../lib/react";

describe("<ProgramLogo>", () => {
  test("renders the template's SVG with its accessible name", async () => {
    const { container } = render(
      <ProgramLogo
        glyph="car"
        size={128}
        label="Han Dijit Oto Servis logosu"
        className="logo"
      />
    );
    const image = screen.getByRole("img", {
      name: "Han Dijit Oto Servis logosu",
    });
    expect(image.getAttribute("width")).toBe("128");
    expect(container.firstElementChild?.className).toBe("logo");
    const prefix = /id="([^"]+)-cobalt"/.exec(container.innerHTML)![1]!;
    const expected = document.createElement("div");
    expected.innerHTML = programLogoSvg({
      glyph: "car",
      size: 128,
      label: "Han Dijit Oto Servis logosu",
      idPrefix: prefix,
    });
    expect(image.outerHTML).toBe(expected.innerHTML);
    const result = await axe.run(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(result.violations).toEqual([]);
  });

  test("two logos on a page have their own ids, and a default name", () => {
    const { container } = render(
      <>
        <ProgramLogo glyph="flame" size={64} />
        <ProgramLogo glyph="snowflake" size={16} />
      </>
    );
    const ids = [...container.querySelectorAll("[id]")].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(screen.getAllByRole("img", { name: "Program logosu" })).toHaveLength(
      2
    );
  });
});
