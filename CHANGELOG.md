# Changelog

All notable changes to this package are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the package follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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

[Unreleased]: https://github.com/handijit/program-identity/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/handijit/program-identity/releases/tag/v1.0.0
