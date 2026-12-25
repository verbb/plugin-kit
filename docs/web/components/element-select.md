# Element Select

Element Select is Craft's own element field input for elements of one or several types, such as an entry, an asset and a user in the same list. The chosen elements are Craft's chips, with their edit, replace, move and remove actions, and the button opens Craft's element picker with a menu for the element type above its sidebar.

Each type gets the picker Craft would show for that type alone, with its sources, custom sources, columns, filters, sites and buttons. What's been picked is listed at the bottom of the picker, and stays picked while someone searches or moves between sources and types. With one element type, the button opens Craft's picker as it is.

It works only in Craft's control panel, because it runs on Craft's own scripts and styles. That's also why there are no live previews on this page. To choose a photo or icon that doesn't come from Craft, use [Image Browser](/web/components/image-browser).

## Element Types

Pass the element types in the order the menu should list them. In JavaScript, set the `elementTypes` property.

```js
import '@verbb/plugin-kit-web/components/element-select.js';

const select = document.querySelector('pk-element-select');

select.elementTypes = [
    { type: 'craft\\elements\\Entry' },
    { type: 'craft\\elements\\Asset', sources: ['volume:b4ab4b2f-0a4c-4f6c-9d8e-0f6f7a2f7a10'] },
    { type: 'craft\\elements\\User', label: 'Customers' },
];
```

In a template, pass JSON.

```twig
<pk-element-select
    name="related"
    selection-label="{{ 'Add'|t('my-plugin') }}"
    element-types="{{ [{ type: 'craft\\\\elements\\\\Entry' }, { type: 'craft\\\\elements\\\\User' }]|json_encode }}"
    value="{{ related|map(element => { id: element.id, type: className(element), siteId: element.siteId })|json_encode }}"
></pk-element-select>
```

An element type takes these settings:

- `type` is the element class.
- `label` is its name in the menu. Craft's plural name for the type is used without one.
- `sources` limits it to some source keys. Every source the person can see is offered without it.
- `criteria` is element query criteria to apply to every source.
- `condition` is an element condition config to apply to every source.

## Value

The value is a list of `{ id, type, siteId }`, in order. The type is needed because an ID alone doesn't say what kind of element it is, and `siteId` can be left out for the current site.

It fires `pk-change` when someone changes it.

```js
select.addEventListener('pk-change', (event) => {
    save(event.detail.value.map(({ id }) => id));
});
```

Set `name` to submit the IDs with the surrounding form, as `name[]`. An empty value is submitted when nothing is chosen.

An element that Craft can't show, such as one that's been deleted, isn't listed but stays in the value, so opening and saving a page can't lose it.

## Limits and Order

Set `limit` to the most elements someone can choose. The button is hidden once they're chosen. Set `sortable` to let them be dragged into order, or moved from their menus. Set `disabled-element-ids` for elements that can't be picked, besides the ones already chosen.

When `disabled`, the elements are listed without their actions or the button.

## Permissions

Craft's picker can list elements the person can't view, as it does in an entry's fields. On Craft 5.11.2 and later, pass the `restricted-modal` context to list only the entries and assets they can view. Always check the submitted elements on the server too.

```js
select.modalSettings = { context: 'restricted-modal' };
```

## Opening the Picker Yourself

Use `createElementSelectorModal()` to open the picker from your own button. It takes the element types and Craft's element selector settings, and returns Craft's modal. Each element passed to `onSelect` is Craft's element info with its `elementType` added.

```js
import { createElementSelectorModal } from '@verbb/plugin-kit-web/components/element-select.js';

createElementSelectorModal([
    { type: 'craft\\elements\\Entry' },
    { type: 'craft\\elements\\Asset' },
], {
    multiSelect: true,
    storageKey: 'myPlugin.related',
    onSelect: (elements) => {
        elements.forEach(({ id, label, elementType }) => console.log(id, label, elementType));
    },
});
```

Set `storageKey` here or `storage-key` on the control to have the browser remember the last element type and source. The modal stays on the page when it's closed, so call its `show()` method to open it again, and `destroy()` once it's no longer needed.

<!-- pk-api:begin -->

## API

### Attributes & Properties

| Name | Description |
| --- | --- |
| `disabled` | Show the chosen elements without letting them be changed.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `disabledElementIds` `disabled-element-ids` | Elements that can't be picked, besides the ones already chosen.<br><small><strong>Type</strong> <code>number[]</code></small><br><small><strong>Default</strong> <code>[]</code></small> |
| `elementTypes` `element-types` | The element types to pick from, in menu order. As an attribute, a JSON array.<br><small><strong>Type</strong> <code>PkElementSelectType[]</code></small><br><small><strong>Default</strong> <code>[]</code></small> |
| `limit` | The most elements that can be chosen.<br><small><strong>Type</strong> <code>number \| null</code></small><br><small><strong>Default</strong> <code>null</code></small> |
| `modalSettings` | Further settings for Craft's element selector modal.<br><small><strong>Type</strong> <code>Record&lt;string, unknown&gt;</code></small><br><small><strong>Default</strong> <code>{}</code></small> |
| `name` | Submits the chosen element IDs with the surrounding form, as `name[]`.<br><small><strong>Type</strong> <code>string</code></small> |
| `selectionLabel` `selection-label` | The button's text. Craft's “Choose” is used without one.<br><small><strong>Type</strong> <code>string</code></small> |
| `sortable` | Let the chosen elements be dragged into order.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `storageKey` `storage-key` | Remembers the last element type and source in the browser, under this name.<br><small><strong>Type</strong> <code>string</code></small> |
| `value` | The chosen elements, in order. As an attribute, a JSON array.<br><small><strong>Type</strong> <code>PkElementSelectItem[]</code></small><br><small><strong>Default</strong> <code>[]</code></small> |

### Events

| Name | Description |
| --- | --- |
| `change` | — |
| `pk-change` | The chosen elements changed. `{ value: PkElementSelectItem[] }` |

<!-- pk-api:end -->
