# Choice Cards

`ChoiceCards` and `ChoiceCard` wrap [`pk-choice-cards`](/web/components/choice-cards), a group of bordered cards for choosing one option, or several with `multiple`. The web component page covers when to use them, columns, joined layouts, media, badges, disabled cards and keyboard behaviour.

Give each `ChoiceCard` a `value`, its title as children and a description in `slot="description"`. Pass the selected value as `value` and update it from `onPkChange`, whose `detail.value` is the new value. Set `columns={3}` for a row, `columns="auto"` for a wrapping grid, and `joined` to share borders.

<ComponentPreview src="./examples/choice-cards-basic.preview.tsx" />

## Choosing Several

With `multiple`, `value` is an array of strings and each card shows a checkbox. Each selected value is submitted as its own form entry. Put an image in `slot="media"` with `mediaPosition="top"` on the card to show it above the text, and use `indicator="end"` to move the checkbox to the card's top corner.

<ComponentPreview src="./examples/choice-cards-multiple.preview.tsx" />

<!-- pk-api:begin -->

## API

### ChoiceCards

#### Slots

| Name | Description |
| --- | --- |
| `label` | Group label |
| `instructions` | Instructions text |
| `hint` | Alias for `instructions` |
| `(default)` | `pk-choice-card` items |

#### Props

| Name | Description |
| --- | --- |
| `ariaLabel` | Accessible name for the group when it has no visible label.<br><small><strong>Type</strong> <code>string \| null</code></small><br><small><strong>Default</strong> <code>null</code></small> |
| `columns` | Number of columns, from 1 to 6, or `auto` to fit as many cards to a row as `--pk-choice-cards-min-width` allows. Fixed columns drop to one column when the cards would be narrower than the minimum width.<br><small><strong>Type</strong> <code>PkChoiceCardsColumns</code></small><br><small><strong>Default</strong> <code>1</code></small> |
| `customError` | Custom validation message; also settable via `setCustomValidity()`.<br><small><strong>Type</strong> <code>string \| null</code></small><br><small><strong>Default</strong> <code>null</code></small> |
| `defaultValue` | Initial value, reflected as the `value` attribute and restored when the form resets. Use a JSON array, such as `value='["oak","walnut"]'`, to select several cards in a `multiple` group.<br><small><strong>Type</strong> <code>string[]</code></small><br><small><strong>Default</strong> <code>[]</code></small> |
| `disabled` | Disables the control and excludes it from constraint validation.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `indicator` | Where each card shows its radio or checkbox, either `start`, `end` (the top corner) or `none`. A `multiple` group always shows its checkboxes, so `none` applies only to a single group.<br><small><strong>Type</strong> <code>PkChoiceCardsIndicator</code></small><br><small><strong>Default</strong> <code>start</code></small> |
| `instructions` | Instructions shown under the label.<br><small><strong>Type</strong> <code>string</code></small> |
| `invalid` | Marks the group invalid (visual and ARIA).<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `isInvalid` | Alias for `invalid`. |
| `joined` | Removes the gap so the cards share borders, with only the outer corners rounded. Applies to one column, or one row with as many columns as cards. A joined row becomes a joined stack when it drops to one column, and `columns="auto"` or a wrapping grid stays apart.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `label` | Group label.<br><small><strong>Type</strong> <code>string</code></small> |
| `multiple` | Allows several cards to be selected, each shown with a checkbox.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `name` | Name submitted with form data.<br><small><strong>Type</strong> <code>string \| null</code></small><br><small><strong>Default</strong> <code>null</code></small> |
| `required` | Marks the control as required for form submission.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `size` | `sm` suits compact preset tiles with a short hint.<br><small><strong>Type</strong> <code>PkChoiceCardsSize</code></small><br><small><strong>Default</strong> <code>default</code></small> |
| `value` | The selected value. It's a string in a single group, or an array of strings with `multiple`, where each selected value is submitted as its own form entry.<br><small><strong>Type</strong> <code>PkChoiceCardsValue</code></small> |

#### Methods

| Name | Description |
| --- | --- |
| `checkValidity()` | Runs constraint validation without showing the browser UI. |
| `reportValidity()` | Runs constraint validation and shows the browser UI when invalid. |
| `resetValidity()` | Clears custom errors and re-syncs validity state. |
| `setCustomValidity(message: string)` | Sets or clears a custom validation message. |

#### Events

| Name | Description |
| --- | --- |
| `onChange` | When the selection changes |
| `onInput` | When the selection changes |
| `onPkChange` | When the selection changes. `{ value: string \| string[] }` Some facades also expose value sugar via `onChange`. |

#### CSS Custom Properties

| Name | Description |
| --- | --- |
| `--pk-choice-cards-gap` | Space between cards. Defaults to 0.5rem, or 0.375rem with `size="sm"`. |
| `--pk-choice-cards-min-width` | Narrowest a card gets before the grid wraps (`columns="auto"`) or drops to one column (fixed columns). Defaults to 180px, or 110px with `size="sm"`. |
| `--pk-choice-cards-padding` | Padding inside each card. |
| `--pk-choice-cards-selected-background` | Background of a selected card. |
| `--pk-choice-cards-selected-color` | Border, ring and indicator colour of a selected card. |

#### Custom States

| Name | Description | CSS selector |
| --- | --- | --- |
| `disabled` | The control is disabled. | `:state(disabled)` |
| `invalid` | The control currently fails constraint validation. | `:state(invalid)` |
| `optional` | The control is not required. | `:state(optional)` |
| `required` | The control is required. | `:state(required)` |
| `user-invalid` | Invalid after the user has interacted with the control. | `:state(user-invalid)` |
| `user-valid` | Valid after the user has interacted with the control. | `:state(user-valid)` |
| `valid` | The control currently passes constraint validation. | `:state(valid)` |

#### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `cards` | Cards container | `::part(cards)` |
| `form-control` | Form control wrapper | `::part(form-control)` |
| `instructions` | Instructions text | `::part(instructions)` |
| `label` | Label text | `::part(label)` |

#### Dependencies

This component registers the following elements when it loads.

| Name | Description |
| --- | --- |
| `pk-choice-card` | — |

### ChoiceCard

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | The card's title |
| `description` | Supporting text, read as the control's description |
| `media` | An icon, logo, image or illustration |
| `badge` | A short status label after the title, such as “Recommended” |

#### Props

| Name | Description |
| --- | --- |
| `checked` | Whether the card is selected. Set by `pk-choice-cards` from its value.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `disabled` | Disables the card and removes it from the tab order.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `disabledReason` | Why the card is disabled. Shown in a tooltip and read as part of the card's description.<br><small><strong>Type</strong> <code>string</code></small> |
| `mediaPosition` | Places the `media` slot beside the text (`start`) or above it (`top`).<br><small><strong>Type</strong> <code>PkChoiceCardMediaPosition</code></small><br><small><strong>Default</strong> <code>start</code></small> |
| `value` | Value submitted when this card is selected. Give every card a non-empty value, such as `none` for a “None” card.<br><small><strong>Type</strong> <code>string</code></small> |

#### Methods

| Name | Description |
| --- | --- |
| `focusControl(options: FocusOptions)` | Focuses the card's input. |

#### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `badge` | Badge wrapper | `::part(badge)` |
| `base` | The card | `::part(base)` |
| `body` | Wrapper for the title and description | `::part(body)` |
| `description` | Description wrapper | `::part(description)` |
| `indicator` | The radio circle or checkbox square | `::part(indicator)` |
| `input` | The native radio or checkbox input, visually hidden | `::part(input)` |
| `media` | Media wrapper | `::part(media)` |
| `title` | Title row, holding the title and badge | `::part(title)` |

#### Dependencies

This component registers the following elements when it loads.

| Name | Description |
| --- | --- |
| `pk-tooltip` | — |

<!-- pk-api:end -->
