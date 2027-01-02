# Changelog

## Unreleased

## 2.8.0 - 2027-01-02

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.7.0 - 2027-01-01

### Changed
- Plugin Kit now uses Craft's functions from `setCraftHost()` when a page has set them, and `window.Craft` otherwise.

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

### Added
- Added `ElementSelect`, a facade over the new `pk-element-select`, and `createElementSelectorModal()`.

## 2.5.0 - 2026-12-22

### Added
- Added `Avatar`, a facade over the new `pk-avatar`.

## 2.4.1 - 2026-12-11

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.4.0 - 2026-11-28

### Added
- Added `Badge`, a facade over the new `pk-badge`.
- Added `ChoiceCards` and `ChoiceCard`, facades over the new `pk-choice-cards` and `pk-choice-card`.
- Added `CodeBlock`, a facade over the new `pk-code-block`.
- Added `pagination="none"` to `DataTable`, which shows every row with only a record count in the footer.

## 2.3.0 - 2026-11-24

### Added
- Added `BrowserFrame`, a facade over the new `pk-browser-frame`.
- Added `Wizard` and `WizardStep`, facades over the new `pk-wizard` and `pk-wizard-step`.
- Added `SetupChecklist` and `SetupStep`, facades over the new `pk-setup-checklist` and `pk-setup-step`.

## 2.2.2 - 2026-11-19

### Added
- Added a `variableTransformerLabel` prop to `TiptapInput`, `TiptapEditor` and `TiptapContent`, which names the transform badge on each variable tag when value types share a transform ID.

## 2.2.1 - 2026-11-15

### Added
- `DataTable` now translates its built-in strings through Craft's shared `plugin-kit` category and falls back to English, so a site translates them once for every plugin. The `labels` prop still overrides any of them.

### Changed
- `configure()`, `PluginKitProvider` and the translation utilities now import the forms package's translate entry, so an app that never renders a schema form no longer bundles the form engine.

## 2.2.0 - 2026-11-10

### Added
- Added `LineChart`, `BarChart`, `DonutChart`, `FunnelChart`, `Sparkline` and `Meter` facades over the new chart elements, and re-exported the `ChartData`, `ChartColumn`, `ChartRow`, `PkPointSelectDetail` and `PkLegendToggleDetail` types.

## 2.1.0 - 2026-10-25

### Added
- Added Vue DataTable examples for consumer-owned email preview dialogs and delivery summary popovers.
- Added `xxs` sizing to Select, Combobox, Input, Image Browser and Color Input.
- Added compact size examples to Vue documentation and playgrounds, including Image Browser previews.

### Changed
- Moved DataTable drag handles to the last column, after any row actions.
- Changed DataTable overflow row actions to dropdown menus with keyboard navigation and focus restoration, and aligned row action buttons to the `sm` size.
- Standardised Button, Select, Combobox, Input, Image Browser and Color Input heights and typography across the shared size scale.
- Changed Select `xs` to 26px height and 12px text. Use `xxs` for the compact appearance of Select `xs` in 2.0.29. Editable Table uses `xxs` for its compact Select cells.
- Gave Color Input `xl` its own size instead of sharing the `lg` size.

### Fixed
- Aligned DataTable selection with Craft’s checkbox mode: plain clicks toggle records, Cmd/Ctrl-click selects exclusively, Shift-click replaces a range, and keyboard navigation and Escape preserve selection.
- Fixed Select option resizing causing ResizeObserver errors in WebKit.
- Fixed option decorations appearing twice in selected labels before rendering or after search highlighting.
- Fixed Select menus jumping when hovering partially visible options, and fitted their height to complete option rows within the available space.
- Fixed wrapped Select option icons sitting above centre in the trigger and menu.
- Aligned Image Browser trigger spacing, corner radii and icons with its size, including chevron alignment with Select and popup Combobox.
- Fixed monospace Input typography changing the control height.
- Fixed popovers losing keyboard focus when closing a panel from within its content, including DataTable View controls.
- Fixed tooltip text being cut off when inheriting no-wrap styles from tables or other containers.

## 2.0.29 - 2026-10-24

### Added
- Added manual DataTable row ordering with drag handles, keyboard controls, disabled column sorting, and a consumer-owned save event.
- Added copyable handle columns and inline edit, move and delete action presets to DataTable, with custom labels and optional menu placement.

### Fixed
- Fixed DataTable `row-actions` bindings not reaching the underlying table.

## 2.0.28 - 2026-10-23

### Added
- Added DataTable for searchable record lists with draft filters, sorting, configurable cells and columns, optional row selection, export controls, and local or remote pagination.
- Added a DataTable index layout with a sticky toolbar and footer, synchronized horizontal scrolling, and a `toolbar-controls` slot for custom controls.
- Added the opt-in `persistDataTableView()` helper for remembering column visibility, column order and sorting per table and user.
- Added StatusLabel badges with semantic and named colours, used by DataTable status columns.

### Changed
- Updated the package build toolchain to Vite 8.3.4.

### Fixed
- Fixed generic types being hidden in component API documentation.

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
- Updated the adapter development toolchain to Vite 8.3.3 and Vue 3.5.43.

## 2.0.23 - 2026-10-07

### Added
- Add the `Alert` facade for Plugin Kit's shared semantic alert component, including variants, visual appearances, small, default, and large sizes, dismissal, actions, and diagnostic details.
- Add the `StatePanel` facade for shared empty and replacement states, including small, default, and large sizes.

### Changed
- `CopyButton` now supplies its own copy icon and configurable accessible success label, and Alert and State Panel use its compact copy-to-check treatment with a subdued neutral colour inset within diagnostic details.

## 2.0.22 - 2026-09-29

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.21 - 2026-09-28

### Added
- Added a local development guide for Vite’s dev server, automatic frontend updates, DDEV setup, and watch builds in Craft.

## 2.0.20 - 2026-09-24

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.19 - 2026-09-21

### Fixed
- Fixed the Vue setup documentation to load ES modules in Craft, resolve published asset URLs, and provide complete starter examples.

## 2.0.18 - 2026-09-16

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.17 - 2026-09-15

### Added
- `TiptapEditor` exposes the web component's opt-in font family, font size, text/highlight color, line-height, and small-caps controls, including the `textStyleOptions` configuration surface.

## 2.0.16 - 2026-09-09

### Added
- `Autocomplete` facade over `<pk-autocomplete>` — freeform text with optional
  suggestions.
- `AutocompleteInput` convenience wrapper (`options` / `fetchOptions`, `v-model`)
  and SchemaForm `$field: "autocomplete"` (`AutocompleteField`) for freeform
  path / alias settings with Field `warning` support.
- `ImageBrowser` facade over `<pk-image-browser>` — presentational static
  icon/image browser. Consumers pass `items` / `groups` with `value` / `label` /
  `preview` (URL or inline SVG); plugins own catalogs and storage formats.
  Optional `label-mode` / `labelMode` (`tooltip` | `inline` | `none`; default `tooltip`).
  Host-driven `loading` shows a panel spinner until the catalog arrives.
### Changed
- Copy Button demos nest `CopyButton slot="end"` inside `Input` (in-control
  chrome from `@verbb/plugin-kit-web`).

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

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.11 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.10 - 2026-08-23

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.9 - 2026-08-21

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.8 - 2026-08-20

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.7 - 2026-08-07

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.7 - 2026-08-07

### Removed
- Removed the unused `@verbb/plugin-kit-vue/fault` surface (`AppFaultProvider` and related helpers). React apps should use `AppErrorBoundary` from `@verbb/plugin-kit-react/utils`.

## 2.0.6 - 2026-07-21

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.5 - 2026-07-21

### Added
- Multi-date `DatePicker` (`mode="multiple"`, comma-separated ISO list) and `ColorInput` `readonly` are available through the underlying web components (lockstep with `@verbb/plugin-kit-web`). No Vue API change.

## 2.0.4 - 2026-07-21

### Fixed
- Slotted menu/button/option/tab labels inherit kit size-token type metrics from the web-component host (lockstep with `@verbb/plugin-kit-web` slotted-host fix). No Vue API change.

## 2.0.3 - 2026-07-19

### Changed
- Restored lockstep versioning across all `@verbb/plugin-kit-*` packages after interim `2.0.1` / `2.0.2` drift.

## 2.0.0 - 2026-07-19

### Added
- Initial public release of `@verbb/plugin-kit-vue` — Vue adapters over `@verbb/plugin-kit-web` custom elements.
- Canonical bootstrap is Vue `createApp` + `PluginKitProvider`. Importing a facade registers its custom element family.
- Public surfaces mirror React: `./components`, `./app`, `./forms`, `./fault`, `./hooks`, `./utils`, and `./style.css`.
- SchemaForm UI bindings on `@verbb/plugin-kit-vue/forms`; shared store/validation in `@verbb/plugin-kit-forms`.

### Changed
- Package versions lockstep with `@verbb/plugin-kit-web`, `@verbb/plugin-kit-react`, `@verbb/plugin-kit-forms`, and related `@verbb/plugin-kit-*` packages at `2.0.0`.
