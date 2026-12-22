# Avatar

Avatar shows a person as their photo, or as their initials in a circle. Use it beside a name in tables, lists and page headings, so the same person looks the same on every screen. For a state or count, use [Badge](/web/components/badge) or [Status](/web/components/status) instead.

## Styles

The style says who the person is. Set `user-id` for someone with a Craft account, and their initials are white on one of eight colours, picked by the ID so it doesn't change when they're renamed. Leave it out for someone without an account, such as a guest or a deleted user, and their initials are outlined. A `photo` replaces the initials in either case, and the initials come back if it doesn't load.

<ComponentPreview src="./examples/avatar-styles.preview.web.ts" />

Pass `user-id` only for an active or pending user. Craft Commerce creates an inactive user for each guest who checks out, and they should be outlined. In PHP, `$user->getIsCredentialed()` tells the two apart.

Set `icon` to a registered icon name for something that isn't a person, such as an API client. For a glyph that isn't in the registry, put an SVG or `<pk-icon>` in the `icon` slot instead.

## Sizes

Avatars are 32px by default, for lists and tables with a second line. Use `20` inside a line of text, `24` for compact lists and one-line table rows, and `48` at the top of a person's page.

<ComponentPreview src="./examples/avatar-sizes.preview.web.ts" />

## Initials

Initials are the first letters of the first two words in `full-name`, or “?” without a name. Set `initials` when the server has already worked them out.

Avatars are decorative and hidden from assistive technology, so always show the person's name beside one. The outline isn't announced either, so add a “Guest” label where it matters that someone has no account.

## Table Cells

Avatar carries its own styles, so it works in a [Data Table](/web/components/data-table) cell, where page styles don't reach.

```js
import { html } from 'lit';

table.columns = [{
    id: 'name',
    label: 'Customer',
    renderCell: ({ row }) => html`<pk-avatar full-name=${row.name} .userId=${row.userId}></pk-avatar> ${row.name}`,
}];
```

<!-- pk-api:begin -->

## API

### Slots

| Name | Description |
| --- | --- |
| `icon` | Custom icon, used in place of `icon`. |

### Attributes & Properties

| Name | Description |
| --- | --- |
| `fullName` `full-name` | The person's name, which gives their initials.<br><small><strong>Type</strong> <code>string</code></small> |
| `icon` | Registered icon name, for something that isn't a person. A custom `icon` slot takes precedence.<br><small><strong>Type</strong> <code>string</code></small> |
| `initials` | Initials to show in place of the ones from `fullName`, such as initials the server worked out.<br><small><strong>Type</strong> <code>string</code></small> |
| `photo` | Photo URL. The initials show when there isn't one, or when it doesn't load.<br><small><strong>Type</strong> <code>string</code></small> |
| `size` | Size in pixels: 20, 24, 32 or 48.<br><small><strong>Type</strong> <code>PkAvatarSize</code></small><br><small><strong>Default</strong> <code>32</code></small> |
| `userId` `user-id` | The Craft user ID of someone with an account, which fills the avatar and picks its colour. Leave it out for anyone without an account, including the inactive users Craft Commerce creates for guest customers.<br><small><strong>Type</strong> <code>number \| null</code></small><br><small><strong>Default</strong> <code>null</code></small> |

### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `base` | The circle. | `::part(base)` |
| `photo` | The photo, when it's shown. | `::part(photo)` |

### Dependencies

This component registers the following elements when it loads.

| Name | Description |
| --- | --- |
| `pk-icon` | Icon for `icon`. |

<!-- pk-api:end -->
