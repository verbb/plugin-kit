# Wizard

`Wizard` and `WizardStep` wrap [`pk-wizard`](/web/components/wizard), which splits one task into ordered steps with Back, Cancel and the primary action in a footer. The web component page covers every layout, step state and the server-rendered mode.

Set `layout` to `stepper` (the default), `rail` or `compact`. Control the active step with `value` and update it from `@pk-step-change`, `@pk-wizard-finish` and `@pk-wizard-cancel`, or leave `value` alone and the wizard moves on its own. A step's `next-label` overrides the primary button's label for that step.

<ComponentPreview src="./examples/wizard-rail.preview.vue.ts" />

<!-- pk-api:begin -->

## API

### Wizard

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | `pk-wizard-step` elements, in order. |
| `footer-start` | Extra buttons after Back in the footer. |

#### Props

| Name | Description |
| --- | --- |
| `actionName` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>wizard</code></small> |
| `backLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Back</code></small> |
| `cancelLabel` | Label for a Cancel button. Leave empty for none.<br><small><strong>Type</strong> <code>string</code></small> |
| `doneLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Completed</code></small> |
| `errorLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Needs attention</code></small> |
| `finishLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Finish</code></small> |
| `form` | ID of the form to post when `submit` is set. Defaults to the closest form.<br><small><strong>Type</strong> <code>string</code></small> |
| `heading` | Title shown by the `compact` layout and used as the step list's accessible name.<br><small><strong>Type</strong> <code>string</code></small> |
| `headingLevel` | <small><strong>Type</strong> <code>PkWizardHeadingLevel</code></small><br><small><strong>Default</strong> <code>2</code></small> |
| `hideFooter` | <small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `layout` | `stepper` (connected steps across the top), `rail` (steps down the side with summaries) or `compact` (a progress bar, for dialogs).<br><small><strong>Type</strong> <code>PkWizardLayout</code></small><br><small><strong>Default</strong> <code>stepper</code></small> |
| `loading` | Shows the primary button's spinner, for example while a step is posting.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `navigation` | `linear` lets people revisit only earlier steps. `free` lets them open any step.<br><small><strong>Type</strong> <code>PkWizardNavigation</code></small><br><small><strong>Default</strong> <code>linear</code></small> |
| `nextLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Continue</code></small> |
| `progressLabel` | Progress text. `{current}`, `{total}` and `{label}` are replaced.<br><small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Step {current} of {total}</code></small> |
| `skippedLabel` | <small><strong>Type</strong> <code>string</code></small><br><small><strong>Default</strong> <code>Skipped</code></small> |
| `submit` | Post the closest form, or the one named by `form`, on every move instead of switching steps in the browser. The form receives `{action-name}[direction]` (`next`, `back`, `jump` or `finish`) and `{action-name}[step]` (the step being opened).<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `value` | Value of the active step. Defaults to the first step that isn't skipped.<br><small><strong>Type</strong> <code>string</code></small> |

#### Events

| Name | Description |
| --- | --- |
| `@pk-step-change` | Before the wizard moves to another step. Cancelable. |
| `@pk-wizard-cancel` | The Cancel button was pressed. Cancelable. |
| `@pk-wizard-finish` | The primary action was pressed on the last step. Cancelable. |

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

### WizardStep

#### Slots

| Name | Description |
| --- | --- |
| `(default)` | The step's content. |

#### Props

| Name | Description |
| --- | --- |
| `active` | Set by `pk-wizard` on the step being shown.<br><small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `disabled` | <small><strong>Type</strong> <code>boolean</code></small><br><small><strong>Default</strong> <code>false</code></small> |
| `label` | <small><strong>Type</strong> <code>string</code></small> |
| `nextLabel` | Label for the primary button while this step is active. Falls back to the wizard's labels.<br><small><strong>Type</strong> <code>string</code></small> |
| `state` | Overrides the state the wizard works out from the step's position. `error` marks a step that needs attention, and `skipped` a step that doesn't apply.<br><small><strong>Type</strong> <code>PkWizardStepState</code></small> |
| `summary` | One line describing what was chosen, shown by the `rail` layout once the step is done.<br><small><strong>Type</strong> <code>string</code></small> |
| `value` | Identifies the step. Defaults to its position when empty.<br><small><strong>Type</strong> <code>string</code></small> |

#### Events

| Name | Description |
| --- | --- |
| `@pk-wizard-step-update` | — |

<!-- pk-api:end -->
