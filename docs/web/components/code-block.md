# Code Block

A code block shows read-only code, such as the Twig a plugin generates for someone to paste into their templates, with syntax highlighting and a copy button in the corner. It's dark by default, so a code sample always looks like one, and it suits both a full-width field and a narrow side panel.

For a single value someone pastes into a setting, such as an API key or a webhook URL, use a read-only [Input](/web/components/input) with a [Copy Button](/web/components/copy-button) in its end slot, so it looks like the field it goes into. For code people edit, use [Code Editor](/web/components/code-editor).

## Basic Usage

Set `language` and write the code between the tags, or set it with `code`. The block ignores the blank lines around text content and the indent every line shares, so the code can be indented to match the surrounding markup. Escape `<`, `>` and `&` in text content as you would in any HTML. When a template outputs generated code, set `code` instead, which Twig escapes for you.

<ComponentPreview src="./examples/code-block-basic.preview.web.ts" />

The copy button copies the code and shows a tick with “Copied” for two seconds. If the browser blocks the clipboard, the block selects the code and the button says “Press ⌘C”, or “Press Ctrl+C” off a Mac, so it can be copied from the keyboard. Its accessible name stays “Copy”, and a live region announces the result. `hide-copy` removes the button.

## Languages

`language` sets the highlighting rules. `twig` covers Twig with HTML around it, and `html`, `json`, `shell` and `http` cover the rest. `http` suits a request line such as `GET /actions/plugin/search?q=example`. The default, `text`, shows the code without highlighting.

## Long Lines

Long lines scroll sideways by default, which keeps the code's shape. While there's more to the right, the line fades out under the copy button. In a narrow panel, `wrap` wraps long lines instead. A wrapped line hangs two characters past its own indent, so it doesn't read as a new line, and only the first line or two wrap around the copy button.

<ComponentPreview src="./examples/code-block-wrap.preview.web.ts" />

## Header and Maximum Height

`label` adds a header, such as a filename, and moves the copy button into it with “Copy” as text. Under a field label or a tab, which already name the code, leave it out. `max-height` limits how tall the block gets, and longer code scrolls while the copy button stays in place.

<ComponentPreview src="./examples/code-block-header.preview.web.ts" />

The scrolling region can take keyboard focus, so people can scroll it with the arrow keys. It's named by `label`, or by `region-label` (“Code” by default) when there's no header.

## Light Appearance

`appearance="light"` gives a white block with a border, with the same fade, copy button and syntax roles. Use it where a dark block would be too heavy, such as among several short snippets in a light panel.

<ComponentPreview src="./examples/code-block-appearance.preview.web.ts" />

## Colours

Each syntax role has a custom property: `--pk-syntax-keyword`, `--pk-syntax-string`, `--pk-syntax-property`, `--pk-syntax-number`, `--pk-syntax-function`, `--pk-syntax-delimiter`, `--pk-syntax-punctuation` and `--pk-syntax-comment`. Each appearance sets them on the element, so override them with a selector for the element, such as `pk-code-block[appearance='light']`. Every default clears 4.5:1 contrast against its background.

<!-- pk-api:begin -->

## API

### Attributes & Properties

| Name | Description |
| --- | --- |
| `appearance` | Dark (the default) or a white block with the same layout.<br><small><strong>Type</strong> <code>PkCodeBlockAppearance</code></small><br><small><strong>Default</strong> <code>dark</code></small> |
| `code` | Code to show. When empty, the element's text content is shown instead.<br><small><strong>Type</strong> <code>string</code></small> |
| `copiedLabel` `copied-label` | Shown and announced for two seconds after copying.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copied</code></small> |
| `copyFailedLabel` `copy-failed-label` | Shown and announced when copying fails. Defaults to the platform's copy shortcut, such as “Press ⌘C”.<br><small><strong>Type</strong> <code>string</code></small> |
| `copyLabel` `copy-label` | Copy button's accessible name, also shown as text in the header.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copy</code></small> |
| `hideCopy` `hide-copy` | Hides the copy button.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `label` | Header text, such as a filename. Also names the scrolling region for assistive technology.<br><small><strong>Type</strong> <code>string</code></small> |
| `language` | Highlighting rules: `twig` (including HTML), `html`, `json`, `shell`, `http` or `text` for none.<br><small><strong>Type</strong> <code>PkCodeBlockLanguage</code></small><br><small><strong>Default</strong> <code>text</code></small> |
| `maxHeight` `max-height` | Tallest the code gets before it scrolls, as a CSS length such as `340px`.<br><small><strong>Type</strong> <code>string</code></small> |
| `regionLabel` `region-label` | Accessible name of the scrolling region when there's no `label`.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Code</code></small> |
| `wrap` | Wraps long lines instead of scrolling. Use it in narrow panels.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |

### Events

| Name | Description |
| --- | --- |
| `pk-copy` | Emitted when the code is copied |
| `pk-copy-error` | Emitted when copying fails. The code is selected so it can be copied from the keyboard. |

### CSS Custom Properties

| Name | Description |
| --- | --- |
| `--pk-code-block-background` | Block background. |
| `--pk-code-block-border-color` | Block edge colour. Transparent on the dark block. |
| `--pk-code-block-color` | Plain code colour. |
| `--pk-code-block-copy-tint` | Colour mixed into the block background for the copy button on the dark block. |
| `--pk-code-block-header-background` | Header background. |
| `--pk-code-block-header-color` | Header label colour. |
| `--pk-code-block-max-height` | Tallest the code gets before it scrolls. `max-height` sets it too. |
| `--pk-code-block-radius` | Block corner radius. |
| `--pk-syntax-comment` | Twig, HTML and shell comments. |
| `--pk-syntax-delimiter` | Twig and HTML delimiters, such as `{% %}` and `<`. |
| `--pk-syntax-function` | Functions, methods and Twig filters. |
| `--pk-syntax-keyword` | Twig tags, HTML tag names and shell commands. |
| `--pk-syntax-number` | Numbers, `true`, `false` and `null`. |
| `--pk-syntax-property` | Hash and JSON keys, HTML attributes and shell flags. |
| `--pk-syntax-punctuation` | Brackets, commas and operators. |
| `--pk-syntax-string` | Quoted strings and attribute values. |

### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `base` | Block wrapper | `::part(base)` |
| `code` | The `pre` element | `::part(code)` |
| `copy-button` | Copy button | `::part(copy-button)` |
| `header` | Header shown when `label` is set | `::part(header)` |
| `label` | Header label | `::part(label)` |
| `scroll` | Scrolling region around the code | `::part(scroll)` |

<!-- pk-api:end -->
