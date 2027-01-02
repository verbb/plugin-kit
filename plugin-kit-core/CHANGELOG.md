# Changelog

## Unreleased

## 2.8.0 - 2027-01-02

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.7.0 - 2027-01-01

### Added
- Added `setCraftHost()` and `getCraftHost()`, which share one connection to Craft's control panel between every copy of Plugin Kit on a page.

## 2.6.4 - 2027-01-01

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.6.3 - 2026-12-27

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.6.2 - 2026-12-27

### Changed
- The packages used by the `./eslint/*` presets are now optional peer dependencies, so installing Plugin Kit no longer installs ESLint. Projects that import a preset need to install the packages it uses, which are `@eslint/js` and `globals` for `config.base.js`, `eslint-plugin-react-hooks` for `config.react-hooks.js`, `@typescript-eslint/parser` and `@typescript-eslint/eslint-plugin` for `config.typescript-only.js`, and `eslint-plugin-react-refresh` for `config.vite-react.js`.

### Fixed
- Fixed `@verbb/plugin-kit-core/utils` and `@verbb/plugin-kit-core/host` failing to import because their files were missing from the package.
- Fixed the `config.react.js`, `config.typescript.js` and `config.react-typescript.js` ESLint presets failing to import because they loaded the other presets from the wrong package name.
- Fixed the `config.vite-react.js` ESLint preset using `eslint-plugin-react-refresh` without the package declaring it.

## 2.6.1 - 2026-12-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.6.0 - 2026-12-25

### Added
- Added a `showStack` option to `getErrorMessage()`, as its third argument, and to `resolveConnectError()`, to include the browser's JavaScript stack trace. Pass it only when Craft is in Dev Mode.

### Changed
- `getErrorMessage()` and `resolveConnectError()` no longer include the browser's JavaScript stack trace by default. Craft's own file and line trace is still included when the response has one.

## 2.5.0 - 2026-12-22

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.4.1 - 2026-12-11

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.4.0 - 2026-11-28

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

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

### Added
- Added `@verbb/plugin-kit-core/utils/format` with locale-aware `Intl` formatters for numbers, money, percentages, durations and date buckets, plus `formatChange` for period-over-period changes.

## 2.1.0 - 2026-10-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.29 - 2026-10-24

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.28 - 2026-10-23

### Changed
- Updated Markdown-it to 14.3.3 and the package build toolchain to Vite 8.3.4.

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
- Updated Markdown-it to 14.3.2 and the package build toolchain to Vite 8.3.3.

## 2.0.23 - 2026-10-07

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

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

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.16 - 2026-09-09

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.15 - 2026-09-04

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.14 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.13 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.12 - 2026-08-25

### Fixed
- `utils/connect` no longer augments global `Window` (`Craft` / `$`). Craft CP globals are typed via a local cast so consumers’ own `Window.$` declarations no longer conflict (TS2687).

## 2.0.11 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.10 - 2026-08-23

### Added
- `idParam` on `buildConnectPayload` / `id-param` on `<pk-connect>` (Formie posts `id`, Metrix/VP post `sourceId`).

## 2.0.9 - 2026-08-21

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.8 - 2026-08-20

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.7 - 2026-08-07

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.6 - 2026-07-21

### Security
- Bumped the `markdown-it` runtime dependency to `^14.3.0` (from `^14.1.1`) to pull the patched `markdown-it` (GHSA-6v5v-wf23-fmfq) and transitive `linkify-it` 5.0.2 (GHSA-22p9-wv53-3rq4), both quadratic-complexity ReDoS advisories. Only affects consumers using the markdown renderer; no API change.

## 2.0.5 - 2026-07-21

### Fixed
- Importing string/handle utils (or anything else) from the package root no longer bundles `markdown-it` (~45 kB gzip) into a consumer. `markdown-it` is now constructed lazily and the package is published as `sideEffects: false`, so it only enters a bundle when `renderMarkdown` / `renderInlineMarkdown` (or `@verbb/plugin-kit-core/utils/markdown`) is actually used.

### Added
- Granular subpath exports so consumers can cherry-pick exactly what they need: `./utils`, `./utils/string`, `./utils/handle`, `./utils/markdown`, and `./host`. The build now preserves the `src` module structure (`dist/utils/string.js`, `dist/host/index.js`, …) instead of one concatenated bundle.

### Changed
- The package main entry is now `dist/index.js` (was `dist/plugin-kit-core.es.js`). Consumers importing from `@verbb/plugin-kit-core` via the `exports` map are unaffected; anything deep-linking the old bundle filename must switch to the package root or a subpath export.

### Removed
- **Breaking:** removed the eager `export { md }` markdown-it instance (an exported pre-built instance is itself a module-level side effect that defeats tree-shaking). Use the new `getMarkdownIt()` accessor for direct markdown-it API access.

## 2.0.4 - 2026-07-21

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 2.0.3 - 2026-07-19

### Changed
- Restored lockstep versioning across all `@verbb/plugin-kit-*` packages after interim `2.0.1` / `2.0.2` drift.

## 2.0.0 - 2026-07-19

### Changed
- Aligned package version with the Plugin Kit v2 lockstep release (`@verbb/plugin-kit-web`, React/Vue adapters, forms, and related packages).
- Continues to ship Craft host bridge helpers, shared utils, and ESLint presets for CP frontends.

## 1.0.9 - 2026-07-02

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 1.0.8 - 2026-06-23

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 1.0.7 - 2026-06-18

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 1.0.6 - 2026-06-14

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 1.0.5 - 2026-06-12

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 1.0.4 - 2026-06-10

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 1.0.1 - 2026-06-07

### Changed
- Released alongside `@verbb/plugin-kit-react` to keep package versions aligned.

## 1.0.0

- Initial public release.
