// Icon containers written by hand from PNG entries, so no icon tool is needed (ported from the
// corporate identity generator, kaynak/uretici/src/icons.ts).

/** A PNG at its pixel size. */
export type IconImage = { size: number; png: Uint8Array };

/** ICO container with PNG entries (every current browser, and Windows since Vista, read them). */
export const ico = (images: readonly IconImage[]): Uint8Array => {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const entry = 6 + 16 * index;
    // A 256 px entry is written as 0: the field is one byte.
    header.writeUInt8(size % 256, entry);
    header.writeUInt8(size % 256, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.png)]);
};

/** The macOS icon types that hold a PNG, with their pixel size (as iconutil writes them). */
export const ICNS_TYPES: readonly (readonly [string, number])[] = [
  ["icp4", 16],
  ["icp5", 32],
  ["ic11", 32],
  ["ic12", 64],
  ["ic07", 128],
  ["ic13", 256],
  ["ic08", 256],
  ["ic14", 512],
  ["ic09", 512],
  ["ic10", 1024],
];

/** ICNS container: 'icns' and the total length, then one (type, length, PNG) element per entry, big-endian. */
export const icns = (
  entries: readonly { type: string; png: Uint8Array }[]
): Uint8Array => {
  const elements = entries.map(({ type, png }) => {
    const head = Buffer.alloc(8);
    head.write(type, 0, "ascii");
    head.writeUInt32BE(png.length + 8, 4);
    return Buffer.concat([head, png]);
  });
  const head = Buffer.alloc(8);
  head.write("icns", 0, "ascii");
  head.writeUInt32BE(
    8 + elements.reduce((sum, element) => sum + element.length, 0),
    4
  );
  return Buffer.concat([head, ...elements]);
};
