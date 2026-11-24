# Setup Checklist

A setup checklist is the first thing a plugin shows on its landing page when it can't do anything useful until someone configures it. It lists the steps in order, ticks each one off from the plugin's real data, highlights the next step to take and says how many are done. It stays until the plugin's first real outcome, such as the first newsletter sent, and the page then becomes its normal self.

Use [State Panel](/web/components/state-panel) instead for an empty list after setup, and a plain card when the plugin works straight after installing and only needs its first item made.

Each `pk-setup-step` says whether it's `done`. The checklist numbers the steps, works out the current step (the first one not done), marks it with `aria-current="step"` and fills in “2 of 4 done”, so the plugin only ever decides which steps are done.

## With an Aside

Put a second card in the `aside` slot for something the steps can't say, such as a few facts worth knowing before the first outcome arrives, or a preview of what people see right now. Most checklists don't need one. Without it the checklist takes the full width, and in a container narrower than about 48rem the aside moves below the checklist.

<ComponentPreview src="./examples/setup-checklist-aside.preview.web.ts" />

## Steps

Give each step a `heading` written as an action in sentence case, and one sentence in its default slot saying what the step does for the site. Once a step is done, the sentence can say what was set instead, such as “Files go in Private Uploads, up to 10 MB.”

Put one button or link in the `action` slot, going to where the step is done. The action is hidden once the step is done, and the `change` slot shows instead, for a small link to revisit the step.

A page has at most one primary button, and the checklist looks after it. The current step's action becomes primary and the others stay secondary, so write every action as an ordinary button. A `pk-button` gets `variant="primary"`, and anything else gets the class in `primary-class`, which is Craft's `submit` by default. When the action is a form, its first button is the one that changes. Set `primary-action="none"` when the page header already has a primary button. A current step with no action, or one whose choice is between several starters in its description, leaves the page without a primary button, which is fine.

When a step is adding a tag to the site's templates, set `snippet` to the tag. Until the step is done, it shows with Plugin Kit's usual copy pattern, a read-only [Input](/web/components/input) with a [Copy Button](/web/components/copy-button) in its end slot. A snippet of more than one line can't fit in an input, so it shows as a code block with the copy button in its corner. The copy button fires `pk-copy` or `pk-copy-error`.

<ComponentPreview src="./examples/setup-checklist-steps.preview.web.ts" />

## Inside a Pane

Set `appearance="plain"` when the checklist sits inside something that's already a card, such as Craft's content pane on a settings page. The checklist and aside drop their own cards, and the current step's highlight reaches past the content by `--pk-setup-checklist-padding` on each side, so it runs to the pane's edges. In Craft, set that to the pane's padding, which shrinks on narrow screens.

```css
.my-plugin-health pk-setup-checklist {
    --pk-setup-checklist-padding: var(--pane-padding, 24px);
}
```

<ComponentPreview src="./examples/setup-checklist-plain.preview.web.ts" />

## In Craft

In a Craft control panel template, the checklist replaces the landing page's main content under the page's normal title, and the step actions use Craft's own `btn` buttons, which the checklist makes primary with `submit` as needed. Pass every label through the plugin's translation category.

```twig
<pk-setup-checklist
    heading="{{ 'Start Sending Newsletters'|t('my-plugin') }}"
    count-label="{{ '{done} of {total} done'|t('my-plugin') }}"
    done-label="{{ '(done)'|t('my-plugin') }}"
    primary-action="{{ headerHasCreateButton ? 'none' : 'current' }}"
>
    <span slot="intro">{{ 'Subscribers and sent issues will show here. Each step ticks itself off once it’s done.'|t('my-plugin') }}</span>
    <pk-setup-step heading="{{ 'Create a mailing list'|t('my-plugin') }}" {{ setup.list ? 'done' }}>
        {{ 'Name the list and choose what subscribers sign up for.'|t('my-plugin') }}
        <a slot="action" class="btn" href="{{ cpUrl('my-plugin/lists/new') }}">{{ 'Create list'|t('my-plugin') }}</a>
    </pk-setup-step>
</pk-setup-checklist>
```

`{done}` and `{total}` stay as placeholders in `count-label`, and the checklist fills them in. `primary-action` is `none` here whenever the page header already has its own create button. Set `copy-label` and `copied-label` too when a step has a snippet.

## Accessibility

The checklist is a section named by its heading, and its steps are a list. Each step's heading is one level below the checklist's `heading-level`. The current step has `aria-current="step"`, and a done step's heading is followed by `done-label`, read out but not shown, because its tick and strike-through are visual only.

<!-- pk-api:begin -->

## API

### pk-setup-checklist

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | `pk-setup-step` elements, in order. |
| `intro` | One sentence saying what will appear on this page once setup is done. |
| `aside` | Optional content for a second card beside the checklist, including its own heading. |

#### Attributes & Properties

| Name | Description |
| --- | --- |
| `appearance` | `card` draws the checklist and aside as cards. `plain` drops the cards, for a checklist inside a pane that is already one.<br><small><strong>Type</strong> <code>PkSetupChecklistAppearance</code></small><br><small><strong>Default</strong> <code>card</code></small> |
| `copiedLabel` `copied-label` | The copy button's accessible name just after a step's snippet is copied.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copied</code></small> |
| `copyLabel` `copy-label` | Accessible name of a step snippet's copy button.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copy</code></small> |
| `countLabel` `count-label` | Progress text. `{done}` and `{total}` are replaced.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>{done} of {total} done</code></small> |
| `doneLabel` `done-label` | Read out after a done step's heading.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>(done)</code></small> |
| `heading` | Names the outcome in Title Case, such as "Start Sending Newsletters". Leave out the number of steps.<br><small><strong>Type</strong> <code>string</code></small> |
| `headingLevel` `heading-level` | Steps use one level below this.<br><small><strong>Type</strong> <code>PkSetupChecklistHeadingLevel</code></small><br><small><strong>Default</strong> <code>2</code></small> |
| `primaryAction` `primary-action` | `current` makes the current step's action the primary button. Use `none` when the page header already has one.<br><small><strong>Type</strong> <code>PkSetupChecklistPrimaryAction</code></small><br><small><strong>Default</strong> <code>current</code></small> |
| `primaryClass` `primary-class` | Class that makes a slotted button primary. A `pk-button` gets `variant="primary"` instead.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>submit</code></small> |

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

### pk-setup-step

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | One sentence describing the step, or what was set once it's done. |
| `action` | One button or link that goes to where the step is done. Hidden once the step is done. |
| `change` | A small link to revisit a done step, such as "Change". Shown only once the step is done. |

#### Attributes & Properties

| Name | Description |
| --- | --- |
| `copiedLabel` `copied-label` | Set by `pk-setup-checklist`. The copy button's accessible name just after copying.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copied</code></small> |
| `copyLabel` `copy-label` | Set by `pk-setup-checklist`. The snippet copy button's accessible name.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Copy</code></small> |
| `current` | Set by `pk-setup-checklist` on the first step that isn't done.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `done` | Whether the plugin has seen this step done.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `doneLabel` `done-label` | Set by `pk-setup-checklist`. Read out after a done step's heading.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>(done)</code></small> |
| `heading` | The step as an action in sentence case, such as "Create a mailing list".<br><small><strong>Type</strong> <code>string</code></small> |
| `headingLevel` `heading-level` | Set by `pk-setup-checklist` to one level below its own heading.<br><small><strong>Type</strong> <code>PkSetupStepHeadingLevel</code></small><br><small><strong>Default</strong> <code>3</code></small> |
| `position` | Set by `pk-setup-checklist` to the step's position, starting at 1.<br><small><strong>Type</strong> <code>number</code></small><br><small><strong>Default</strong> <code>0</code></small> |
| `snippet` | A short template tag to copy, shown with a copy button until the step is done.<br><small><strong>Type</strong> <code>string</code></small> |

#### Events

| Name | Description |
| --- | --- |
| `pk-copy` | The snippet was copied. Fired by its `pk-copy-button`. |
| `pk-copy-error` | The snippet couldn't be copied. Fired by its `pk-copy-button`. |
| `pk-setup-step-update` | Internal. Tells the parent checklist to recount after `done` or the action changes. |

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
