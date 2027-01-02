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
- Added a `showStack` prop to `ErrorState` and `AppErrorBoundary`, to include the browser's JavaScript stack trace in the error details. Set it only when Craft is in Dev Mode.

### Changed
- `ErrorState` and `AppErrorBoundary` no longer show the browser's JavaScript stack trace by default. Craft's own file and line trace is still shown when the response has one.

## 2.5.0 - 2026-12-22

### Added
- Added `Avatar`, a facade over the new `pk-avatar`.

## 2.4.1 - 2026-12-11

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.4.0 - 2026-11-28

### Added
- Added `Badge`, a facade over the new `pk-badge`.
- Added `ChoiceCards` and `ChoiceCard`, with `onPkChange`, `onInput` and `onChange`, facades over the new `pk-choice-cards` and `pk-choice-card`.
- Added `CodeBlock`, with `onPkCopy` and `onPkCopyError`, a facade over the new `pk-code-block`.
- Added `pagination="none"` to `DataTable`, which shows every row with only a record count in the footer.

## 2.3.0 - 2026-11-24

### Added
- Added `BrowserFrame`, a facade over the new `pk-browser-frame`, with `onPkChange`, `onPkRefresh` and `onLoad`.
- Added `Wizard` and `WizardStep`, with `onPkStepChange`, `onPkWizardFinish` and `onPkWizardCancel`, facades over the new `pk-wizard` and `pk-wizard-step`.
- Added `SetupChecklist` and `SetupStep`, with `onPkCopy` and `onPkCopyError`, facades over the new `pk-setup-checklist` and `pk-setup-step`.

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
- Added `LineChart`, `BarChart`, `DonutChart`, `FunnelChart`, `Sparkline` and `Meter` facades over the new chart elements, and re-exported the `ChartData`, `ChartColumn`, `ChartRow`, `PkPointSelectDetail` and `PkLegendToggleDetail` types, with `onPkPointSelect`, `onPkLegendToggle` and `onPkViewChange` events.

## 2.1.0 - 2026-10-25

### Added
- Added React DataTable examples for consumer-owned email preview dialogs and delivery summary popovers.
- Added `xxs` sizing to Select, Combobox, Input, Image Browser and Color Input.
- Added compact size examples to React documentation and playgrounds, including Image Browser previews.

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
- Updated the package build and test toolchain to Vite 8.3.3 and Vitest 5.0.3.

## 2.0.23 - 2026-10-07

### Added
- Add the `Alert` facade for Plugin Kit's shared semantic alert component, including variants, visual appearances, small, default, and large sizes, dismissal, actions, and diagnostic details.
- Add the `StatePanel` facade for shared empty and replacement states, including small, default, and large sizes.
- Add the `ErrorState` React utility for presenting normalized errors through the shared `StatePanel` component.

### Changed
- `CopyButton` now supplies its own copy icon and configurable accessible success label, and Alert and State Panel use its compact copy-to-check treatment with a subdued neutral colour inset within diagnostic details.
- `AppErrorBoundary` now follows the canonical State Panel API with `heading` and a single `className`; the previous `title`, `containerClassName`, and `contentClassName` props are removed.

### Fixed
- Fixed `AppErrorBoundary` exposing technical exception messages instead of supplied user-facing copy, and moved its collapsed, copyable error details onto the shared `StatePanel` component.

### Removed
- Removed the React-only `LargeErrorState` and legacy `utils/StatePanel` APIs. Use `ErrorState` from `@verbb/plugin-kit-react/utils` for normalized errors and `StatePanel` from `@verbb/plugin-kit-react/components` for general replacement states.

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
- Fixed the React setup documentation to load ES modules in Craft, resolve published asset URLs, and provide complete starter examples.

## 2.0.18 - 2026-09-16

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.17 - 2026-09-15

### Added
- `TiptapEditor` exposes the web component's opt-in font family, font size, text/highlight color, line-height, and small-caps controls, including the `textStyleOptions` configuration surface.

## 2.0.16 - 2026-09-09

### Added
- `Autocomplete` facade over `<pk-autocomplete>` — freeform text with optional
  suggestions (`onChange` value sugar, `isInvalid` alias).
- `AutocompleteInput` convenience wrapper (`options` / `fetchOptions`) and
  SchemaForm `$field: "autocomplete"` (`AutocompleteField`) for freeform path /
  alias settings with Field `warning` support.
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

### Fixed
- Consuming `@verbb/plugin-kit-core` connect helpers no longer injects optional `Window.$` / `Craft` into the global type scope (fixes TS2687 clashes with apps that declare their own jQuery typings).

## 2.0.11 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.10 - 2026-08-23

### Added
- `<ConnectOauth>` — React facade over `<pk-connect-oauth>`.

### Added
- `<Connect>` — React facade over `<pk-connect>`.

## 2.0.9 - 2026-08-21

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.8 - 2026-08-20

### Added
- React `Dialog` forwards `disableScrollLock` (`disable-scroll-lock` on `pk-dialog`) to skip document scroll lock while open.

### Fixed
- `StatePanel` icon badge (size, muted color, rounded background) no longer depends on the host Tailwind scan picking up kit utility class strings.

## 2.0.7 - 2026-08-07

### Added
- Shared full-app crash UI on `@verbb/plugin-kit-react/utils`: `AppErrorBoundary`, `LargeErrorState`, and `StatePanel` (Formie’s established pattern for React CP builders).

### Removed
- Removed the unused `@verbb/plugin-kit-react/fault` surface (`AppFaultProvider`, `AppFaultBoundary`, `FaultFallback`, watchdog / support-bundle helpers). Prefer `AppErrorBoundary` instead.

## 2.0.6 - 2026-07-21

### Security
- Lockstep with `@verbb/plugin-kit-core`: bumped the transitive `markdown-it` to `^14.3.0` (pulling patched `markdown-it` GHSA-6v5v-wf23-fmfq and `linkify-it` 5.0.2 GHSA-22p9-wv53-3rq4, both ReDoS advisories). Only affects consumers using the markdown renderer; no React API change.

## 2.0.5 - 2026-07-21

### Added
- `DatePicker` gains `multiple` (sugar for `mode="multiple"` multi-date selection; an explicit `mode` wins) and `clearable` (sugar for the web component's `with-clear` toggle).
- `ColorInput` accepts the `readonly` boolean (and keeps the existing `readOnly` alias) for the new read-only web-component state.

### Fixed
- `Input` re-adds the `autofocus` boolean prop that lit-react's `HTMLAttributes`-derived prop map dropped, and `EditableTable` now accepts (and swallows) `children` so it type-checks with JSX children.
- Lockstep with `@verbb/plugin-kit-core`: importing string/handle utils from the core package root no longer pulls `markdown-it` into a consumer bundle (core is now `sideEffects: false` with lazy markdown-it and granular `./utils/*` subpath exports). No React API change.

## 2.0.4 - 2026-07-21

### Fixed
- Slotted menu/button/option/tab labels inherit kit size-token type metrics from the web-component host (lockstep with `@verbb/plugin-kit-web` slotted-host fix). No React API change.

## 2.0.3 - 2026-07-19

### Changed
- Restored lockstep versioning across all `@verbb/plugin-kit-*` packages after interim `2.0.1` / `2.0.2` drift.

## 2.0.0 - 2026-07-19

### Changed
- Rebuilt `@verbb/plugin-kit-react` as thin React facades over `@verbb/plugin-kit-web` custom elements (Lit + shadow DOM). Look, behaviour, and accessibility live in the web package.
- Canonical bootstrap is React `createRoot` + `PluginKitProvider`. Importing a facade registers its custom element — no `createReactApp` / `registerAll` step.
- `mountShadowApp` and opt-in `createCraftHostBridge` live under `@verbb/plugin-kit-react/utils` (shadow helpers are implemented in `@verbb/plugin-kit-web`).
- SchemaForm UI bindings stay on `@verbb/plugin-kit-react/forms`; shared store/validation lives in `@verbb/plugin-kit-forms`.
- Package versions lockstep with `@verbb/plugin-kit-web`, `@verbb/plugin-kit-forms`, `@verbb/plugin-kit-vue`, and related `@verbb/plugin-kit-*` packages at `2.0.0`.

### Removed
- Removed the Base UI / full React component implementation. Use the facade exports over `<pk-*>` elements instead.
- Removed React-only EditableTable compound APIs (`renderCell`, `modifyColumn`, dnd-kit row stack). Configure columns on `<EditableTable>` / `<pk-editable-table>`, or compose outside the table.

## 1.0.10 - 2026-07-09

### Added
- Added `requiredRichText` validation rule for schema fields that store TipTap/ProseMirror JSON, so empty rich-text documents (including `[]` and bare paragraph nodes) are treated as blank.
- Added `isRichTextEmpty` utility to detect when stored TipTap content has no user-visible text (exported from `@verbb/plugin-kit-react/utils`).

### Changed
- Changed validation engines to treat both `required` and `requiredRichText` as required-field rules for dependency and shortcut logic.

### Fixed
- Fixed `translate()` failing validation when Craft's translation helper throws (for example missing translation keys), falling back to the raw message instead.

## 1.0.9 - 2026-07-02

### Changed
- Changed `DropdownMenuContent` to default to `positionMethod="fixed"` when portaling into a Shadow DOM container, and added an optional `positionMethod` prop to override the default.

### Fixed
- Fixed dropdown menus rendering with a large positional offset inside Shadow DOM apps such as the Formie form builder.
- Fixed `PaneTabsContent` showing a focus ring when the tab panel received focus, leaving focus styling on the tab trigger only.

## 1.0.8 - 2026-06-23

### Added
- Added a translation icon to `FieldLayout` for schema fields marked `translatable`.
- Added `TranslationIcon` for host apps that need the same translatable-field affordance outside `FieldLayout`.
- Added `translatable` support to `TextField`, `TextareaField`, and `RichTextField`.
- Added `className` support to `ListField`.

### Fixed
- Fixed `SelectField` ignoring the schema `disabled` property and leaving the select interactive when it should be read-only.

## 1.0.7 - 2026-06-18

### Added
- Added datetime helpers (`parseDateTimeValue`, `parseLocalDate`, `formatDateTimeValue`, `resolveCalendarMonth`, and `startOfMonth`) for wall-clock `Y-m-d H:i:s` values without timezone conversion.
- Exported the datetime helpers from `@verbb/plugin-kit-react/utils`.

### Changed
- Changed `DatePicker` to parse values with `parseLocalDate`, keep the visible calendar month in sync with the selected date, and reopen on that month when the popover opens.
- Changed `DateTimeField` to read and write Craft-style wall-clock datetime strings through the form engine instead of maintaining mirrored local state or emitting ISO UTC values.
- Changed `PopoverContent` and `SelectContent` to default to `positionMethod="fixed"` when portaling into a Shadow DOM container.
- Changed `SelectContent` to accept an optional `positionMethod` prop.
- Changed `TimePicker` to use `alignItemWithTrigger={false}` so its dropdown stays aligned in scrollable embedded CP panes.

### Fixed
- Fixed `DatePicker` opening on the current month instead of the selected date’s month.
- Fixed `DateTimeField` shifting dates and times when values were formatted with `toISOString()`.
- Fixed `DateTimeField` causing a React maximum update depth error while saving forms.
- Fixed `TimePicker` and other select popovers rendering with a large positional offset inside Shadow DOM apps such as the Formie form builder.

## 1.0.6 - 2026-06-14

### Added
- Added `ensureDocumentScrollStability()` and wire it into `configurePluginKitReact()` for Shadow DOM apps, reserving document scrollbar space so Base UI modal scroll lock does not shift Craft CP layouts.

### Changed
- Changed `SelectInput` to default to `modal={true}` for outside pointer isolation while keeping `alignItemWithTrigger={false}` to avoid the extra scroll-lock path that caused layout jumps in embedded CP panes.
- Added an `alignItemWithTrigger` prop to `SelectInput` for cases that need the expand-to-trigger animation.

## 1.0.5 - 2026-06-12

### Fixed
- Fix Combobox overflow-x handling.

## 1.0.4 - 2026-06-10

### Added
- Added `CodeEditor`, a CodeMirror 6-based code surface for HTML and plain text with line numbers, tab sizing, and validation styling.
- Added `CodeEditorField` (`codeEditor`) for SchemaForm string fields that need syntax-aware editing.
- Added `TiptapContent`, a read-only TipTap renderer for previews and summaries that accepts the same value shapes as `RichTextField`.

### Fixed
- Add icon support to Combobox.
- Fix dropdown menu icon handling.

## 1.0.2 - 2026-06-07

### Added
- Added `modifyRow` to `EditableTable`, a row-level companion to `modifyColumn`. Host apps can return optional `cellClassName` and `title` values based on row data; these are applied to all data cells in the row and the actions cell when present.
- Added support for `cellClassName` and `title` return values from `modifyColumn`, applied to individual table cell wrappers alongside existing column overrides.

## 1.0.1 - 2026-06-07

### Added
- Added variable tag extension points for custom configure sections and label resolution.
- Added support for preserving custom reference metadata in variable tokens.
- Added support for resolving scoped variable token variants against their base variable option.

### Changed
- Improved Tiptap variable tag configuration so pending token changes preview immediately and are reverted when the popover is dismissed without saving.
- Kept variable token parsing generic so host applications can define their own reference semantics without plugin-kit knowing about them.

### Fixed
- Fixed variable tags showing raw token values instead of matched option labels in some reference-token cases.
- Fixed configured variable tags losing reference metadata when saved with fallback values or transforms.

## 1.0.0

- Initial public release.
