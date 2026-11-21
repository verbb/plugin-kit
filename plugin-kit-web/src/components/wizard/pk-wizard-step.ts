import { css, html } from 'lit';
import { customElement, property } from '../../decorators.js';

import { PkElement } from '../../base/pk-element.js';

export type PkWizardStepState = '' | 'error' | 'skipped';

const pkWizardStepStyles = css`
    @layer pk-component {
        :host {
            display: block;
        }

        :host(:not([active])) {
            display: none;
        }
    }
`;

/**
 * One step of a `pk-wizard`. Only the active step's content is shown; the wizard renders
 * the step list, heading and footer from these properties.
 *
 * @slot - The step's content.
 */
@customElement('pk-wizard-step')
export class PkWizardStep extends PkElement {
    static override styles = pkWizardStepStyles;

    /** Identifies the step. Defaults to its position when empty. */
    @property({ reflect: true })
    value = '';

    @property()
    label = '';

    /** One line describing what was chosen, shown by the `rail` layout once the step is done. */
    @property()
    summary = '';

    /**
     * Overrides the state the wizard works out from the step's position. `error` marks a
     * step that needs attention, and `skipped` a step that doesn't apply.
     */
    @property({ reflect: true })
    state: PkWizardStepState = '';

    /** Label for the primary button while this step is active. Falls back to the wizard's labels. */
    @property({ attribute: 'next-label' })
    nextLabel = '';

    @property({ type: Boolean, reflect: true })
    disabled = false;

    /** Set by `pk-wizard` on the step being shown. */
    @property({ type: Boolean, reflect: true })
    active = false;

    override updated(changed: Map<string, unknown>): void {
        if (changed.has('label') || changed.has('summary') || changed.has('state') || changed.has('nextLabel') || changed.has('disabled')) {
            this.dispatchEvent(new Event('pk-wizard-step-update', { bubbles: true, composed: false }));
        }
    }

    override render() {
        return html`<slot></slot>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-wizard-step': PkWizardStep;
    }
}
