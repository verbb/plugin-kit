/**
 * Canonical tag → loader module path mapping for the autoloader.
 * Module paths are relative to the directory that contains plugin-kit.loader.js.
 */
export const COMPONENT_MODULE_PATHS: Record<string, string> = {
    'pk-alert': 'components/alert/alert.js',
    'pk-state-panel': 'components/state-panel/state-panel.js',
    'pk-spinner': 'components/spinner/spinner.js',
    'pk-icon': 'components/icon/icon.js',
    'pk-avatar': 'components/avatar/avatar.js',
    'pk-badge': 'components/badge/badge.js',
    'pk-browser-frame': 'components/browser-frame/browser-frame.js',
    'pk-button': 'components/button/button.js',
    'pk-checkbox': 'components/checkbox/checkbox.js',
    'pk-checkbox-select': 'components/checkbox-select/checkbox-select.js',
    'pk-choice-cards': 'components/choice-cards/choice-cards.js',
    'pk-choice-card': 'components/choice-cards/choice-card.js',
    'pk-color-input': 'components/color-input/color-input.js',
    'pk-code-block': 'components/code-block/code-block.js',
    'pk-code-editor': 'components/code-editor/code-editor.js',
    'pk-input': 'components/input/input.js',
    'pk-input-group': 'components/input-group/input-group.js',
    'pk-input-group-addon': 'components/input-group/input-group-addon.js',
    'pk-input-group-button': 'components/input-group/input-group-button.js',
    'pk-input-group-input': 'components/input-group/input-group-input.js',
    'pk-input-group-text': 'components/input-group/input-group-text.js',
    'pk-input-group-textarea': 'components/input-group/input-group-textarea.js',
    'pk-textarea': 'components/textarea/textarea.js',
    'pk-tiptap-editor': 'components/tiptap/tiptap-editor.js',
    'pk-tiptap-input': 'components/tiptap/tiptap-input.js',
    'pk-tiptap-content': 'components/tiptap/tiptap-content.js',
    'pk-field': 'components/field/field.js',
    'pk-separator': 'components/separator/separator.js',
    'pk-status': 'components/status/status.js',
    'pk-status-label': 'components/status-label/status-label.js',
    'pk-toggle': 'components/toggle/toggle.js',
    'pk-toggle-group': 'components/toggle-group/toggle-group.js',
    'pk-lightswitch': 'components/lightswitch/lightswitch.js',
    'pk-button-group': 'components/button-group/button-group.js',
    'pk-button-group-separator': 'components/button-group/button-group-separator.js',
    'pk-button-group-text': 'components/button-group/button-group-text.js',
    'pk-dialog': 'components/dialog/dialog.js',
    'pk-popup': 'components/popup/popup.js',
    'pk-dropdown-label': 'components/dropdown-menu/dropdown-label.js',
    'pk-dropdown-item': 'components/dropdown-menu/dropdown-item.js',
    'pk-dropdown-separator': 'components/dropdown-menu/dropdown-separator.js',
    'pk-dropdown-menu': 'components/dropdown-menu/dropdown-menu.js',
    'pk-popover': 'components/popover/popover.js',
    'pk-tooltip': 'components/tooltip/tooltip.js',
    'pk-radio': 'components/radio-group/radio.js',
    'pk-radio-group': 'components/radio-group/radio-group.js',
    'pk-tab': 'components/tabs/tab.js',
    'pk-tab-heading': 'components/tabs/tab-heading.js',
    'pk-tab-panel': 'components/tabs/tab-panel.js',
    'pk-tabs': 'components/tabs/tabs.js',
    'pk-wizard': 'components/wizard/wizard.js',
    'pk-wizard-step': 'components/wizard/wizard-step.js',
    'pk-setup-checklist': 'components/setup-checklist/setup-checklist.js',
    'pk-setup-step': 'components/setup-checklist/setup-step.js',
    'pk-scroll-area': 'components/scroll-area/scroll-area.js',
    'pk-option': 'components/select/option.js',
    'pk-option-group': 'components/select/option-group.js',
    'pk-select': 'components/select/select.js',
    'pk-calendar': 'components/calendar/calendar.js',
    'pk-date-picker': 'components/date-picker/date-picker.js',
    'pk-combobox': 'components/combobox/combobox.js',
    'pk-autocomplete': 'components/autocomplete/autocomplete.js',
    'pk-image-browser': 'components/image-browser/image-browser.js',
    'pk-time-picker': 'components/time-picker/time-picker.js',
    'pk-copy-button': 'components/copy-button/copy-button.js',
    'pk-connect': 'components/connect/connect.js',
    'pk-connect-oauth': 'components/connect/connect-oauth.js',
    'pk-data-table': 'components/data-table/data-table.js',
    'pk-data-table-toolbar': 'components/data-table/data-table-toolbar.js',
    'pk-editable-table': 'components/editable-table/editable-table.js',
    'pk-element-select': 'components/element-select/element-select.js',
    'pk-line-chart': 'components/chart/line-chart.js',
    'pk-bar-chart': 'components/chart/bar-chart.js',
    'pk-donut-chart': 'components/chart/donut-chart.js',
    'pk-funnel-chart': 'components/chart/funnel-chart.js',
    'pk-sparkline': 'components/chart/sparkline.js',
    'pk-meter': 'components/chart/meter.js',
};

/**
 * Canonical list of every `pk-*` custom element tag.
 * Single source of truth for FOUCE CSS generation and any tag enumeration.
 */
export const PK_COMPONENT_TAGS: readonly string[] = Object.keys(COMPONENT_MODULE_PATHS);

/** Vite loader-build entries: output key → source module. */
export const LOADER_COMPONENT_ENTRIES: Record<string, string> = {
    'components/alert/alert': 'src/components/alert/pk-alert.ts',
    'components/state-panel/state-panel': 'src/components/state-panel/pk-state-panel.ts',
    'components/spinner/spinner': 'src/components/spinner/pk-spinner.ts',
    // Loader ships the full icon set; bundler family `components/icon.js` stays opt-in.
    'components/icon/icon': 'src/components/icon/pk-icon-loader.ts',
    'components/avatar/avatar': 'src/components/avatar/pk-avatar.ts',
    'components/badge/badge': 'src/components/badge/pk-badge.ts',
    'components/browser-frame/browser-frame': 'src/components/browser-frame/pk-browser-frame.ts',
    'components/button/button': 'src/components/button/pk-button.ts',
    'components/checkbox/checkbox': 'src/components/checkbox/pk-checkbox.ts',
    'components/checkbox-select/checkbox-select': 'src/components/checkbox-select/pk-checkbox-select.ts',
    'components/choice-cards/choice-cards': 'src/components/choice-cards/pk-choice-cards.ts',
    'components/choice-cards/choice-card': 'src/components/choice-cards/pk-choice-card.ts',
    'components/color-input/color-input': 'src/components/color-input/pk-color-input.ts',
    'components/code-block/code-block': 'src/components/code-block/pk-code-block.ts',
    'components/code-editor/code-editor': 'src/components/code-editor/pk-code-editor.ts',
    'components/input/input': 'src/components/input/pk-input.ts',
    'components/input-group/input-group': 'src/components/input-group/pk-input-group.ts',
    'components/input-group/input-group-addon': 'src/components/input-group/pk-input-group-addon.ts',
    'components/input-group/input-group-button': 'src/components/input-group/pk-input-group-button.ts',
    'components/input-group/input-group-input': 'src/components/input-group/pk-input-group-input.ts',
    'components/input-group/input-group-text': 'src/components/input-group/pk-input-group-text.ts',
    'components/input-group/input-group-textarea': 'src/components/input-group/pk-input-group-textarea.ts',
    'components/textarea/textarea': 'src/components/textarea/pk-textarea.ts',
    'components/tiptap/tiptap-editor': 'src/components/tiptap/pk-tiptap-editor.ts',
    'components/tiptap/tiptap-input': 'src/components/tiptap/pk-tiptap-input.ts',
    'components/tiptap/tiptap-content': 'src/components/tiptap/pk-tiptap-content.ts',
    'components/field/field': 'src/components/field/pk-field.ts',
    'components/separator/separator': 'src/components/separator/pk-separator.ts',
    'components/status/status': 'src/components/status/pk-status.ts',
    'components/status-label/status-label': 'src/components/status-label/pk-status-label.ts',
    'components/toggle/toggle': 'src/components/toggle/pk-toggle.ts',
    'components/toggle-group/toggle-group': 'src/components/toggle-group/pk-toggle-group.ts',
    'components/lightswitch/lightswitch': 'src/components/lightswitch/pk-lightswitch.ts',
    'components/button-group/button-group': 'src/components/button-group/pk-button-group.ts',
    'components/button-group/button-group-separator': 'src/components/button-group/pk-button-group-separator.ts',
    'components/button-group/button-group-text': 'src/components/button-group/pk-button-group-text.ts',
    'components/dialog/dialog': 'src/components/dialog/pk-dialog.ts',
    'components/popup/popup': 'src/components/popup/pk-popup.ts',
    'components/dropdown-menu/dropdown-label': 'src/components/dropdown-menu/pk-dropdown-label.ts',
    'components/dropdown-menu/dropdown-item': 'src/components/dropdown-menu/pk-dropdown-item.ts',
    'components/dropdown-menu/dropdown-separator': 'src/components/dropdown-menu/pk-dropdown-separator.ts',
    'components/dropdown-menu/dropdown-menu': 'src/components/dropdown-menu/pk-dropdown-menu.ts',
    'components/popover/popover': 'src/components/popover/pk-popover.ts',
    'components/tooltip/tooltip': 'src/components/tooltip/pk-tooltip.ts',
    'components/radio-group/radio': 'src/components/radio-group/pk-radio.ts',
    'components/radio-group/radio-group': 'src/components/radio-group/pk-radio-group.ts',
    'components/tabs/tab': 'src/components/tabs/pk-tab.ts',
    'components/tabs/tab-heading': 'src/components/tabs/pk-tab-heading.ts',
    'components/tabs/tab-panel': 'src/components/tabs/pk-tab-panel.ts',
    'components/tabs/tabs': 'src/components/tabs/pk-tabs.ts',
    'components/wizard/wizard': 'src/components/wizard/pk-wizard.ts',
    'components/wizard/wizard-step': 'src/components/wizard/pk-wizard-step.ts',
    'components/setup-checklist/setup-checklist': 'src/components/setup-checklist/pk-setup-checklist.ts',
    'components/setup-checklist/setup-step': 'src/components/setup-checklist/pk-setup-step.ts',
    'components/scroll-area/scroll-area': 'src/components/scroll-area/pk-scroll-area.ts',
    'components/select/option': 'src/components/select/pk-option.ts',
    'components/select/option-group': 'src/components/select/pk-option-group.ts',
    'components/select/select': 'src/components/select/pk-select.ts',
    'components/calendar/calendar': 'src/components/calendar/pk-calendar.ts',
    'components/date-picker/date-picker': 'src/components/date-picker/pk-date-picker.ts',
    'components/combobox/combobox': 'src/components/combobox/pk-combobox.ts',
    'components/autocomplete/autocomplete': 'src/components/autocomplete/pk-autocomplete.ts',
    'components/image-browser/image-browser': 'src/components/image-browser/pk-image-browser.ts',
    'components/time-picker/time-picker': 'src/components/time-picker/pk-time-picker.ts',
    'components/copy-button/copy-button': 'src/components/copy-button/pk-copy-button.ts',
    'components/connect/connect': 'src/components/connect/pk-connect.ts',
    'components/connect/connect-oauth': 'src/components/connect/pk-connect-oauth.ts',
    'components/data-table/data-table': 'src/components/data-table/pk-data-table.ts',
    'components/data-table/data-table-toolbar': 'src/components/data-table/pk-data-table-toolbar.ts',
    'components/editable-table/editable-table': 'src/components/editable-table/pk-editable-table.ts',
    'components/element-select/element-select': 'src/components/element-select/pk-element-select.ts',
    'components/chart/line-chart': 'src/components/chart/pk-line-chart.ts',
    'components/chart/bar-chart': 'src/components/chart/pk-bar-chart.ts',
    'components/chart/donut-chart': 'src/components/chart/pk-donut-chart.ts',
    'components/chart/funnel-chart': 'src/components/chart/pk-funnel-chart.ts',
    'components/chart/sparkline': 'src/components/chart/pk-sparkline.ts',
    'components/chart/meter': 'src/components/chart/pk-meter.ts',
};

/** Loader-only shims → real element modules for the bundler dist graph. */
const BUNDLER_SRC_OVERRIDES: Record<string, string> = {
    'src/components/icon/pk-icon-loader.ts': 'src/components/icon/pk-icon.ts',
};

/**
 * Vite `dist/` build entries for bundler cherry-picking.
 * Output paths mirror source layout, e.g. `dist/components/button/pk-button.js`.
 */
export const BUNDLER_COMPONENT_ENTRIES: Record<string, string> = Object.fromEntries(
    Object.values(LOADER_COMPONENT_ENTRIES).map((srcRel) => {
        const bundlerSrc = BUNDLER_SRC_OVERRIDES[srcRel] ?? srcRel;
        const key = bundlerSrc.replace(/^src\//, '').replace(/\.ts$/, '');
        return [key, bundlerSrc];
    }),
);

/** Tag → bundler dist subpath (relative to package root, no `./` prefix). */
export const BUNDLER_TAG_IMPORT_PATHS: Record<string, string> = Object.fromEntries(
    Object.keys(BUNDLER_COMPONENT_ENTRIES).map((key) => {
        const tag = key.split('/').pop()!;
        return [tag, `${key}.js`];
    }),
);

export type PkComponentTag = keyof typeof BUNDLER_TAG_IMPORT_PATHS;

/**
 * Short consumer entries published as `@verbb/plugin-kit-web/components/{key}.js`.
 * Each module side-effect-registers its family (compound folders register every tag).
 *
 * TipTap stays split — importing one surface must not pull the other two.
 */
export const COMPONENT_FAMILY_ENTRIES: Record<string, string> = {
    'alert': 'src/components/alert/index.ts',
    'state-panel': 'src/components/state-panel/index.ts',
    'avatar': 'src/components/avatar/index.ts',
    'badge': 'src/components/badge/index.ts',
    'browser-frame': 'src/components/browser-frame/index.ts',
    'button': 'src/components/button/index.ts',
    'button-group': 'src/components/button-group/index.ts',
    'calendar': 'src/components/calendar/index.ts',
    'checkbox': 'src/components/checkbox/index.ts',
    // Registers all six chart elements and loads Chart.js. Import `chart/pk-meter.js` alone for a meter without it.
    'chart': 'src/components/chart/index.ts',
    'checkbox-select': 'src/components/checkbox-select/index.ts',
    'choice-cards': 'src/components/choice-cards/index.ts',
    'code-block': 'src/components/code-block/index.ts',
    'code-editor': 'src/components/code-editor/index.ts',
    'color-input': 'src/components/color-input/index.ts',
    'autocomplete': 'src/components/autocomplete/index.ts',
    'combobox': 'src/components/combobox/index.ts',
    'copy-button': 'src/components/copy-button/index.ts',
    'connect': 'src/components/connect/index.ts',
    'date-picker': 'src/components/date-picker/index.ts',
    'dialog': 'src/components/dialog/index.ts',
    'dropdown-menu': 'src/components/dropdown-menu/index.ts',
    'data-table': 'src/components/data-table/index.ts',
    'editable-table': 'src/components/editable-table/index.ts',
    'element-select': 'src/components/element-select/index.ts',
    'field': 'src/components/field/index.ts',
    'icon': 'src/components/icon/index.ts',
    'image-browser': 'src/components/image-browser/index.ts',
    'input': 'src/components/input/index.ts',
    'input-group': 'src/components/input-group/index.ts',
    'lightswitch': 'src/components/lightswitch/index.ts',
    'popover': 'src/components/popover/index.ts',
    'popup': 'src/components/popup/index.ts',
    'radio-group': 'src/components/radio-group/index.ts',
    'scroll-area': 'src/components/scroll-area/index.ts',
    'select': 'src/components/select/index.ts',
    'separator': 'src/components/separator/index.ts',
    'setup-checklist': 'src/components/setup-checklist/index.ts',
    'spinner': 'src/components/spinner/index.ts',
    'status': 'src/components/status/index.ts',
    'status-label': 'src/components/status-label/index.ts',
    'tabs': 'src/components/tabs/index.ts',
    'textarea': 'src/components/textarea/index.ts',
    'time-picker': 'src/components/time-picker/index.ts',
    'tiptap-content': 'src/components/tiptap/pk-tiptap-content.ts',
    'tiptap-editor': 'src/components/tiptap/pk-tiptap-editor.ts',
    'tiptap-input': 'src/components/tiptap/pk-tiptap-input.ts',
    'toggle': 'src/components/toggle/index.ts',
    'toggle-group': 'src/components/toggle-group/index.ts',
    'tooltip': 'src/components/tooltip/index.ts',
    'wizard': 'src/components/wizard/index.ts',
};
