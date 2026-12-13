# Drawing a Han Dijit pictogram

Every Han Dijit desktop program has its own pictogram (D35). It sits on the cobalt tile in white,
in the dock, the taskbar, a browser tab, the macOS menu bar (in black) and the website store. All
of them are drawn in one system, so 264 of them read as one family.

## Grid and margins

- A 24 × 24 grid, the origin at the top left.
- The drawing stays inside **3..21** on both axes: at least 3 units of margin all round. A test
  refuses anything outside.
- Use whole and half units (`3`, `7.5`, `12`). Quarter units only where a curve needs them.
- The size on the grid does not matter much. The template gives every pictogram the same drawn
  area, capped by a box, and centres it on its drawn centre. Still, aim for the main shape to span
  about 14–18 units, as the references do.

## One stroke system

- **Outlines only.** A single `d` path, drawn with a stroke the template sets: white,
  `stroke-linecap="round"`, `stroke-linejoin="round"`, no fill. Never fill a shape, and never use a
  second colour.
- **The stroke is about 2 units wide** at the largest size, and heavier below 48 px. Keep two
  parallel strokes **at least 2 units apart** (centre to centre at least 4), or they merge at 32 px.
- **Corner radius 2.5** for bodies (rounded rectangles: devices, boxes, documents). Small parts use
  sharp corners, which the round join softens.
- **A dot** is a zero-length segment: `M7 13.75h.01`. It renders as a round dot of stroke width.
- Circles and arcs use `a`/`A`. Two half arcs draw a full circle:
  `M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z`.

## What makes a good pictogram here

- **One clear subject**, seen at once: the thing the sector works with (a tooth, a scale, a
  truck). The hint in program-docs suggests a scene; keep its main object and drop the rest.
- **At most about 6 subpaths** (`M` commands). Fewer is better.
- **No text, letters or digits.** No "P" on a sign and no "₺" on a receipt: show the object.
- **Readable at 32 px** on the tile, and recognisable as a silhouette at 16 px.
- **Distinct from its neighbours.** Two programs may never share a glyph, and they should not look
  alike either. Check the sheet next to the other glyphs of the engine.
- Mostly front or side views, symmetrical where the object is. No perspective, shading or
  hatching.
- Draw it yourself on the grid. Do not copy from an icon set.

## References

These are in `service-and-work-order.ts`:

| Glyph       | Program           | Shows                                                                   |
| ----------- | ----------------- | ----------------------------------------------------------------------- |
| `car`       | oto-servis        | a car from the front: body, a waist line, wheels and headlights as dots |
| `tire`      | lastik-oteli      | a tyre and its rim: two circles                                         |
| `wrench`    | teknik-servis     | an open-end wrench on the diagonal, as one outline                      |
| `phone`     | telefon-tamiri    | a phone body (radius 2.5), a speaker line and a home dot                |
| `washer`    | beyaz-esya-servis | a body (radius 2.5), the round door, a control line and a dot           |
| `flame`     | kombi-servis      | a flame as one closed outline                                           |
| `snowflake` | klima-servis      | three crossing lines and two chevrons                                   |

## Workflow

1. Add the entry to `lib/shared/glyphs/<engine>.ts` under the glyph name from
   `program-docs/programlar/<engine>.json`. Write only `d`:
   `"hotel-bell": { d: "M…" },`. A comment above an entry is kept.
2. Run `npm run glyphs -- <engine>`. It fills `cx`, `cy`, `w` and `h` from the drawing (measured by
   resvg), warns when the drawing leaves 3..21, and registers the programs of the engine whose
   glyph is now drawn (`lib/shared/programs/<engine>.ts`, generated).
3. Run `npm run sheet -- <engine> <dir>` and look at `<dir>/<engine>.png`: every glyph of the
   engine on the tile at 160, 32 and 16 px.
4. Check with `npx tsc --noEmit -p tsconfig.json` and
   `npx vitest run __tests__/shared/glyphs.test.ts __tests__/shared/registry.test.ts`.

Touch only your engine's two files: `glyphs/<engine>.ts`, and `programs/<engine>.ts`, which the
script writes. `all.ts` and the other engines are not yours.
