# Code Block

A code block shows read-only code, such as the Twig a plugin generates for someone to paste into their templates, with syntax highlighting and a copy button in the corner. It's dark by default, so a code sample always looks like one, and it suits both a full-width field and a narrow side panel.

For a single value someone pastes into a setting, such as an API key or a webhook URL, use a read-only `Input` with a `CopyButton` in its end slot. For code people edit, use `CodeEditor`.

## Basic Usage

Pass the code to `<CodeBlock>` as `code` and set `language` to `twig`, `html`, `json`, `shell` or `http`. Long lines scroll, with a fade under the copy button while there's more, and `wrap` wraps them instead, which suits a narrow panel. `label` adds a header such as a filename, `max-height` limits how tall the block gets, and `appearance="light"` gives a white block with the same layout.

<ComponentPreview src="./examples/code-block-basic.preview.vue.ts" />

The copy button shows a tick with “Copied” for two seconds and fires `pk-copy`. If the browser blocks the clipboard, the block selects the code, says “Press ⌘C” or “Press Ctrl+C”, and fires `pk-copy-error`. The [web component docs](/web/components/code-block) cover each option in more detail.

<!-- pk-api:begin -->

## API

### Props

| Name | Description |
| --- | --- |
| `appearance` | Dark (the default) or a white block with the same layout.<br><small><strong>Type</strong> <code>PkCodeBlockAppearance</code></small><br><small><strong>Default</strong> <code>dark</code></small> |
| `code` | Code to show. When empty, the element's text content is shown instead.<br><small><strong>Type</strong> <code>string</code></small> |
| `copiedLabel` | Shown and announced for two seconds after copying.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copied</code></small> |
| `copyFailedLabel` | Shown and announced when copying fails. Defaults to the platform's copy shortcut, such as “Press ⌘C”.<br><small><strong>Type</strong> <code>string</code></small> |
| `copyLabel` | Copy button's accessible name, also shown as text in the header.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copy</code></small> |
| `hideCopy` | Hides the copy button.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `label` | Header text, such as a filename. Also names the scrolling region for assistive technology.<br><small><strong>Type</strong> <code>string</code></small> |
| `language` | Highlighting rules: `twig` (including HTML), `html`, `json`, `shell`, `http` or `text` for none.<br><small><strong>Type</strong> <code>PkCodeBlockLanguage</code></small><br><small><strong>Default</strong> <code>text</code></small> |
| `maxHeight` | Tallest the code gets before it scrolls, as a CSS length such as `340px`.<br><small><strong>Type</strong> <code>string</code></small> |
| `regionLabel` | Accessible name of the scrolling region when there's no `label`.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Code</code></small> |
| `wrap` | Wraps long lines instead of scrolling. Use it in narrow panels.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |

### Events

| Name | Description |
| --- | --- |
| `@pk-copy` | Emitted when the code is copied |
| `@pk-copy-error` | Emitted when copying fails. The code is selected so it can be copied from the keyboard. |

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
