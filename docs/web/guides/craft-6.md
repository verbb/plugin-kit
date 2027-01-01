# Craft 6

Craft 6's control panel gives plugins its functions as JavaScript modules, and `window.Craft` only holds settings. `@verbb/plugin-kit-web/craft6` connects Plugin Kit to those modules, so its components keep their translations, dates, requests, element picker and keyboard handling.

Only use these entries in a plugin built for Craft 6. Nothing else in Plugin Kit imports them.

## Connect Plugin Kit to Craft

Call `installCraftHost()` once, before the page's first Plugin Kit component is used.

```ts
import { installCraftHost } from '@verbb/plugin-kit-web/craft6';

installCraftHost();
```

It supplies `t`, `sendActionRequest`, `createElementSelectorModal`, `formatDate`, `asciiString`, `escapeHtml` and Craft's date and time settings. It also sets the shared [host bridge](../../vue/app/creating-a-vue-app.md#host-bridge), so React and Vue screens don't need `createCraftHostBridge()`.

The connection is shared by every copy of Plugin Kit on the page, as two plugins can each bring their own.

Craft supplies its modules through the page's import map, so leave them out of your bundle.

```ts
// vite.config.ts
export default defineConfig({
    build: {
        rolldownOptions: {
            external: ['vue', '@craftcms/cp', '@craftcms/garnish'],
        },
    },
});
```

## Open a dialog from a script

`showDialog()` adds a `pk-dialog` to the page and returns a function that takes it away and puts the focus back where it was.

```ts
import { showDialog } from '@verbb/plugin-kit-web/craft6';

const dialog = Object.assign(document.createElement('pk-dialog'), { label: 'Edit cell', open: true });
const close = showDialog(dialog);

dialog.addEventListener('pk-after-hide', close);
```

Open dialogs join Craft's keyboard layers, so Escape and Save shortcuts don't reach the page behind them.

## Use an editor as a field control

`defineEditorControl()` turns an editor that isn't made with Vue into a Craft field control. Craft returns its own version of the value after each autosave, and the control waits until nobody is using the editor before it shows one.

```ts
import { defineEditorControl } from '@verbb/plugin-kit-web/craft6/editor-control';

export default defineEditorControl<string, { rows: number }>(async (element, { value, props, editable, change }) => {
    const input = document.createElement('textarea');
    input.rows = props.rows;
    input.value = value;
    input.disabled = !editable;
    input.addEventListener('input', () => change(input.value));
    element.append(input);

    return {
        setValue: (next) => { input.value = next; },
        setEditable: (next) => { input.disabled = !next; },
        destroy: () => input.remove(),
    };
});
```

Pass `'discrete'` as the second argument to `change()` for a click or a choice, so Craft saves without waiting for a pause in typing. Return `isBusy()` when the editor can be in use without holding the focus, such as with its own dialog open. Return `moved()` if it has to set something up again after its element moves, such as when a Matrix block is dragged.

The entry imports `vue`, which Craft supplies to the page.

## What needs Craft's older scripts

`pk-element-select` and `pk-connect-oauth` use Craft's jQuery element picker and form submission. They only work on a Craft 6 page that loads the Yii adapter's scripts. Use `hostOpenElementSelector()` from `@verbb/plugin-kit-core/host` to open Craft 6's own element picker.
