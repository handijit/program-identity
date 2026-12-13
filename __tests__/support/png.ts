import { expect } from "vitest";

/** Width and height from a PNG's IHDR chunk. */
export const pngSize = (png: Uint8Array): { width: number; height: number } => {
  const bytes = Buffer.from(png);
  expect(bytes.subarray(1, 4).toString("ascii")).toBe("PNG");
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
};

/** The entries of an ICO: size (0 = 256), PNG offset and length. */
export const icoEntries = (
  data: Uint8Array
): { size: number; length: number; offset: number }[] => {
  const bytes = Buffer.from(data);
  expect(bytes.readUInt16LE(0)).toBe(0);
  expect(bytes.readUInt16LE(2)).toBe(1);
  return Array.from({ length: bytes.readUInt16LE(4) }, (_, index) => {
    const at = 6 + 16 * index;
    return {
      size: bytes.readUInt8(at),
      length: bytes.readUInt32LE(at + 8),
      offset: bytes.readUInt32LE(at + 12),
    };
  });
};

/** The elements of an ICNS: type and PNG body. */
export const icnsElements = (
  data: Uint8Array
): { type: string; png: Uint8Array }[] => {
  const bytes = Buffer.from(data);
  expect(bytes.subarray(0, 4).toString("ascii")).toBe("icns");
  expect(bytes.readUInt32BE(4)).toBe(bytes.length);
  const elements: { type: string; png: Uint8Array }[] = [];
  for (let at = 8; at < bytes.length;) {
    const length = bytes.readUInt32BE(at + 4);
    elements.push({
      type: bytes.subarray(at, at + 4).toString("ascii"),
      png: bytes.subarray(at + 8, at + length),
    });
    at += length;
  }
  return elements;
};
