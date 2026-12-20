# Changelog

All notable changes to this package are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.3] - 2026-12-20

### Changed

- The Han Dijit logo's dot in the band follows the darker conversion coral of `@handijitcom/ui`
  4.13.0 (TASARIM §7): `#fb6041` → `#e54728`. The colour is read from the installed ui when a logo
  is drawn, so a program gets it by updating `@handijitcom/ui` to 4.13 or later; the peer range is
  unchanged. The golden SVGs and tests carry the new value. No code change.

## [2.0.2] - 2026-12-15

### Changed

- The registry follows program-docs: `kartli-pdks` is named "Kartlı PDKS Programı" (was "Kartlı PDKS
  Sistemi"; display name "Han Dijit Kartlı PDKS"). Ids and glyphs are unchanged.

## [2.0.1] - 2026-12-15

### Changed

- The peer `@handijitcom/ui` is `^3.0.0 || ^4.0.0`: a program on ui 4.0 installs without a peer
  conflict. No code change.

## [2.0.0] - 2026-12-15

### Removed

- The 234 programs outside Han Dijit's portfolio and their pictograms: the registry holds the 30
  programs of program-docs `PORTFOY.md` (13 engines), each with its own glyph. The engines
  `agriculture`, `ai-tools`, `business-intelligence`, `case-management`, `cutting-optimization`,
  `device-integration`, `exam-tools`, `maintenance`, `marketplace-and-e-commerce`,
  `quality-safety-and-environment` and `shipping` are gone from `PROGRAMS_BY_ENGINE` and
  `GLYPHS_BY_ENGINE`. A removed id or glyph name is no longer a `GlyphName`: `glyphOf` refuses it
  with `UNKNOWN_GLYPH`, and `resolveProgram` treats a removed program as unregistered.
  `INTERNAL_PROGRAMS` (`sablon`, `referans`) are unchanged.

## [1.3.0] - 2026-12-15

### Added

- `INTERNAL_PROGRAMS` and `INTERNAL_GLYPHS`: Han Dijit's own development programs, the desktop
  template (`sablon`, "Şablon Programı", glyph `program-frame`) and its reference (`referans`,
  "Referans Programı", glyph `bookmarked-page`). They take a logo like any program (D35) but are no
  product: never in `PROGRAMS`, `PROGRAMS_BY_ENGINE` or the store. `resolveProgram` (and so
  `handijit-program-identity build`) knows them.

## [1.2.0] - 2026-12-14

### Added

- Pictograms for all 264 Han Dijit programs in program-docs, one per program, drawn by the rules
  of `lib/shared/glyphs/STYLE.md`; the registry holds all 264 programs.
- `GLYPHS_BY_ENGINE` and `PROGRAMS_BY_ENGINE`. The glyphs live in one file per engine, and the
  registry is generated from program-docs (`npm run sync:programs`). A program is registered once
  its glyph is drawn.
- Tooling for drawing glyphs: `npm run glyphs` (bounds from the path), `npm run sheet` (contact
  sheet) and `lib/shared/glyphs/STYLE.md`.

### Changed

- The gzip budget of `build/index.mjs` is 35 kB (30.4 kB measured with every glyph).

## [1.1.0] - 2026-12-13

### Added

- The tray icon in the build set, for `@handijitcom/electron`'s `createTray`:
  `tray/<id>Template.png` and `tray/<id>Template@2x.png` (macOS template images, 16 and 32 px:
  the pictogram alone in pure black on transparent) and `tray/<id>-tray.ico` (Windows: the tile
  at 16, 24 and 32 px, since a black template vanishes on a dark taskbar).
- `traySvg({ glyph, size, label? })` and `TRAY_LAYOUT` (16 grid, equal drawn area 150 capped by a
  15 × 14 box, centred on 8, stroke 1.5); `TRAY_ICO_SIZES` from `/node`.

## [1.0.0] - 2026-12-13

### Added

- The program logo template of D35: the cobalt tile with its glow, fading dot grid and thin
  white edge; a pictogram sized by equal drawn area capped by a box, optically centred, with one
  visual stroke weight per size class; the deep cobalt band with the official Han Dijit logo from
  96 px, a slim band from 32 px, no band below. Colours, logo and font from `@handijitcom/ui/design`.
- `programLogoSvg`, `programLogoMarkup`, `displayName` (D28), `programId` (D36), the glyph
  library (car, tire, wrench, phone, washer, flame, snowflake) and the registry of the service
  engine's seven programs, refusing two programs with one glyph.
- `/react`: `<ProgramLogo glyph size label />`.
- `/node` and the `handijit-program-identity build [--out dir]` bin: icns, ico, PNG set
  (16…1024), the three layout SVGs, the in-app logo and the download page image (1200×630 and
  2400×1260), rendered with resvg and the bundled Archivo (SIL OFL 1.1).

[Unreleased]: https://github.com/handijit/program-identity/compare/v2.0.3...HEAD
[2.0.3]: https://github.com/handijit/program-identity/compare/v2.0.2...v2.0.3
[2.0.2]: https://github.com/handijit/program-identity/compare/v2.0.1...v2.0.2
[2.0.1]: https://github.com/handijit/program-identity/compare/v2.0.0...v2.0.1
[2.0.0]: https://github.com/handijit/program-identity/compare/v1.3.0...v2.0.0
[1.3.0]: https://github.com/handijit/program-identity/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/handijit/program-identity/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/handijit/program-identity/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/handijit/program-identity/releases/tag/v1.0.0
