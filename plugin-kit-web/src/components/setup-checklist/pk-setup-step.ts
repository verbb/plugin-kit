import { html, nothing } from 'lit';
import { customElement, property } from '../../decorators.js';

import { PkElement } from '../../base/pk-element.js';
import { HasSlotController } from '../../internal/has-slot.js';
import '../code-block/pk-code-block.js';
import { pkSetupStepStyles } from './pk-setup-checklist.styles.js';

export type PkSetupStepHeadingLevel = 2 | 3 | 4 | 5 | 6;

const checkIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`;

/**
 * One step of a `pk-setup-checklist`. The step's done state comes from the plugin's real data,
 * and the checklist works out its number and whether it's the current step.
 *
 * The action is hidden once the step is done, and the `change` slot shows instead. A `snippet` shows in a
 * `pk-code-block` with Twig highlighting and the copy button in its corner, whether it's one line or several.
 *
 * @slot - One sentence describing the step, or what was set once it's done.
 * @slot action - One button or link that goes to where the step is done. Hidden once the step is done.
 * @slot change - A small link to revisit a done step, such as "Change". Shown only once the step is done.
 *
 * @csspart base - The step's row.
 * @csspart marker - The step's number, or a tick once it's done.
 * @csspart body - The heading, description and snippet.
 * @csspart heading - The step's heading.
 * @csspart description - The description wrapper.
 * @csspart snippet - The wrapper around the snippet's code block.
 * @csspart actions - The action or change link.
 *
 * @event pk-copy - The snippet was copied. Fired by its `pk-code-block`.
 * @event pk-copy-error - The snippet couldn't be copied, so its code is selected. Fired by its `pk-code-block`.
 * @event pk-setup-step-update - Internal. Tells the parent checklist to recount after `done` or the action changes.
 *
 * @dependency pk-code-block - Shows and copies the snippet.
 */
@customElement('pk-setup-step')
export class PkSetupStep extends PkElement {
    static override styles = pkSetupStepStyles;

    private readonly hasSlotController = new HasSlotController(this, 'action', 'change');

    /** The step as an action in sentence case, such as "Create a mailing list". */
    @property()
    heading = '';

    /** Whether the plugin has seen this step done. */
    @property({ type: Boolean, reflect: true })
    done = false;

    /** A short template tag to copy, shown with a copy button until the step is done. */
    @property()
    snippet = '';

    /** Set by `pk-setup-checklist` to the step's position, starting at 1. */
    @property({ type: Number, reflect: true })
    position = 0;

    /** Set by `pk-setup-checklist` on the first step that isn't done. */
    @property({ type: Boolean, reflect: true })
    current = false;

    /** Set by `pk-setup-checklist` to one level below its own heading. */
    @property({ type: Number, attribute: 'heading-level' })
    headingLevel: PkSetupStepHeadingLevel = 3;

    /** Set by `pk-setup-checklist`. Read out after a done step's heading. */
    @property({ attribute: 'done-label' })
    doneLabel = '(done)';

    /** Set by `pk-setup-checklist`. The snippet copy button's accessible name. */
    @property({ attribute: 'copy-label' })
    copyLabel = 'Copy';

    /** Set by `pk-setup-checklist`. Shown and announced just after copying. */
    @property({ attribute: 'copied-label' })
    copiedLabel = 'Copied';

    override connectedCallback(): void {
        super.connectedCallback();

        // The checklist's step list is a slot, so each step carries its own list item role.
        if (!this.hasAttribute('role')) {
            this.setAttribute('role', 'listitem');
        }
    }

    // A button added to the action slot later, such as after a step's content re-renders, takes the checklist's primary treatment too.
    private handleActionSlotChange = (): void => {
        this.dispatchEvent(new Event('pk-setup-step-update', { bubbles: true, composed: false }));
    };

    override updated(changed: Map<string, unknown>): void {
        if (changed.has('current')) {
            if (this.current) {
                this.setAttribute('aria-current', 'step');
            } else {
                this.removeAttribute('aria-current');
            }
        }

        // The checklist recounts and moves the current step whenever a step's done state changes.
        if (changed.has('done')) {
            this.dispatchEvent(new Event('pk-setup-step-update', { bubbles: true, composed: false }));
        }
    }

    private renderSnippet() {
        if (this.done || !this.snippet) {
            return nothing;
        }

        // A snippet is code for the site's templates, so it shows as code even on one line.
        return html`
            <div part="snippet" class="snippet">
                <pk-code-block
                    language="twig"
                    .code=${this.snippet}
                    region-label=${this.heading}
                    copy-label=${this.copyLabel}
                    copied-label=${this.copiedLabel}
                ></pk-code-block>
            </div>
        `;
    }

    private renderActions() {
        const slot = this.done ? 'change' : 'action';

        if (!this.hasSlotController.test(slot)) {
            return nothing;
        }

        return html`<div part="actions" class="actions"><slot name=${slot} @slotchange=${this.handleActionSlotChange}></slot></div>`;
    }

    override render() {
        return html`
            <div part="base" class="base">
                <span part="marker" class="marker" aria-hidden="true">${this.done ? checkIcon : this.position || nothing}</span>
                <div part="body" class="body">
                    <div part="heading" class="heading" role="heading" aria-level=${this.headingLevel}>
                        <span class="heading-text">${this.heading}</span>${this.done ? html`<span class="sr-only"> ${this.doneLabel}</span>` : nothing}
                    </div>
                    <div part="description" class="description"><slot></slot></div>
                    ${this.renderSnippet()}
                </div>
                ${this.renderActions()}
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-setup-step': PkSetupStep;
    }
}
