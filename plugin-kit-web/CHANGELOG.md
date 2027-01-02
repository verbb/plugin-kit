# Changelog

## Unreleased

## 2.8.0 - 2027-01-02

### Added
- Added `@verbb/plugin-kit-web/styles/timeline.css`, with `pk-timeline` classes for a list of events rendered on the server, such as a record's history.

## 2.7.0 - 2027-01-01

### Added
- Added `@verbb/plugin-kit-web/craft6`, which connects Plugin Kit to Craft 6's control panel modules with `installCraftHost()`, and opens dialogs from a script with `showDialog()`.
- Added `defineEditorControl()` in `@verbb/plugin-kit-web/craft6/editor-control`, which turns an editor that isn't made with Vue into a Craft 6 field control.

### Fixed
- Fixed row dragging in `pk-editable-table`, and editing in `pk-code-editor`, `pk-tiptap-input`, `pk-tiptap-content`, `pk-input-group` and `pk-tooltip`, not working after the element was moved in the page.
- Fixed Escape closing a `pk-dialog` along with a browser modal opened above it, such as Craft 6's element picker, and the modal not scrolling.

## 2.6.4 - 2027-01-01

### Fixed
- Fixed the first arrow key in `pk-autocomplete` choosing the second option and closing the list. Up and Down now move through the options, and Enter chooses one.
- Fixed Space, Left, Right, Home and End in `pk-autocomplete` choosing an option instead of editing the text.
- Fixed the `warning` dot in `pk-status` and `pk-status-label` being too pale to see. It's now Craft's dark amber.
- Fixed `pk-alert` headings and messages being too light to read easily. They now use each variant's darker `--pk-alert-color` instead of `--pk-alert-accent`, which still colours the leading edge and icon.
- Fixed invalid form controls using a pinkish red that didn't match Craft's error text. Their borders and focus rings now use `--pk-color-error`.
- Fixed a double gap between the text, icon or button in a `pk-input-group-addon` and the input beside it.
- Fixed clicks doing nothing in the space around the text in `pk-image-browser`, including just before its arrow button.

## 2.6.3 - 2026-12-27

### Fixed
- Fixed components, and `pk-cloak` on a component, staying hidden for two seconds in Safari after they've loaded.

## 2.6.2 - 2026-12-27

### Changed
- Updated the TipTap editor runtime from 3.31.4 to 3.35.3.

### Fixed
- Fixed keyboard focus moving to a `pk-dialog`'s close button when a Craft modal opens or closes over it, so that the next Space or Enter closed the dialog. It now stays where it was.
- Fixed `pk-editable-table` moving focus to its first field when a Craft modal or notification closes. It now returns to the field that was in use.
- Fixed a press outside a `pk-dialog` closing it as well as the select, menu, date picker or popover that was open in it.
- Fixed Escape on an open `pk-date-picker` closing the `pk-dialog` around it as well.
- Fixed Escape on an open `pk-dropdown-menu` closing the `pk-dialog` around it as well, when another plugin on the page brings its own copy of Plugin Kit.
- Fixed keyboard focus being lost when a `pk-dropdown-menu` is closed while it's still opening.
- Fixed form controls without a `name`, such as a `pk-editable-table` that's kept in sync by its page, showing another control's value or an older one after pressing Back in Chrome or Edge.
- Fixed pressing a button, link or checkbox in a `pk-editable-table` custom cell scrolling to the table's first field in Safari instead of clicking it.
- Fixed pressing a heading, or an empty part of a `pk-editable-table`, moving focus to the table's first field, so that typing changed it. Pressing beside a cell's field now focuses that field.
- Fixed `focus()` on `pk-select`, `pk-combobox` and `pk-time-picker` reaching a hidden field instead of the control, and on `pk-color-input` reaching the colour picker instead of the text field.
- Fixed `pk-lightswitch` widening the page when it's scrolled out of view inside a table, and ignoring the first click on it in Safari.
- Fixed Space not working on a `pk-lightswitch` after clicking it in Safari.
- Fixed Craft element selectors opened from a `pk-dialog` not scrolling with the mouse wheel, touch or keyboard.
- Fixed spaces and arrow keys not working in Plugin Kit text boxes in a slideout opened from a Craft element selector over a `pk-dialog`.
- Fixed `pk-dialog` closing when Escape is pressed to cancel a Japanese, Chinese or Korean conversion on a Mac.
- Fixed the page no longer scrolling after a `pk-dialog` is reopened while it's still closing.
- Fixed `pk-time-picker` showing nothing for a time that isn't on the hour or half hour, or isn't one of its options.
- Fixed `pk-time-picker` always using 12-hour English times in Craft. It now follows the user's time format.
- Fixed `pk-editable-table` date and time cells having no button to clear their value.
- Fixed the clear button in `pk-date-picker` opening the calendar when it's pressed with Enter or Space.
- Fixed `pk-calendar` and `pk-date-picker` naming months and days in the Persian or Thai Buddhist calendar for people using those languages. Dates are always Gregorian.
- Fixed dragged `pk-editable-table` rows landing away from the pointer when they're dropped straight after scrolling.
- Fixed `pk-calendar` having no day to tab to after using its Next or Previous button.
- Fixed `pk-calendar` only letting the keyboard reach one month or year in its lists. The arrow keys, Home, End, Page Up and Page Down now move between them.
- Fixed keyboard focus being lost after choosing a month or year in `pk-calendar`, and after choosing a day in `pk-date-picker` or closing it with Escape.
- Fixed Alt+Down on `pk-date-picker` opening the calendar without moving to it.
- Fixed `pk-date-picker` keeping its calendar open after focus was moved out of it with Tab.
- Fixed `pk-calendar` arrow keys, and the arrows on its Next and Previous buttons, going the wrong way in right-to-left languages.
- Fixed `pk-calendar` giving every day the same heading in Arabic, and all but one in Hebrew.
- Fixed `pk-editable-table` number cells with a decimal being reported as invalid to screen readers, and by the browser's tooltip.
- Fixed arrow keys and step buttons in `pk-editable-table` number cells dropping the decimals in Chrome and Safari.
- Fixed keyboard focus not being visible on the colour swatch in `pk-color-input`.
- Fixed keyboard focus not being visible on most components in Windows contrast themes and other forced colors modes.

## 2.6.1 - 2026-12-25

### Fixed
- Fixed `pk-editable-table` showing rows in the wrong order, or removing the wrong row, when the table was changed again after a row was dragged.
- Fixed `pk-select` keeping its menu open after focus was moved out of it with Tab. Its value stays as it was.
- Fixed `pk-color-input` losing the last digit of a pasted colour that starts with `#`.
- Fixed `pk-select` not giving its selected option to screen readers when it has an `aria-label`. Its button is now a `combobox` in that case, so tests that look for it by role need updating.
- Fixed `pk-image-browser` staying open after focus was moved out of it with Tab, and ignoring Tab for two seconds after opening.
- Fixed `pk-image-browser` sending an `input` event when someone types in its search box.
- Fixed `pk-image-browser` running off the top of short windows.
- Fixed `pk-select` choosing the wrong option when someone types a label that has a space in it, such as “Dark green”. A space still selects when no label continues with one.
- Fixed `pk-tooltip` taking clicks meant for the controls it covers.
- Fixed `pk-image-browser` filling in outline icons that have `fill="none"` on their `<svg>` tag.

## 2.6.0 - 2026-12-25

### Added
- Added `pk-element-select`, Craft's element select for elements of several types. Its button opens Craft's own element picker with a menu for the element type, and keeps what's picked while moving between sources and types.
- Added `createElementSelectorModal()`, which opens the same picker from your own button.
- Added a `show-stack` attribute to `pk-connect`, to include the browser's JavaScript stack trace in its error details. Set it only when Craft is in Dev Mode.

### Changed
- `pk-connect` no longer shows the browser's JavaScript stack trace in its error details by default. Craft's own file and line trace is still shown when the response has one.
- Adding a row to `pk-editable-table` now moves focus to the row's first built-in field, so you can type straight away. Custom cells are skipped.

### Fixed
- Fixed `pk-input`, `pk-textarea` and `pk-lightswitch` not passing an `aria-label` to the control inside, which left every one of these fields in a `pk-editable-table` row without a name for screen readers.
- Fixed `pk-lightswitch` being read by screen readers as two controls, a switch and an unnamed checkbox.
- Fixed keyboard focus being lost, or moving to the wrong field, when closing a `pk-dialog` opened from a menu item or from inside another component. It now returns to the menu's trigger or the control that opened it.
- Fixed keyboard focus being lost after deleting a `pk-editable-table` row. It now moves to the next row's delete button, or to the add button after the last row.

## 2.5.0 - 2026-12-22

### Added
- Added `pk-avatar`, a person's photo or initials in a circle, at 20, 24, 32 or 48px. `user-id` fills the initials in for someone with an account, in one of eight colours that's theirs on every screen, and without it they're outlined, for guests. A photo that doesn't load falls back to the initials, and `icon` shows a grey icon for something that isn't a person.
- Added `@verbb/plugin-kit-web/avatars/avatar.json`, which lists the avatar's colours and sizes for hosts that render it on the server.
- Added `formatHostDateTime()`, which formats a date the way Craft's control panel does, in Craft's time zone and the user's short date and time formats. It has `list`, `elapsed`, `full` and `day` styles and returns the text, a full date for a title and an ISO value.
- Added `dateStyle` to `pk-data-table` date columns, to show a date in one of those styles.

### Changed
- `pk-data-table` date columns now read like Craft's own date columns in Craft (“4:30 PM”, “Yesterday”, “Thursday”, then the short date), in Craft's time zone, with the full date as their title. Columns with `dateOptions`, or tables with `locale` or `timeZone`, keep Intl formatting and also gain the title.

### Fixed
- Fixed `pk-input` swallowing Enter in Craft's edit pages and slideouts, which stopped components that open or select on Enter from receiving it. Enter is now only claimed when the form handles `pk-implicit-submit`.
- Fixed `pk-data-table` showing a failed load above the table instead of in place of its rows. Rows and record counts from an earlier load are no longer shown with the error, and the error is now announced to screen readers.
- Fixed `pk-data-table` showing its empty message while sorting after a failed first load.

## 2.4.1 - 2026-12-11

### Changed
- `pk-option` is now the option element itself, with `role="option"`, `aria-selected` and `aria-disabled` on the host, and `pk-select` moves keyboard focus to it. Its `option` part is a plain container rather than a button, so a style written as `pk-option::part(option):focus-visible` now needs `pk-option:focus-visible::part(option)`.

### Fixed
- Fixed screen readers announcing nothing while arrowing through `pk-combobox` and `pk-autocomplete` options. The input pointed `aria-activedescendant` at an ID inside the option's shadow root, which it can't reach, and now references the highlighted option directly.
- Fixed `pk-combobox` and `pk-autocomplete` placing their loading, “No matches” and empty messages inside the listbox, which may only hold options. The messages now sit just below it in the same panel.

## 2.4.0 - 2026-11-28

### Added
- Added `pk-badge`, a short tinted label for states, counts and categories. `marker` shows a status dot (`dot`), a registered `icon` or custom `icon` slot (`icon`), or nothing (`none`). `shape` is a full capsule (`round`, the default) or has small rounded corners (`square`), `uppercase` matches Craft's status labels, and `variant` takes the same colours and statuses as `pk-status-label`. Set `href` to render it as a link or `button` to render it as a button.
- Added `pk-choice-cards` and `pk-choice-card`, a form-associated group of selectable cards, each with a title and an optional description, media and badge. A group is single select by default, with one tab stop and arrow-key selection like `pk-radio-group`, or allows several with `multiple`, which submits each selected value as its own form entry. `columns` lays the cards out in 1 to 6 columns or `auto`, and fixed columns drop to one column when the cards would be narrower than `--pk-choice-cards-min-width`. `joined` shares borders in a single row or column, `size="sm"` suits compact presets, `indicator` puts the radio or checkbox at the `start`, in the top corner (`end`) or hides it in a single group (`none`), `media-position="top"` puts a card's media above its text, and `disabled-reason` explains a disabled card in a tooltip.
- Added `pk-code-block`, which shows read-only code such as a generated Twig snippet, with syntax highlighting and a copy button in the corner. It's dark by default, and `appearance="light"` gives a white block with the same layout. `language` highlights `twig` (with HTML), `html`, `json`, `shell` or `http`, using eight `--pk-syntax-*` colours. Long lines scroll with a fade under the copy button, or `wrap` wraps them with a hanging indent. `label` adds a header that holds the copy button, and `max-height` limits the block's height. The code comes from `code` or the element's text content. Copying shows “Copied” for two seconds, and if the clipboard is blocked the block selects the code and shows the copy shortcut.
- Added `pagination="none"` to `pk-data-table`, which shows every matching row and replaces the previous and next buttons with a record count such as “7 records”, keeping the selection count and `selection-actions` slot. Set the new `total` and `totalOne` labels to name the records, and pass `{ paginate: false }` to `queryDataTable()` for the same unpaged results.
- Added `icon` to `pk-data-table` row actions, which shows a registered icon before the action's label in the row menu or inline, or replaces a preset's own icon.

### Changed
- `pk-setup-step` shows its `snippet` in a `pk-code-block` with Twig highlighting, for one line as well as several, instead of a read-only `pk-input` or a plain code block. The copy events now come from the code block.

## 2.3.0 - 2026-11-24

### Added
- Added `pk-browser-frame`, a browser window around a preview. It shows an address bar with `neutral`, `color` or no window dots, an address that can link to the page, an optional Refresh button and an `actions` slot. It holds slotted content or loads `src` in an iframe with a loading line, and `devices` adds desktop, tablet and phone buttons that narrow the preview.
- Added `pk-wizard` and `pk-wizard-step` for multi-step flows such as imports and migrations. Three layouts: `stepper` (connected steps across the top, the default), `rail` (steps down the side, with a one-line summary of each finished step) and `compact` (a heading, “Step 2 of 4” and a progress bar, for dialogs). Steps switch in the browser, or with `submit` every move posts the closest form with the direction and target step, so the server validates each step. Steps can be marked `error` or `skipped`, `navigation="free"` lets people open any step, and `pk-step-change`, `pk-wizard-finish` and `pk-wizard-cancel` are cancelable.
- Added `pk-setup-checklist` and `pk-setup-step` for a plugin's first-run checklist. Each step says whether it's done, and the checklist numbers the steps, shows “2 of 4 done”, highlights the first step not done and marks it `aria-current="step"`. The current step's action becomes the page's primary button (`primary-action="none"` turns this off), a step's `action` slot is replaced by its `change` slot once it's done, `appearance="plain"` drops the cards for a checklist inside a pane, a step's `snippet` shows a template tag in a read-only `pk-input` with `pk-copy-button`, or a code block with the copy button in its corner when it runs over several lines, and an optional `aside` slot sits beside the checklist and moves below it in narrow containers.

### Fixed
- Fixed `pk-radio` centring its control on a label that wraps or includes a description, and shrinking the control when the label is long. The control now sits beside the label's first line.

## 2.2.2 - 2026-11-19

### Added
- Added a `variableTransformerLabel` property to `pk-tiptap-input`, `pk-tiptap-editor` and `pk-tiptap-content`, which names the transform badge on each variable tag from the tag's attributes. Use it when value types share a transform ID, because `variableTransformerRegistry` alone shows the first matching name, such as a number format's name on a date.

### Fixed
- Fixed a `pk-dialog` opened from a Craft element selector's selection, such as the rich text editor's link dialog after picking an entry, ending up hidden behind the dialog the selector was opened from. ([verbb/formie#3141](https://github.com/verbb/formie/issues/3141))

## 2.2.1 - 2026-11-15

### Added
- Added a shared `plugin-kit` translation category for Kit's built-in strings. `pk-data-table` now translates its default labels through `Craft.t()` in that category and falls back to English, so a site translates strings such as “Clear search” once for every plugin. The `labels` property still overrides any of them.
- Added `@verbb/plugin-kit-web/translations/plugin-kit.json`, which lists the English source strings for hosts that register the `plugin-kit` category, and exported `translatePluginKit()` and `pluginKitTranslationCategory` from `@verbb/plugin-kit-web/plugin-kit`.

### Changed
- Changed the `pk-data-table` `rowReorderCancelled` label from “Row move cancelled.” to US English “Row move canceled.”, to match Craft's interface copy.
- `pk-field` now loads its Markdown renderer on first use, so markdown-it is no longer bundled with every labelled control. Field text appears as written until the renderer loads, then formatted.

### Fixed
- Fixed `pk-toggle-group` having no accessible name, because `aria-label` and `aria-labelledby` on the element never reached its inner group. Both now name the group that assistive technology reads.
- Fixed every row of `pk-editable-table` giving its delete button, row menu, reorder handle and cell controls the same accessible name. Each is now named after its row, such as “Delete Phone”.
- Fixed `pk-tab` never showing its `icon` and `status` slots, because the selector that revealed them isn't supported by browsers.
- Fixed a selected `pk-tab` showing no focus indicator under keyboard focus. Every variant now draws a focus ring, and `--pk-tabs-trigger-focus-selected-shadow` still replaces it.
- Fixed a text badge in a `pk-tab` status slot collapsing to zero height.
- Fixed a `pk-copy-button` in a `pk-input`'s `end` slot never stretching to the control's height, and `pk-button-group` never hiding its join dividers around an explicit `pk-button-group-separator`. Both relied on a selector browsers don't support.

## 2.2.0 - 2026-11-10

### Added
- Added a chart family built on Chart.js: `pk-line-chart` (line and area, with a dashed previous period), `pk-bar-chart` (vertical, horizontal, grouped, stacked and 100% stacked), `pk-donut-chart` and `pk-funnel-chart` (steps, centred and tracks shapes, with per-stage `notes`), sharing one `{ cols, rows, comparisonRows }` data shape, an HTML tooltip listing every series, a clickable legend, a chart/table toggle, a screen-reader data table and `description`, arrow-key point navigation, axis titles and fixed value ranges for line and bar charts, and loading, empty and error states.
- Added `pk-sparkline` for compact trends in tiles and table cells, and `pk-meter`, a CSS-only inline bar for table cells.
- Added `--pk-chart-*` tokens for series colours (validated for colour-vision deficiency), ordered stages, chart text, grid, tooltips and change colours.
- Added `pk-point-select` and `pk-legend-toggle` events.
- Added `appearance="raised"` to `pk-alert`, a white card with a light shadow and a 5% tint for alerts on tinted page backgrounds.
- Added `pk-data-table-toolbar`, which renders a `pk-data-table`'s toolbar elsewhere on the page, such as a sticky page header, with React and Vue wrappers.

### Fixed
- Fixed multi-select Combobox end decorations sitting beside the input instead of at the field edge, including when selected items wrap.
- Fixed interrupted dialog animations and repeated dismissal hiding a newly reopened dialog.
- Fixed the cursor jumping to the end of variable inputs while typing or refreshing variable labels.

## 2.1.0 - 2026-10-25

### Added
- Added Web, React and Vue DataTable examples for consumer-owned email preview dialogs and delivery summary popovers.
- Added `xxs` sizing to Select, Combobox, Input, Image Browser and Color Input.
- Added shared `--pk-control-height-*` and `--pk-control-font-*` tokens for control sizing.
- Added compact size examples across Web, React and Vue documentation and playgrounds, including Image Browser previews and guidance on choosing relative sizes.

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
- Added copyable handle columns and compact, plain inline edit, move and delete action presets to DataTable, with custom labels, a move cursor and optional placement in an SVG-icon overflow menu.

### Fixed
- Fixed data table rows with no available actions showing an empty menu, and used row labels for accessible action button names.

## 2.0.28 - 2026-10-23

### Added
- Added DataTable for searchable record lists with draft filters, sorting, configurable cells and columns, optional row selection, export controls, and local or remote pagination.
- Added a DataTable index layout with a sticky toolbar and footer, synchronized horizontal scrolling, and a `toolbar-controls` slot for custom controls.
- Added the opt-in `persistDataTableView()` helper for remembering column visibility, column order and sorting per table and user.
- Added StatusLabel badges with semantic and named colours, used by DataTable status columns.

### Changed
- Updated the package build toolchain to Vite 8.3.4.

### Fixed
- Fixed Button pressed, expanded and popup states not reaching the native control.
- Fixed Input clear controls being inaccessible from the keyboard, added configurable labels, and prevented duplicate browser clear controls in search inputs.
- Fixed accessible names for Dialog and Popover panels.
- Fixed popup resize feedback when filter menus change size inside a dialog.
- Fixed popovers sometimes failing to focus their content when opened in Safari.
- Fixed generic types being hidden in component API documentation.

## 2.0.27 - 2026-10-20

### Fixed
- Restored transform name badges and orange default-value corner markers on variable tags across inputs, editors, and read-only content.

## 2.0.26 - 2026-10-20

### Fixed
- Fixed element pickers opening behind dialogs launched from Craft live preview or another modal.

## 2.0.25 - 2026-10-15

### Fixed
- Fixed variable chip keyboard focus indicators to surround the whole chip with a soft lavender ring when configuring it and highlight the remove button separately.

## 2.0.24 - 2026-10-09

### Changed
- Updated the TipTap editor runtime from 3.22.4 to 3.31.4.
- Updated the package build toolchain to Vite 8.3.3.

## 2.0.23 - 2026-10-07

### Added
- Add `<pk-alert>` with semantic variants, visual appearances, `sm`/`default`/`lg` sizes, optional icons and dismissal, actions, collapsible details, and copyable diagnostic content.
- Add `<pk-state-panel>` for centered empty, informational, success, warning, and error replacement states, with `sm`/`default`/`lg` sizes, icons, actions, and copyable details.

### Changed
- `<pk-copy-button>` now supplies its own copy icon and configurable accessible success label, and Alert and State Panel use its compact copy-to-check treatment with a subdued neutral colour inset within diagnostic details.
- Alert uses stronger semantic borders, while Alert and State Panel use the Craft-aligned teal palette for success states.
- `<pk-connect>` now presents connection failures through the shared large State Panel, including collapsible and copyable diagnostic details.

### Fixed
- Alert and State Panel copy-details controls now stay aligned inside diagnostic content without overlapping native scrollbars or reserving an empty action rail.

## 2.0.22 - 2026-09-29

### Fixed
- Craft element links in `<pk-tiptap-editor>` now open the Craft element selector with the required Craft global context. ([#2](https://github.com/verbb/plugin-kit/issues/2))

## 2.0.21 - 2026-09-28

### Fixed
- Checkbox, lightswitch, radio group, multi-select and multi-combobox form values now update when their submitted state changes. ([#1](https://github.com/verbb/plugin-kit/issues/1))

## 2.0.20 - 2026-09-24

### Fixed
- Image browsers with no selected value no longer highlight their first option when opened.

## 2.0.19 - 2026-09-21

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.18 - 2026-09-16

### Fixed
- Editable table row menus now perform insert, move and custom actions when selected with the keyboard, and retain focus after moving a row.

## 2.0.17 - 2026-09-15

### Added
- `auto-size` and `auto-size-padding` options for `<pk-popup>`, allowing popup content to respond to the space available inside its collision boundary.
- A labelled, icon-backed `small-caps` TipTap toolbar control.
- Opt-in font family, font size, text/highlight color, and line-height menus for `<pk-tiptap-editor>`, with configurable option sets and a compact, accessible color-swatch palette.
- `<pk-tiptap-editor>` renders registered custom toolbar controls, and the editor/content pair now load their matching registered TipTap surface extensions.

### Changed
- Pin the TipTap core peer used by rich-text web components to `3.22.4`.

### Fixed
- Custom Elements Manifest generation now writes modules in a deterministic order, preventing unchanged builds from repeatedly rewriting `custom-elements.json`.
- Dropdown menus and nested submenus now constrain themselves to the available viewport height and scroll internally when their contents are taller.
- TipTap text and highlight color swatches now keep hover, keyboard-focus, and selected-state backgrounds centred on the swatch.

## 2.0.16 - 2026-09-09

### Added
- `<pk-autocomplete>` — freeform text field with optional `pk-option` suggestions
  (React/Vue `Autocomplete`). Committed `value` is the input text
  (`aria-autocomplete="both"`); Combobox stays selection-first. Shares option
  filter + async fetch helpers with Combobox. No filesystem scanning — plugins
  feed suggestions and Field `warning` / `invalid` for missing paths.
- Shared `waitForPopupContentExitAnimation` and `syncFilteredOptions` used by
  Combobox and Autocomplete (panel exit motion + filter visibility / group empty
  markers) — not a shared listbox controller.

### Changed
- `<pk-autocomplete>` field chrome matches `pk-input` (border / fill / focus ring;
  optional clear only). No longer reuses Combobox’s slate select fill or expand
  chevron — freeform text with suggestions, not a dropdown.
- `<pk-autocomplete>` async mode clears previous suggestion nodes when a search
  starts (and on open/close), so “Searching…” no longer appears under a stale list
  on reopen.
- Async Autocomplete / Combobox no longer stack `emptyMessage` under the async
  “No matches…” status — empty async UI goes through `async-status` only.
- Custom Elements Manifest (`custom-elements.json`) via `npm run gen:cem`. Web docs
  API tables (Slots / Attributes & Properties / Methods / Events / CSS Custom
  Properties / Custom States / CSS Parts / Dependencies) are generated for all
  documented `<pk-*>` components from Lit source. React and Vue component docs
  (including Input Group) get the same tables with framework prop/event naming.
- `<pk-image-browser>` — presentational static icon/image browser (trigger + search +
  grouped grid). Consumers supply `items` / `groups` with `value` / `label` /
  `preview` (URL or inline SVG); the kit does not scan disks or filter extensions.
  Modes: `icon` (compact glyphs) and `image` (larger photo tiles). Cell name
  visibility via `label-mode` / `labelMode`: `tooltip` (default), `inline`, or `none`. Form-associated
  with clear, scroll paging, and `pk-popup`
  panel. Host-driven `loading` shows a centered `pk-spinner` in the open panel
  (no loading copy); pair with `selected-label` / `selected-preview` for the
  closed trigger before the catalog is ready. Keyboard: open from trigger (Enter / Space / arrows); search combobox with
  `aria-activedescendant`; 2D arrow navigation in the grid; Enter selects; Escape
  closes; live-region announces filter results.

### Changed
- `<pk-image-browser>` renames `density` → `mode` (`icon` | `image`) — preview kind,
  not packing density. Type: `PkImageBrowserMode`.
- `<pk-image-browser>` icon mode uses ~22px glyphs in ~36px square cells (same
  glyph size for every `label-mode`) so select/hover rings clear the tips;
  content-height cells when labels are inline. Image mode defaults to the same tooltip treatment
  with larger photo tracks (~7.5rem), tight inset chrome, and `object-fit: cover`
  so previews fill the cell (cropping is fine for thumbnails). Image-mode
  select/hover ring is drawn above the photo (flush tiles otherwise hide inset
  `box-shadow`). Re-clicking the
  active option clears it when `with-clear` is on; hover highlight snaps back to
  the selected cell when the pointer leaves the grid.
- Accessible names no longer use HTML `title` / SVG `<title>` (no native hover
  tooltips). Icon-only controls use `aria-label` (or `sr-only` text). `<pk-button
  title>` maps to `aria-label` on the inner control. Copy button, field
  “Translatable”, image-browser options, editable-table row/drag/cell chrome, and
  TipTap variable-tag / link-bubble follow the same rule. Pair with
  `@verbb/plugin-kit-icons` `iconToSvg({ title })` → SVG `aria-label`.
- `<pk-copy-button slot="end">` inside `<pk-input>` is the canonical in-control copy
  pattern (same flex-reserved trailing action model as combobox clear/expand and
  image-browser clear). Long values stay in the field’s remaining width instead of
  painting under the button. Standalone (non-slotted) copy buttons are unchanged.
- `<pk-input>` clear control is flex-flow (not absolutely overlaid); trailing chrome
  tokens (`--pk-input-padding-*`, `--pk-input-decoration-size`) are shared with
  in-control end actions.

## 2.0.15 - 2026-09-04

### Fixed
- Idempotent `@customElement` now actually ships in component builds. The Vite
  alias alone never applied when `lit` is external — published chunks still
  imported Lit’s bare decorator and threw `NotSupportedError` when multiple
  Craft plugins each bundled Plugin Kit. Components import `customElement` from
  `src/decorators.ts` (safe `customElements.get` guard) instead.

## 2.0.14 - 2026-08-25

### Added
- `<pk-editable-table>` spreadsheet paste: TSV clipboard (Excel / Sheets) fills from the focused cell and expands rows when `allow-add` / `max-rows` allow — Craft `EditableTable.importData` parity. Single-cell paste and `textarea` cells keep native paste.
- `<pk-editable-table>` optional **Insert above** / **Insert below** in the row ellipsis menu (`allow-insert`, default on). Disabled when add is disallowed.
- `<pk-editable-table>` `max-rows` attribute — hard cap for add / insert / paste expansion (hosts that only toggle `allow-add` after `pk-change` still stay within the cap mid-paste).

## 2.0.13 - 2026-08-25

### Fixed
- `<pk-icon>` re-resolves when the shared icon registry gains glyphs (pairs with `@verbb/plugin-kit-icons` page-global registry — later plugins’ `registerIcons` fill icons that upgraded earlier).

## 2.0.12 - 2026-08-25

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.11 - 2026-08-25

### Fixed
- `@customElement` registration is idempotent (`customElements.get` guard). Multiple Craft plugins that each bundle Plugin Kit no longer throw `NotSupportedError: "pk-spinner" has already been used` (and abort the rest of that register bundle) when several fields share a CP page.
- `<pk-dialog>` pointer light-dismiss no longer closes the dialog when a nested dismissible overlay (e.g. `pk-dropdown-menu` / `pk-select`) is open — click-off closes the menu only.

## 2.0.10 - 2026-08-23

### Added
- `<pk-connect-oauth>` — OAuth connect row (Craft `.formsubmit` Connect/Disconnect + dirty-form save warning).
- React `<ConnectOauth>` facade over `<pk-connect-oauth>`.

### Added
- `<pk-connect>` — credentials / REST connect row for Craft CP source settings (light DOM; Video Picker behavior without jQuery).
- Document styles: `@verbb/plugin-kit-web/styles/connect/pk-connect.css` (`.pk-connect-field` layout + error dialog).
- React `<Connect>` facade over `<pk-connect>`.

## 2.0.9 - 2026-08-21

### Changed
- `pk-icon` SVGs set `overflow: visible` so FA-style canvas overhang is not clipped (pairs with `@verbb/plugin-kit-icons` square viewBox normalization).
- `<pk-editable-table>` reorder handle uses kit `gripMove` / Craft diamond (was a hardcoded copy of the same path under a `START_GRIP_ICON` name — not FA `grip`).

## 2.0.8 - 2026-08-20

### Fixed
- Documented that controlled `pk-dialog` zero-footprint hosts still participate in DOM sibling selectors (e.g. Tailwind `space-y-*` / `:not(:last-child)`). Prefer flex/grid `gap-*` or mount overlays outside the spaced stack; a light-DOM portal would also address it.
- No longer sets permanent `html { scrollbar-gutter: stable }` (tokens + ShadowRoot config injector). That reserved an empty scrollbar strip on every Craft CP page (Formie, Navigation, etc.).
- Overlay scroll lock now follows Craft / Garnish.Modal’s document model: `body { overflow: hidden }` only (Craft’s `body.no-scroll`), plus wheel/touch/page-key `preventDefault` outside locking hosts so the page cannot scroll under the shade. Does **not** use `body { position: fixed }`, `overflow: hidden` on `html`, lock-time `scrollbar-gutter`, `padding-right`, or scroll-position pin listeners (sticky `#global-sidebar` jumps, width shifts, or rubber-band scrollbar). Dialog hosts stay `position: fixed` like Craft’s modal/shade.

### Added
- `pk-dialog` / React `Dialog` gain `disableScrollLock` (`disable-scroll-lock`) to skip document scroll lock while open.

## 2.0.7 - 2026-08-07

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.6 - 2026-07-21

### Changed
- Released alongside the other `@verbb/plugin-kit-*` packages to keep versions aligned.

## 2.0.5 - 2026-07-21

### Added
- `pk-calendar` and `pk-date-picker` gain a third `mode`, `multiple`, alongside `single` / `range`. Multi-date selection serializes as a comma-separated, deduped, ascending-sorted ISO list (e.g. `2026-01-03,2026-01-05`) for both the `value` property and the submitted form value; clicking a day toggles it and the panel stays open, with a `"N dates selected"` count summary. New `parseDateList` / `formatDateList` / `toggleDateInList` helpers in `utils/date`.
- `pk-color-input` gains a `readonly` boolean (matching `pk-input`): the hex field is read-only, the native swatch picker is disabled, and input handlers no-op.

## 2.0.4 - 2026-07-21

### Fixed
- Slotted light-DOM labels on dropdown items (and related slotty hosts) no longer inherit Craft CP / page line-height via `font: inherit`. `:host` pins size-token `font-size` / `line-height` / `color` so the same `size` looks identical under tight Craft metrics and comfortable Tailwind metrics. Also covers `pk-dropdown-label`, `pk-option`, `pk-tab`, and `pk-button` slotted labels.

### Added
- Workshop dual-host stress lab at `/tools/slotted-host` (Craft-like vs Tailwind-like page metrics, ellipsis + text-trigger menus, ancestor `line-height: normal` noise case, overlay mode, item-height measure).

## 2.0.4 - 2026-07-19

### Fixed
- Light-dismiss hit testing no longer treats *any* `pk-popup` in the composed path as inside the open overlay. Sibling dropdown triggers (which slot inside their own `pk-popup`) now correctly dismiss open popovers/selects/comboboxes/date pickers instead of leaving two overlays open.

## 2.0.3 - 2026-07-19

### Changed
- Restored lockstep versioning across all `@verbb/plugin-kit-*` packages after interim `2.0.1` / `2.0.2` drift.

## 2.0.0 - 2026-07-19

### Added
- Initial public release of `@verbb/plugin-kit-web` — canonical `<pk-*>` Craft CP components (Lit + shadow DOM, `--pk-*` tokens).
- Family side-effect registration entries (`@verbb/plugin-kit-web/components/{family}.js`) and default `plugin-kit.css` (tokens + FOUCE).
- Opt-in icon registry integration with `@verbb/plugin-kit-icons` (`registerIcons` / `all.js`).
- `<pk-editable-table>` as the canonical editable table (table-native pointer reorder, Craft-style cell controls).
- TipTap (`pk-tiptap-*`) and CodeMirror (`pk-code-editor`) surfaces backed by `@verbb/plugin-kit-tiptap-core` / `@verbb/plugin-kit-codemirror-core`.
- No-build loader path (`plugin-kit.loader.js`) for script-tag CP embeds.

### Changed
- Package versions lockstep with `@verbb/plugin-kit-react`, `@verbb/plugin-kit-vue`, `@verbb/plugin-kit-forms`, and related `@verbb/plugin-kit-*` packages at `2.0.0`.
