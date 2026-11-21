# Browser Frame

`BrowserFrame` wraps [`pk-browser-frame`](/web/components/browser-frame), which puts a preview inside a browser window with an address bar. The web component page covers the window dots, address links, actions, device widths and iframe pages.

Pass the preview as children, or set `src` to load a page in an iframe. Set `devices` for desktop, tablet and phone buttons, and listen with `onPkChange` to follow the chosen width.

<ComponentPreview src="./examples/browser-frame-devices.preview.tsx" />

<!-- pk-api:begin -->

## API

### Slots

| Name | Description |
| --- | --- |
| `(default)` | Preview content, used when `src` is empty. |
| `actions` | Extra buttons at the end of the address bar. Use `pk-button` with `variant="transparent"`, which takes the bar's button styling. |

### Props

| Name | Description |
| --- | --- |
| `desktopLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Desktop</code></small> |
| `device` | Width the preview is shown at.<br><small><strong>Type</strong> <code>PkBrowserFrameDevice</code></small><br><small><strong>Default</strong> <code>desktop</code></small> |
| `devices` | Shows the desktop, tablet and phone buttons in the bar.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `dots` | `neutral` grey dots, `color` red, amber and green dots, or `none`.<br><small><strong>Type</strong> <code>PkBrowserFrameDots</code></small><br><small><strong>Default</strong> <code>neutral</code></small> |
| `frameTitle` | Accessible name for the iframe. Defaults to the address.<br><small><strong>Type</strong> <code>string</code></small> |
| `href` | Makes the address a link that opens in a new tab.<br><small><strong>Type</strong> <code>string</code></small> |
| `loading` | Shows the loading line. Set automatically while a page from `src` loads.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `openLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Open in a new tab</code></small> |
| `phoneLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Phone</code></small> |
| `refreshable` | Shows a Refresh button in the bar. It reloads a page from `src` and fires `pk-refresh`.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `refreshLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Refresh</code></small> |
| `sandbox` | Iframe sandbox tokens. Leave unset for none.<br><small><strong>Type</strong> <code>string \| undefined</code></small> |
| `src` | Page to load in an iframe instead of the slotted content.<br><small><strong>Type</strong> <code>string</code></small> |
| `tabletLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Tablet</code></small> |
| `url` | Address shown in the bar.<br><small><strong>Type</strong> <code>string</code></small> |

### Events

| Name | Description |
| --- | --- |
| `onLoad` | The page loaded from `src` finished loading. |
| `onPkChange` | The device changed through the device buttons. Some facades also expose value sugar via `onChange`. |
| `onPkRefresh` | The Refresh button was pressed. A page from `src` reloads by itself; listen for this to refresh slotted content. |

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
