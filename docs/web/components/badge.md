# Badge

Badge displays a short label inside a tinted capsule, with an optional status dot or icon before it. Use it for states, counts and categories such as Up to date, 2 waiting or Templates only, including inside table cells and headings. A badge can also be a link or a button when it leads somewhere, such as the list of failures it counts. Use [Status Label](/web/components/status-label) for Craft's uppercase status treatment in [Data Table](/web/components/data-table) status columns, and [Status](/web/components/status) for a standalone dot beside existing content.

## Markers

Set `marker` to `dot` for a status dot in the badge's colour, or to `icon` with a registered `icon` name for a leading icon. The default is `none`, which shows only the label. Add `uppercase` for Craft's status label treatment, which sets uppercase text a size smaller. The casing is visual only, so the content keeps its original casing.

<ComponentPreview src="./examples/badge-markers.preview.web.ts" />

The icon follows the label's colour. For a glyph that isn't in the registry, such as an outline icon, put an SVG or `<pk-icon>` in the `icon` slot instead of setting `icon`.

## Shapes

The default `round` shape is a full capsule, matching Craft's status labels. `square` gives the badge small rounded corners, which suits tags and categories. When a long label wraps, a round badge keeps a radius of half its single-line height. Set `--pk-badge-radius` for a different radius on either shape.

<ComponentPreview src="./examples/badge-shapes.preview.web.ts" />

## Colours

Set `variant` to a named colour for the tinted background, darker text and dot. `green`, `orange`, `red`, `blue` and `gray` match Craft's status colours, and the default is `gray`. Badge accepts the same values as Status and Status Label, including semantic statuses such as `active`, `pending` and `disabled`, and unrecognised values use gray. Always include meaningful text so colour isn't the only way to identify the state.

<ComponentPreview src="./examples/badge-colours.preview.web.ts" />

## Links and Buttons

Set `href` to render the badge as a link, with optional `target` and `rel`. Add `button` to render it as a button instead, then listen for `click` on the element. Both darken their tint on hover and show the focus ring under keyboard focus. Click events and attributes such as `data-*` stay on the `pk-badge` element, so delegated handlers that look for them keep working.

<ComponentPreview src="./examples/badge-interactive.preview.web.ts" />

The visible label is the accessible name. The dot and icon are hidden from assistive technology because the label already conveys the state. A plain badge is descriptive text, not a live announcement, so pair it with an announcement elsewhere if a change needs to be read out.

## Selected Surfaces

On a dark selected surface, set `--pk-badge-color: white`, `--pk-badge-neutral-tint: white` and `--pk-status-ring: white` on the container. The coloured tint stays visible behind the label. `--pk-badge-background` replaces the complete background when a custom surface needs it.

<!-- pk-api:begin -->

## API

### Slots

| Name | Description |
| --- | --- |
| `(default)` | Badge text. |
| `icon` | Custom icon for `marker="icon"`, used in place of `icon`. |

### Attributes & Properties

| Name | Description |
| --- | --- |
| `button` | Renders the badge as a button. Ignored when `href` is set.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `href` | Renders the badge as a link to this URL.<br><small><strong>Type</strong> <code>string \| undefined</code></small> |
| `icon` | Registered icon name for `marker="icon"`. A custom `icon` slot takes precedence.<br><small><strong>Type</strong> <code>string</code></small> |
| `marker` | Leading marker: a status dot in the variant's colour, an icon, or nothing.<br><small><strong>Type</strong> <code>PkBadgeMarker</code></small><br><small><strong>Default</strong> <code>none</code></small> |
| `rel` | Link `rel` when `href` is set.<br><small><strong>Type</strong> <code>string \| undefined</code></small> |
| `shape` | `round` is a full capsule like Craft's status labels; `square` has small rounded corners.<br><small><strong>Type</strong> <code>PkBadgeShape</code></small><br><small><strong>Default</strong> <code>round</code></small> |
| `target` | Link `target` when `href` is set.<br><small><strong>Type</strong> <code>string \| undefined</code></small> |
| `uppercase` | Shows the label in uppercase, like Craft's status labels. The casing is visual only.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `variant` | Status or named colour for the tint, text and dot. Unknown values use gray.<br><small><strong>Type</strong> <code>PkBadgeVariant</code></small><br><small><strong>Default</strong> <code>gray</code></small> |

### CSS Custom Properties

| Name | Description |
| --- | --- |
| `--pk-badge-background` | Complete background override. |
| `--pk-badge-color` | Text and icon colour override. |
| `--pk-badge-font-size` | Label size. Defaults to 0.75rem, or 0.6875rem with `uppercase`. |
| `--pk-badge-icon-size` | Icon size for `marker="icon"`. Defaults to 0.75rem. |
| `--pk-badge-neutral-tint` | Base tint for gray badges; use white on dark selected surfaces. |
| `--pk-badge-radius` | Corner radius override for either shape. |

### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `base` | Badge container: a span, link or button. | `::part(base)` |
| `label` | Visible label. | `::part(label)` |
| `marker` | Wrapper around the dot or icon. | `::part(marker)` |

### Dependencies

This component registers the following elements when it loads.

| Name | Description |
| --- | --- |
| `pk-icon` | Icon for `marker="icon"`. |
| `pk-status` | Dot for `marker="dot"`. |

<!-- pk-api:end -->
