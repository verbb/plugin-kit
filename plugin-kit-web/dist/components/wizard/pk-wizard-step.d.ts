import { PkElement } from '../../base/pk-element.js';
export type PkWizardStepState = '' | 'error' | 'skipped';
/**
 * One step of a `pk-wizard`. Only the active step's content is shown; the wizard renders
 * the step list, heading and footer from these properties.
 *
 * @slot - The step's content.
 */
export declare class PkWizardStep extends PkElement {
    static styles: import('lit').CSSResult;
    /** Identifies the step. Defaults to its position when empty. */
    value: string;
    label: string;
    /** One line describing what was chosen, shown by the `rail` layout once the step is done. */
    summary: string;
    /**
     * Overrides the state the wizard works out from the step's position. `error` marks a
     * step that needs attention, and `skipped` a step that doesn't apply.
     */
    state: PkWizardStepState;
    /** Label for the primary button while this step is active. Falls back to the wizard's labels. */
    nextLabel: string;
    disabled: boolean;
    /** Set by `pk-wizard` on the step being shown. */
    active: boolean;
    updated(changed: Map<string, unknown>): void;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-wizard-step': PkWizardStep;
    }
}
//# sourceMappingURL=pk-wizard-step.d.ts.map