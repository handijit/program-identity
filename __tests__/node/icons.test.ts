import { describe, expect, test } from "vitest";

import { icns, ico } from "../../lib/node";
import { icnsElements, icoEntries } from "../support/png";

describe("icon containers", () => {
  test("ico: header, one entry per image (256 written as 0), offsets after the directory", () => {
    const a = new Uint8Array([1, 2, 3]);
    const b = new Uint8Array([4, 5]);
    const data = ico([
      { size: 16, png: a },
      { size: 256, png: b },
    ]);
    expect(icoEntries(data)).toEqual([
      { size: 16, length: 3, offset: 38 },
      { size: 0, length: 2, offset: 41 },
    ]);
    expect([...data.subarray(38)]).toEqual([1, 2, 3, 4, 5]);
  });

  test("icns: magic, total length, typed elements", () => {
    const data = icns([
      { type: "icp4", png: new Uint8Array([9]) },
      { type: "ic10", png: new Uint8Array([7, 7]) },
    ]);
    expect(icnsElements(data).map(({ type, png }) => [type, [...png]])).toEqual(
      [
        ["icp4", [9]],
        ["ic10", [7, 7]],
      ]
    );
  });
});
