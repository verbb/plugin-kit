# Choice Cards

Choice cards present a setting's options as bordered cards, each with a title and, where it helps, a description, an icon or image, and a badge. Picking a card selects it. Use them when each option needs a sentence of explanation or a picture to be understood, such as a protection mode, a search provider or a layout. The group is single select by default, like a radio group, and `multiple` lets people pick several, like a set of checkboxes.

For a short list of options whose labels explain themselves, use [Radio Group](/web/components/radio-group), which takes far less room. A compact bar of icon or word buttons is a [Toggle Group](/web/components/toggle-group), and a long checklist is a [Checkbox Select](/web/components/checkbox-select).

## Basic Usage

Put a `pk-choice-card` in the group for each option. The card's default slot is its title, and the `description` slot holds the supporting text, which screen readers read as the card's description. `value` on the group selects a card, and the group submits the selected card's `value` under its `name`.

<ComponentPreview src="./examples/choice-cards-basic.preview.web.ts" />

No card is selected unless `value` says so, and people can't clear a single choice once they've made it. When having no choice is valid, add a card for it, such as “None” or “Off”. Give every card a non-empty `value`, such as `none`, because an empty value can't be told apart from no selection.

## Columns

Cards stack in one column by default. Set `columns` to a number from 2 to 6 to lay them out in a row or grid. When the group is too narrow for that many cards at the minimum width (180px by default), the cards drop to one column, so a row of three becomes a stack on a narrow screen.

<ComponentPreview src="./examples/choice-cards-columns.preview.web.ts" />

`columns="auto"` fits as many cards to a row as the minimum width allows and wraps the rest, which suits a longer set of options such as providers or presets. Change the minimum width with `--pk-choice-cards-min-width`, and the space between cards with `--pk-choice-cards-gap`.

## Joined

`joined` removes the gap, so the cards share their borders and only the outer corners are rounded. It applies to a single column, or to a single row where `columns` equals the number of cards. A joined row becomes a joined stack when it drops to one column. With `columns="auto"`, or a grid that wraps onto a second row, the cards stay apart, because shared borders can't line up across rows of different lengths.

<ComponentPreview src="./examples/choice-cards-joined.preview.web.ts" />

## Media and Badges

The `media` slot holds an icon, logo, image or illustration. It sits beside the text by default, and `media-position="top"` on a card puts it above the text, which suits illustrations and photos. The `badge` slot follows the title, for a short status such as “Recommended” or “In use”. A [Status Label](/web/components/status-label) works well there.

<ComponentPreview src="./examples/choice-cards-media.preview.web.ts" />

This example also sets `indicator="none"`, which hides the radio so the card's ring is the only sign of the selection. That works when the cards are clearly a set of alternatives, as logos usually are. Leave the radio in place when the cards could be mistaken for links or buttons.

## Indicator

Each card shows a radio in a single group, or a checkbox when the group is `multiple`, in the selected colour once selected. `indicator="start"` places it before the content and `indicator="end"` puts it in the card's top corner. `indicator="none"` hides it for a single group. A `multiple` group always shows its checkboxes, because without them people can't tell that several cards can be picked.

## Compact Presets

`size="sm"` reduces the padding and text size, and lowers the default minimum width to 110px, for a row of short presets with an optional hint.

<ComponentPreview src="./examples/choice-cards-compact.preview.web.ts" />

## Choosing Several

Add `multiple` to let people pick any number of cards. The group's `value` is then an array, and each selected value is submitted as its own form entry, so name the field with `[]` when Craft should receive an array. To select cards from HTML, give the `value` attribute a JSON array, such as `value='["oak","walnut"]'`.

<ComponentPreview src="./examples/choice-cards-multiple.preview.web.ts" />

The group doesn't limit how many cards can be picked. When a field has a minimum or maximum, say so in the instructions and check the value when the form is saved.

## Disabled Cards

Add `disabled` to a card that can't be chosen right now, and `disabled-reason` to say why. The reason shows in a tooltip when someone points at the card, and screen readers read it as part of the card's description. `disabled` on the group disables every card.

## Changes and Form Values

The group is a form control, so it submits its value with the closest form, resets with it and supports `required`. It fires `pk-change` with `{ value }` whenever the selection changes, followed by `input` and `change`. Listen for `pk-change` to show settings that only apply to one option.

```js
const group = document.querySelector('pk-choice-cards[name="ipMode"]');

// The password settings don't apply when only allowed IPs get in.
group.addEventListener('pk-change', (event) => {
    passwordSettings.hidden = event.detail.value === 'only';
});
```

Keep links, buttons and other interactive content out of the cards, because the whole card is the control. Put them below the group instead.

## In Craft

In a Craft control panel template, pass every label and description through the plugin's translation category, and set `value` from the stored setting.

```twig
<pk-choice-cards
    label="{{ 'IP Mode'|t('my-plugin') }}"
    instructions="{{ 'How allowed IP addresses combine with the password on protected pages.'|t('my-plugin') }}"
    name="settings[ipMode]"
    value="{{ settings.ipMode }}"
>
    {% for option in ipModeOptions %}
        <pk-choice-card value="{{ option.value }}">
            {{ option.label|t('my-plugin') }}
            <span slot="description">{{ option.description|t('my-plugin') }}</span>
        </pk-choice-card>
    {% endfor %}
</pk-choice-cards>
```

For a `multiple` group, name the field with `[]` and encode the stored values as JSON.

```twig
<pk-choice-cards name="settings[finishes][]" value="{{ settings.finishes|json_encode }}" multiple>
```

## Accessibility

A single group is a `radiogroup` with one tab stop, on the selected card or else the first card. The arrow keys move the selection between cards, skipping disabled cards and wrapping at the ends, and Home and End go to the first and last cards. A `multiple` group is a `group` in which every card is a tab stop, and Space toggles the focused card. Each card holds a native radio or checkbox named by the card's title and described by its description, and a focused card shows a focus ring around the whole card. Name the group with `label` or `aria-label`.

<!-- pk-api:begin -->

## API

### pk-choice-cards

#### Slots

| Name | Description |
| --- | --- |
| `label` | Group label |
| `instructions` | Instructions text |
| `hint` | Alias for `instructions` |
| `(default)` | `pk-choice-card` items |

#### Attributes & Properties

| Name | Description |
| --- | --- |
| `ariaLabel` `aria-label` | Accessible name for the group when it has no visible label.<br><small><strong>Type</strong> <code>string \| null</code></small><br><small><strong>Default</strong> <code>null</code></small> |
| `columns` | Number of columns, from 1 to 6, or `auto` to fit as many cards to a row as `--pk-choice-cards-min-width` allows. Fixed columns drop to one column when the cards would be narrower than the minimum width.<br><small><strong>Type</strong> <code>PkChoiceCardsColumns</code></small><br><small><strong>Default</strong> <code>1</code></small> |
| `customError` `custom-error` | Custom validation message; also settable via `setCustomValidity()`.<br><small><strong>Type</strong> <code>string \| null</code></small><br><small><strong>Default</strong> <code>null</code></small> |
| `defaultValue` `value` | Initial value, reflected as the `value` attribute and restored when the form resets. Use a JSON array, such as `value='["oak","walnut"]'`, to select several cards in a `multiple` group.<br><small><strong>Type</strong> <code>string[]</code></small><br><small><strong>Default</strong> <code>[]</code></small> |
| `disabled` | Disables the control and excludes it from constraint validation.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `indicator` | Where each card shows its radio or checkbox, either `start`, `end` (the top corner) or `none`. A `multiple` group always shows its checkboxes, so `none` applies only to a single group.<br><small><strong>Type</strong> <code>PkChoiceCardsIndicator</code></small><br><small><strong>Default</strong> <code>start</code></small> |
| `instructions` | Instructions shown under the label.<br><small><strong>Type</strong> <code>string</code></small> |
| `invalid` | Marks the group invalid (visual and ARIA).<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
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
| `change` | When the selection changes |
| `input` | When the selection changes |
| `pk-change` | When the selection changes. `{ value: string \| string[] }` |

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

### pk-choice-card

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | The card's title |
| `description` | Supporting text, read as the control's description |
| `media` | An icon, logo, image or illustration |
| `badge` | A short status label after the title, such as “Recommended” |

#### Attributes & Properties

| Name | Description |
| --- | --- |
| `checked` | Whether the card is selected. Set by `pk-choice-cards` from its value.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `disabled` | Disables the card and removes it from the tab order.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `disabledReason` `disabled-reason` | Why the card is disabled. Shown in a tooltip and read as part of the card's description.<br><small><strong>Type</strong> <code>string</code></small> |
| `mediaPosition` `media-position` | Places the `media` slot beside the text (`start`) or above it (`top`).<br><small><strong>Type</strong> <code>PkChoiceCardMediaPosition</code></small><br><small><strong>Default</strong> <code>start</code></small> |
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
