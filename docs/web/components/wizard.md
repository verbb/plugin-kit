# Wizard

A wizard splits one task into ordered steps, such as creating something with several parts, an import or a migration. It shows where the person is, what's left and what they've already chosen, with Back, Cancel and the primary action in a footer. Use [Tabs](/web/components/tabs) instead when the sections can be filled in any order and saved together.

Each `pk-wizard-step` holds one step's content. Only the active step is shown.

## Stepper

The default `stepper` layout connects the steps across the top. Finished steps show a tick and can be clicked to go back. On a narrow container only the current step keeps its label.

<ComponentPreview src="./examples/wizard-stepper.preview.web.ts" />

## Rail

The `rail` layout lists the steps down the side and shows each finished step's `summary`, so people can still see what they chose a few steps ago. It suits longer flows and flows people come back to. Below about 30rem the rail becomes a strip across the top without summaries.

<ComponentPreview src="./examples/wizard-rail.preview.web.ts" />

## Compact

The `compact` layout shows a heading, "Step 2 of 3" and a segmented progress bar. Use it inside a [Dialog](/web/components/dialog) for short flows started from another page.

<ComponentPreview src="./examples/wizard-compact.preview.web.ts" />

## Step States

A step's state comes from its position: earlier steps are done and later ones are upcoming. Set `state="error"` on a step that needs attention, which shows a warning marker, colours its label and summary, and keeps the step reachable. Put the problem in the step's `summary`, so it shows in the `rail` layout without opening the step.

<ComponentPreview src="./examples/wizard-error.preview.web.ts" />

 Set `state="skipped"` or `disabled` on a step that doesn't apply, and Back and Continue pass over it. Remove a step element entirely when it shouldn't appear at all.

By default people can only revisit earlier steps. Set `navigation="free"` to let them open any step, for flows where the order is only a suggestion.

## Footer and Labels

The primary button reads `next-label` ("Continue") and `finish-label` ("Finish") on the last step. A step's own `next-label` overrides both, such as "Create Project". Set `cancel-label` to show a Cancel button. Extra buttons go in the `footer-start` slot after Back. Set `hide-footer` to provide your own actions, and call `next()`, `back()` or `goTo(value)`.

## Events

`pk-step-change` fires before every move with `from`, `to` and `direction` (`next`, `back` or `jump`). Prevent it to stay on the step, for example while validating. `pk-wizard-finish` fires when the primary action is pressed on the last step, and `pk-wizard-cancel` when Cancel is pressed.

```js
wizard.addEventListener('pk-step-change', (event) => {
    if (event.detail.direction === 'next' && !isStepValid(event.detail.from)) {
        event.preventDefault();
    }
});
```

## Server-Rendered Steps

Set `submit` when the server should validate each step and render the next. Every move then posts the closest form, or the one named by `form`, instead of switching steps in the browser. The form receives `wizard[direction]` (`next`, `back`, `jump` or `finish`) and `wizard[step]` (the step being opened). Change the `wizard` prefix with `action-name`. Back and jumps skip the browser's validation, since the current step may be half filled in. The server renders the page again with `value` set to the step to show and `state="error"` on any step that failed.

```html
<form method="post">
    <pk-wizard submit layout="rail" value="team" cancel-label="Cancel">
        <pk-wizard-step value="details" label="Details" summary="Website redesign"></pk-wizard-step>
        <pk-wizard-step value="team" label="Team">…</pk-wizard-step>
        <pk-wizard-step value="review" label="Review"></pk-wizard-step>
    </pk-wizard>
</form>
```

## Accessibility

The steps are an ordered list with `aria-current="step"` on the active one, and each finished, failed or skipped step announces its state through `done-label`, `error-label` and `skipped-label`. Moving to a step puts focus on its content, which is labelled by the step's name.

<!-- pk-api:begin -->

## API

### pk-wizard

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | `pk-wizard-step` elements, in order. |
| `footer-start` | Extra buttons after Back in the footer. |

#### Attributes & Properties

| Name | Description |
| --- | --- |
| `actionName` `action-name` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>wizard</code></small> |
| `backLabel` `back-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Back</code></small> |
| `cancelLabel` `cancel-label` | Label for a Cancel button. Leave empty for none.<br><small><strong>Type</strong> <code>string</code></small> |
| `doneLabel` `done-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Completed</code></small> |
| `errorLabel` `error-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Needs attention</code></small> |
| `finishLabel` `finish-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Finish</code></small> |
| `form` | ID of the form to post when `submit` is set. Defaults to the closest form.<br><small><strong>Type</strong> <code>string</code></small> |
| `heading` | Title shown by the `compact` layout and used as the step list's accessible name.<br><small><strong>Type</strong> <code>string</code></small> |
| `headingLevel` `heading-level` | <small><strong>Type</strong> <code>PkWizardHeadingLevel</code></small><br><small><strong>Default</strong> <code>2</code></small> |
| `hideFooter` `hide-footer` | <small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `layout` | `stepper` (connected steps across the top), `rail` (steps down the side with summaries) or `compact` (a progress bar, for dialogs).<br><small><strong>Type</strong> <code>PkWizardLayout</code></small><br><small><strong>Default</strong> <code>stepper</code></small> |
| `loading` | Shows the primary button's spinner, for example while a step is posting.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `navigation` | `linear` lets people revisit only earlier steps. `free` lets them open any step.<br><small><strong>Type</strong> <code>PkWizardNavigation</code></small><br><small><strong>Default</strong> <code>linear</code></small> |
| `nextLabel` `next-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Continue</code></small> |
| `progressLabel` `progress-label` | Progress text. `{current}`, `{total}` and `{label}` are replaced.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Step {current} of {total}</code></small> |
| `skippedLabel` `skipped-label` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Skipped</code></small> |
| `submit` | Post the closest form, or the one named by `form`, on every move instead of switching steps in the browser. The form receives `{action-name}[direction]` (`next`, `back`, `jump` or `finish`) and `{action-name}[step]` (the step being opened).<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `value` | Value of the active step. Defaults to the first step that isn't skipped.<br><small><strong>Type</strong> <code>string</code></small> |

#### Events

| Name | Description |
| --- | --- |
| `pk-step-change` | Before the wizard moves to another step. Cancelable. |
| `pk-wizard-cancel` | The Cancel button was pressed. Cancelable. |
| `pk-wizard-finish` | The primary action was pressed on the last step. Cancelable. |

#### CSS Custom Properties

| Name | Description |
| --- | --- |
| `--pk-wizard-accent` | Current step colour. |
| `--pk-wizard-done` | Finished step colour. |
| `--pk-wizard-error` | Colour of a step with an error. |
| `--pk-wizard-footer-background` | Footer background. |
| `--pk-wizard-padding` | Inline padding of the header, content and footer. |
| `--pk-wizard-rail-width` | Width of the `rail` layout's step list. |

#### CSS Parts

| Name | Description | CSS selector |
| --- | --- | --- |
| `base` | Root container. | `::part(base)` |
| `footer` | The footer. | `::part(footer)` |
| `header` | The heading area above the content in `rail` and `compact`. | `::part(header)` |
| `heading` | The heading. | `::part(heading)` |
| `marker` | A step's number, tick or warning sign. | `::part(marker)` |
| `panel` | The active step's content. | `::part(panel)` |
| `progress` | The segmented bar in the `compact` layout. | `::part(progress)` |
| `step` | One item in the step list. | `::part(step)` |
| `steps` | The step list. | `::part(steps)` |
| `summary` | A finished step's summary in the `rail` layout. | `::part(summary)` |

#### Dependencies

This component registers the following elements when it loads.

| Name | Description |
| --- | --- |
| `pk-button` | Footer actions. |

### pk-wizard-step

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | The step's content. |

#### Attributes & Properties

| Name | Description |
| --- | --- |
| `active` | Set by `pk-wizard` on the step being shown.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `disabled` | <small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `label` | <small><strong>Type</strong> <code>string</code></small> |
| `nextLabel` `next-label` | Label for the primary button while this step is active. Falls back to the wizard's labels.<br><small><strong>Type</strong> <code>string</code></small> |
| `state` | Overrides the state the wizard works out from the step's position. `error` marks a step that needs attention, and `skipped` a step that doesn't apply.<br><small><strong>Type</strong> <code>PkWizardStepState</code></small> |
| `summary` | One line describing what was chosen, shown by the `rail` layout once the step is done.<br><small><strong>Type</strong> <code>string</code></small> |
| `value` | Identifies the step. Defaults to its position when empty.<br><small><strong>Type</strong> <code>string</code></small> |

#### Events

| Name | Description |
| --- | --- |
| `pk-wizard-step-update` | — |

<!-- pk-api:end -->
