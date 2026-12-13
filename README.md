# @handijitcom/program-identity

[![npm version](https://img.shields.io/npm/v/@handijitcom/program-identity.svg)](https://www.npmjs.com/package/@handijitcom/program-identity)
[![license](https://img.shields.io/npm/l/@handijitcom/program-identity.svg)](./LICENSE)

The logo template of every Han Dijit desktop program (program-docs D35). A program gives its
**name** and a **glyph**; the package draws the logo and writes the app icons, the in-app logo
and the download page image.

- **One template.** A cobalt tile (rx 27.6) with a soft glow, a fading dot grid and a thin white
  edge; a Han Dijit sector pictogram on a 24 grid; by size, the deep cobalt band with the official
  horizontal Han Dijit logo (96 px and up), a slim band (32–95 px) or no band with a heavier
  pictogram (below 32 px).
- **Optical sizing.** Every pictogram gets the same drawn area (820, 1050, 1450 tile units² by
  layout), capped by the layout's box, centred on its drawn centre; the stroke is the same visual
  weight in every pictogram (3.4 from 128 px, 4 from 48, 5 from 24, 6.5 below).
- **Single source.** Colours, the logo paths and the display font come from
  `@handijitcom/ui/design` (ORTAK.md section 15).
- **Registry.** Two programs never share a glyph; the registry is keyed by the program id (D36).

## Installation

```sh
npm install --save-dev @handijitcom/program-identity @handijitcom/ui
```

| Entry                                            | Runs in         | Needs                                               |
| ------------------------------------------------ | --------------- | --------------------------------------------------- |
| `@handijitcom/program-identity`                  | anywhere (pure) | `@handijitcom/ui`                                   |
| `@handijitcom/program-identity/react`            | a page          | `react` 19                                          |
| `@handijitcom/program-identity/node` and the bin | Node 24+        | `@resvg/resvg-js` (a dependency; prebuilt binaries) |

## Building a program's icons

In the program's `package.json`:

```json
{ "handijitProgram": { "name": "Oto Servis Takip Programı", "glyph": "car" } }
```

An optional `"id"` must equal the derived one (`oto-servis`). Then:

```sh
npx handijit-program-identity build            # into ./build
npx handijit-program-identity build --out icons
```

| File                                                | What                                                                                |
| --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `<id>.icns`                                         | macOS, the tile on Apple's 824/1024 grid, ten PNG entries                           |
| `<id>.ico`                                          | Windows, PNG entries 16…256                                                         |
| `<id>.png`, `png/<id>-<size>.png`                   | 1024, and 16, 24, 32, 48, 64, 128, 256, 512, 1024                                   |
| `svg/<id>-full.svg`, `-slim.svg`, `-none.svg`       | the three layouts (256, 64, 16 px)                                                  |
| `svg/<id>-logo.svg`                                 | the in-app logo (full layout, for a splash or about screen)                         |
| `download/<id>-1200x630.png`, `-2400x1260.png`      | the download page image                                                             |
| `tray/<id>Template.png`, `tray/<id>Template@2x.png` | macOS tray (menu bar): the pictogram alone, pure black on transparent, 16 and 32 px |
| `tray/<id>-tray.ico`                                | Windows tray: the tile at 16, 24, 32 (a black template vanishes on a dark taskbar)  |

Every pixel size is drawn for itself: its layout and its stroke weight. A refusal exits with 1
and its code (`GLYPH_TAKEN`, `GLYPH_MISMATCH`, `UNKNOWN_GLYPH`, `INVALID_NAME`, `NO_PROGRAM`).

## API

```ts
import {
  displayName,
  programId,
  programLogoSvg,
} from "@handijitcom/program-identity";

displayName("Oto Servis Takip Programı"); // "Han Dijit Oto Servis" (D28)
programId("Beyaz Eşya Servis Takip Programı"); // "beyaz-esya-servis" (D36)
programLogoSvg({
  glyph: "car",
  size: 64,
  label: "Han Dijit Oto Servis logosu",
});
```

- `programLogoSvg({ glyph, size, guides?, label?, idPrefix? })`: a standalone SVG, `role="img"`.
- `programLogoMarkup(...)`: `{ defs, body }` in the 100-unit space, to compose.
- `traySvg({ glyph, size, label? })`: the macOS template tray icon on a 16 grid (equal drawn area
  capped by a 15 × 14 box, centred, stroke 1.5); `TRAY_LAYOUT`.
- `GLYPHS`, `GLYPHS_BY_ENGINE`, `GLYPH_NAMES`, `glyphOf`, `isGlyphName`; `LAYOUTS`, `layoutFor`, `placeGlyph`,
  `strokeWeightFor`.
- `PROGRAMS`, `PROGRAMS_BY_ENGINE`, `resolveProgram(declaration, registry?)`, `assertValidRegistry(registry)`.
- `ProgramIdentityError` with `code`.
- `/react`: `<ProgramLogo glyph="car" size={32} label="…" className="…" />` renders the same
  SVG with ids unique on the page.
- `/node`: `buildProgramIdentity({ program, out })`, `runCli`, `renderPng`, `ico`, `icns`,
  `macIconSvg`, `downloadImageSvg`, `TRAY_ICO_SIZES`.

## Glyphs

All 264 Han Dijit programs in program-docs are registered, each with its own glyph (264 glyphs,
24 engines). `GLYPHS_BY_ENGINE` and `PROGRAMS_BY_ENGINE` give them per engine; `GLYPHS` and
`PROGRAMS` merge them.

| Engine                           | Programs |
| -------------------------------- | -------- |
| `accommodation`                  | 9        |
| `agriculture`                    | 6        |
| `ai-tools`                       | 25       |
| `bookkeeping-and-finance`        | 16       |
| `business-intelligence`          | 3        |
| `case-management`                | 23       |
| `cutting-optimization`           | 5        |
| `device-integration`             | 6        |
| `exam-tools`                     | 3        |
| `maintenance`                    | 6        |
| `manufacturing-and-erp`          | 46       |
| `marketplace-and-e-commerce`     | 6        |
| `membership-courses-and-dues`    | 16       |
| `practice-management`            | 13       |
| `project-and-records`            | 8        |
| `quality-safety-and-environment` | 17       |
| `restaurant`                     | 4        |
| `sales-crm`                      | 10       |
| `salon`                          | 5        |
| `service-and-work-order`         | 7        |
| `shipping`                       | 1        |
| `specialty-retail`               | 7        |
| `trip-fleet-and-rental`          | 7        |
| `workforce-and-hr`               | 15       |

The service engine's glyphs (`car`, `tire`, `wrench`, `phone`, `washer`, `flame`, `snowflake`)
are the drawing references. The glyphs live in one file per engine
(`lib/shared/glyphs/<engine>.ts`), drawn by the rules of [`STYLE.md`](./lib/shared/glyphs/STYLE.md).
The drawer writes only `d`:

```sh
npm run glyphs -- <engine>        # fill the bounds, register the engine's drawn programs
npm run sheet -- <engine> <dir>   # contact sheet: 160, 32, 16 px per glyph
npm run sync:programs             # regenerate lib/shared/programs/* from program-docs/programlar/*.json
```

The registry (`PROGRAMS`, `PROGRAMS_BY_ENGINE`) is generated from program-docs. A program is
registered once its glyph is drawn; `npm run glyphs -- <engine>` prints the ones still pending.

## Contributing

`npm run verify`: lint, architecture, typecheck, tests with 100 % coverage (golden SVGs in
`__tests__/shared/__golden__`), build, build checks, size budgets, publint, attw, smoke test.

## Releasing

Bump the version and add a CHANGELOG section; a push to `master` publishes (`publish.yml`).

## License

MIT. The bundled Archivo font is under the SIL Open Font License 1.1 (`build/fonts/OFL-Archivo.txt`).
