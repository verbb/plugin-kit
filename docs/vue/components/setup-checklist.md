# Setup Checklist

`SetupChecklist` and `SetupStep` wrap [`pk-setup-checklist`](/web/components/setup-checklist), the first-run checklist a plugin shows on its landing page until its first real outcome. The web component page covers when to use it, how to write the steps, the aside and Craft templates.

Set `done` on each `SetupStep` from the plugin's real data. The checklist numbers the steps, marks the first one not done as current and shows the count. Put a step's button in `slot="action"`, a link to revisit a done step in `slot="change"`, and a template tag in `snippet`. The current step's button becomes the primary one unless `primaryAction` is `none`, and `appearance="plain"` drops the cards inside a pane.

<ComponentPreview src="./examples/setup-checklist-steps.preview.vue.ts" />

<!-- pk-api:begin -->

## API

### SetupChecklist

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | `pk-setup-step` elements, in order. |
| `intro` | One sentence saying what will appear on this page once setup is done. |
| `aside` | Optional content for a second card beside the checklist, including its own heading. |

#### Props

| Name | Description |
| --- | --- |
| `appearance` | `card` draws the checklist and aside as cards. `plain` drops the cards, for a checklist inside a pane that is already one.<br><small><strong>Type</strong> <code>PkSetupChecklistAppearance</code></small><br><small><strong>Default</strong> <code>card</code></small> |
| `copiedLabel` | The copy button's accessible name just after a step's snippet is copied.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copied</code></small> |
| `copyLabel` | Accessible name of a step snippet's copy button.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copy</code></small> |
| `countLabel` | Progress text. `{done}` and `{total}` are replaced.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>{done} of {total} done</code></small> |
| `doneLabel` | Read out after a done step's heading.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>(done)</code></small> |
| `heading` | Names the outcome in Title Case, such as "Start Sending Newsletters". Leave out the number of steps.<br><small><strong>Type</strong> <code>string</code></small> |
| `headingLevel` | Steps use one level below this.<br><small><strong>Type</strong> <code>PkSetupChecklistHeadingLevel</code></small><br><small><strong>Default</strong> <code>2</code></small> |
| `primaryAction` | `current` makes the current step's action the primary button. Use `none` when the page header already has one.<br><small><strong>Type</strong> <code>PkSetupChecklistPrimaryAction</code></small><br><small><strong>Default</strong> <code>current</code></small> |
| `primaryClass` | Class that makes a slotted button primary. A `pk-button` gets `variant="primary"` instead.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>submit</code></small> |

#### CSS Custom Properties

| Name | Description |
| --- | --- |
| `--pk-setup-checklist-accent` | Marker colour of the current step. |
| `--pk-setup-checklist-aside-width` | Minimum width of the aside beside the card. |
| `--pk-setup-checklist-card-background` | Card background. |
| `--pk-setup-checklist-card-shadow` | Card border and shadow. |
| `--pk-setup-checklist-current-background` | Background of the current step's row. |
| `--pk-setup-checklist-done` | Marker colour of a done step. |
| `--pk-setup-checklist-padding` | Inline padding of each card. With `appearance="plain"`, how far the current step's highlight reaches past the checklist on each side, such as Craft's `--pane-padding`. |

#### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `aside` | The aside card. | `::part(aside)` |
| `base` | The grid holding the card and the aside. | `::part(base)` |
| `card` | The checklist card. | `::part(card)` |
| `count` | The "{done} of {total} done" text. | `::part(count)` |
| `header` | The heading, intro and count. | `::part(header)` |
| `heading` | The checklist's heading. | `::part(heading)` |
| `intro` | The intro wrapper. | `::part(intro)` |
| `steps` | The list of steps. | `::part(steps)` |

### SetupStep

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | One sentence describing the step, or what was set once it's done. |
| `action` | One button or link that goes to where the step is done. Hidden once the step is done. |
| `change` | A small link to revisit a done step, such as "Change". Shown only once the step is done. |

#### Props

| Name | Description |
| --- | --- |
| `copiedLabel` | Set by `pk-setup-checklist`. The copy button's accessible name just after copying.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copied</code></small> |
| `copyLabel` | Set by `pk-setup-checklist`. The snippet copy button's accessible name.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copy</code></small> |
| `current` | Set by `pk-setup-checklist` on the first step that isn't done.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `done` | Whether the plugin has seen this step done.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `doneLabel` | Set by `pk-setup-checklist`. Read out after a done step's heading.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>(done)</code></small> |
| `heading` | The step as an action in sentence case, such as "Create a mailing list".<br><small><strong>Type</strong> <code>string</code></small> |
| `headingLevel` | Set by `pk-setup-checklist` to one level below its own heading.<br><small><strong>Type</strong> <code>PkSetupStepHeadingLevel</code></small><br><small><strong>Default</strong> <code>3</code></small> |
| `position` | Set by `pk-setup-checklist` to the step's position, starting at 1.<br><small><strong>Type</strong> <code>number</code></small><br><small><strong>Default</strong> <code>0</code></small> |
| `snippet` | A short template tag to copy, shown with a copy button until the step is done.<br><small><strong>Type</strong> <code>string</code></small> |

#### Events

| Name | Description |
| --- | --- |
| `@pk-copy` | The snippet was copied. Fired by its `pk-copy-button`. |
| `@pk-copy-error` | The snippet couldn't be copied. Fired by its `pk-copy-button`. |
| `@pk-setup-step-update` | Internal. Tells the parent checklist to recount after `done` or the action changes. |

#### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `actions` | The action or change link. | `::part(actions)` |
| `base` | The step's row. | `::part(base)` |
| `body` | The heading, description and snippet. | `::part(body)` |
| `description` | The description wrapper. | `::part(description)` |
| `heading` | The step's heading. | `::part(heading)` |
| `marker` | The step's number, or a tick once it's done. | `::part(marker)` |
| `snippet` | The template snippet and its copy button. | `::part(snippet)` |

#### Dependencies

This component registers the following elements when it loads.

| Name | Description |
| --- | --- |
| `pk-copy-button` | Copies the snippet. |
| `pk-input` | Holds a one-line snippet. |

<!-- pk-api:end -->
