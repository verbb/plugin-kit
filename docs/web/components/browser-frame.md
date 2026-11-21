# Browser Frame

A browser frame puts a preview inside a browser window, so people can tell at a glance that they're looking at their site rather than the control panel. Use it for live previews of front-end output, such as a form, a block of templated content or an email's web version.

## Window Dots

The three dots on the left are `neutral` grey by default, which keeps the frame quiet beside control panel colours. Use `dots="color"` for the red, amber and green of a desktop window, for example in marketing screenshots, or `dots="none"` to drop them.

<ComponentPreview src="./examples/browser-frame-dots.preview.web.ts" />

## Address and Actions

`url` is the text in the address bar. Set `href` as well to make it a link that opens the page in a new tab. Set `refreshable` for a Refresh button, which reloads a page from `src` and fires `pk-refresh` so you can refresh slotted content yourself.

The Refresh button and the device buttons share one style, icon buttons on a grey pill. Put any extra buttons in the `actions` slot as `pk-button` with `variant="transparent"`, and they take the same height and corners.

<ComponentPreview src="./examples/browser-frame-link.preview.web.ts" />

## Devices

Set `devices` to add desktop, tablet and phone buttons to the bar. Tablet and phone narrow the preview to `--pk-browser-frame-tablet-width` (768px) and `--pk-browser-frame-phone-width` (390px), and `pk-change` fires when the device changes. Set `device` to choose the starting width.

<ComponentPreview src="./examples/browser-frame-devices.preview.web.ts" />

## Pages in an Iframe

Set `src` to load a page in an iframe instead of showing the slotted content. The loading line runs until the page loads, and `reload()` loads it again. The iframe is `--pk-browser-frame-height` tall (32rem by default), takes its accessible name from `frame-title` or the address, and can be restricted with `sandbox`. Set `loading` yourself to show the line while you fetch slotted content.

```html
<pk-browser-frame
    url="example.com/products/sample"
    src="/actions/my-plugin/preview"
    frame-title="Form preview"
    devices
></pk-browser-frame>
```

<!-- pk-api:begin -->

## API

### Slots

| Name | Description |
| --- | --- |
| `(default)` | Preview content, used when `src` is empty. |
| `actions` | Extra buttons at the end of the address bar. Use `pk-button` with `variant="transparent"`, which takes the bar's button styling. |

### Attributes & Properties

| Name | Description |
| --- | --- |
| `desktopLabel` `desktop-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Desktop</code></small> |
| `device` | Width the preview is shown at.<br><small><strong>Type</strong> <code>PkBrowserFrameDevice</code></small><br><small><strong>Default</strong> <code>desktop</code></small> |
| `devices` | Shows the desktop, tablet and phone buttons in the bar.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `dots` | `neutral` grey dots, `color` red, amber and green dots, or `none`.<br><small><strong>Type</strong> <code>PkBrowserFrameDots</code></small><br><small><strong>Default</strong> <code>neutral</code></small> |
| `frameTitle` `frame-title` | Accessible name for the iframe. Defaults to the address.<br><small><strong>Type</strong> <code>string</code></small> |
| `href` | Makes the address a link that opens in a new tab.<br><small><strong>Type</strong> <code>string</code></small> |
| `loading` | Shows the loading line. Set automatically while a page from `src` loads.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `openLabel` `open-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Open in a new tab</code></small> |
| `phoneLabel` `phone-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Phone</code></small> |
| `refreshable` | Shows a Refresh button in the bar. It reloads a page from `src` and fires `pk-refresh`.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `refreshLabel` `refresh-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Refresh</code></small> |
| `sandbox` | Iframe sandbox tokens. Leave unset for none.<br><small><strong>Type</strong> <code>string \| undefined</code></small> |
| `src` | Page to load in an iframe instead of the slotted content.<br><small><strong>Type</strong> <code>string</code></small> |
| `tabletLabel` `tablet-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Tablet</code></small> |
| `url` | Address shown in the bar.<br><small><strong>Type</strong> <code>string</code></small> |

### Events

| Name | Description |
| --- | --- |
| `load` | The page loaded from `src` finished loading. |
| `pk-change` | The device changed through the device buttons. |
| `pk-refresh` | The Refresh button was pressed. A page from `src` reloads by itself; listen for this to refresh slotted content. |

### CSS Custom Properties

| Name | Description |
| --- | --- |
| `--pk-browser-frame-background` | Preview background. |
| `--pk-browser-frame-bar-background` | Address bar background. |
| `--pk-browser-frame-height` | Height of the iframe. Slotted content sizes itself. |
| `--pk-browser-frame-phone-width` | Preview width for the phone device. |
| `--pk-browser-frame-radius` | Window corner radius. |
| `--pk-browser-frame-tablet-width` | Preview width for the tablet device. |

### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `actions` | The Refresh button and slotted actions. | `::part(actions)` |
| `address` | The address text or link. | `::part(address)` |
| `bar` | The address bar. | `::part(bar)` |
| `base` | Window container. | `::part(base)` |
| `content` | The preview itself. | `::part(content)` |
| `devices` | The device buttons. | `::part(devices)` |
| `dots` | The three window dots. | `::part(dots)` |
| `frame` | The iframe, when `src` is set. | `::part(frame)` |
| `progress` | The loading line under the bar. | `::part(progress)` |
| `viewport` | Area around the preview, visible at tablet and phone widths. | `::part(viewport)` |

<!-- pk-api:end -->
