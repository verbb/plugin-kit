# Changelog

## Unreleased

## 2.8.0 - 2027-01-02

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.7.0 - 2027-01-01

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.6.4 - 2027-01-01

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.6.3 - 2026-12-27

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.6.2 - 2026-12-27

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.6.1 - 2026-12-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.6.0 - 2026-12-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.5.0 - 2026-12-22

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.4.1 - 2026-12-11

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.4.0 - 2026-11-28

### Added
- Added the outlined flask icon, for links to playgrounds and other places to try things out.
- Added the hammer icon, for actions that build or rebuild something.

## 2.3.0 - 2026-11-24

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.2.2 - 2026-11-19

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.2.1 - 2026-11-15

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.2.0 - 2026-11-10

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.1.0 - 2026-10-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.29 - 2026-10-24

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.28 - 2026-10-23

### Added
- Added the outlined sliders icon for view controls.

### Changed
- Updated the package build toolchain to Vite 8.3.4.

## 2.0.27 - 2026-10-20

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.26 - 2026-10-20

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.25 - 2026-10-15

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.24 - 2026-10-09

### Changed
- Updated the package build toolchain to Vite 8.3.3.

## 2.0.23 - 2026-10-07

### Added
- Add the Formie-style `emptySet` icon for shared empty and unavailable content states.

## 2.0.22 - 2026-09-29

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.21 - 2026-09-28

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.20 - 2026-09-24

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.19 - 2026-09-21

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.18 - 2026-09-16

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.17 - 2026-09-15

### Added
- `smallCaps` icon for constrained font-variant formatting controls.

## 2.0.16 - 2026-09-09

### Changed
- `iconToSvg({ title })` sets SVG `aria-label` (and `role="img"`) instead of a
  `<title>` child, so accessible names no longer produce native hover tooltips.
  Pair with `<pk-icon>` / kit chrome that also avoid HTML `title` for naming.

## 2.0.15 - 2026-09-04

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.14 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.13 - 2026-08-25

### Fixed
- Icon name registry is page-global (`globalThis`) so multiple Craft plugins that each bundle `@verbb/plugin-kit-icons` share one glyph map — `registerIcons` from a later plugin reaches the winning `<pk-icon>` (fixes empty gear / refresh icons on multi-field CP pages).
- Added `subscribeIconRegistry()` so hosts can re-resolve after additive registrations.

## 2.0.12 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.11 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.10 - 2026-08-23

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.9 - 2026-08-21

### Added
- `sliders`, `lock`, `circle-info`, `circle-check`, `circle-exclamation` (shared across Formie / Navigation / Timber / Video Picker — drop plugin-local registrations once this ships).
- `arrows-rotate` icon (dual-arrow reload; preferred for refresh controls over `arrow-rotate-*`).
- `grip-move` icon (Craft CP `move` / diamond reorder handle — distinct from `grip-dots`).
- `grip-dots` / `grip-dots-vertical` icons (2×3 circle grids).
- Icon docs: `arrows-rotate` in Common Icons; Gallery is the canonical built-in list (click-to-copy).

### Changed
- Renamed `move-grip` → `grip-move` (JS `moveGrip` → `gripMove`).
- `iconViewBox()` / `iconToSvg()` normalize every glyph to a **centered square** viewBox (`max(width, height)` with equal padding) so edge-cropped paths fill `<pk-icon>`’s square `1em` host evenly. Rendered SVGs set `overflow="visible"` for intentional canvas overhang.
- `heading` and `paragraph` re-sourced (`448×512`) so every curated glyph uses the same edge-cropped canvas family (no more Heroicons `20×20` / ad-hoc `640×640` outliers).
- Icon names use canonical kebab names (no kit-local synonyms): `search` → `magnifying-glass`, `plus-circle` → `circle-plus`.

### Removed
- `grip` and `grip-vertical` (2×3 square grids) — use `grip-dots` / `grip-dots-vertical` instead.
- Heroicons `refresh` (`20×20`) — use `arrows-rotate` instead.
- `add` (duplicate of `plus`).
- `table-regular` (invented name / unused; use `table`).

## 2.0.8 - 2026-08-20

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.7 - 2026-08-07

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.6 - 2026-07-21

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.5 - 2026-07-21

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 2.0.4 - 2026-07-21

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 2.0.3 - 2026-07-19

### Changed
- Restored lockstep versioning across all `@verbb/plugin-kit-*` packages after interim `2.0.1` / `2.0.2` drift.

## 2.0.0 - 2026-07-19

### Added
- Opt-in curated icon set for `<pk-icon>` via `registerIcons` (named exports) or `@verbb/plugin-kit-icons/all.js` for the full set.
- No synonym aliases — one canonical kebab-case name per glyph; camelCase JS keys normalize on register.

### Changed
- Package versions lockstep with `@verbb/plugin-kit-web` and related `@verbb/plugin-kit-*` packages at `2.0.0`.
- Bundler consumers no longer auto-register the full icon set on import (tree-shake friendly for Craft CP bundles).
