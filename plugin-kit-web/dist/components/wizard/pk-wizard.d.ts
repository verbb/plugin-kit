import { TemplateResult } from 'lit';
import { PkElement } from '../../base/pk-element.js';
export type PkWizardLayout = 'stepper' | 'rail' | 'compact';
export type PkWizardNavigation = 'linear' | 'free';
export type PkWizardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
/**
 * Multi-step flow with a step list, the active step's content and a footer with Back,
 * Cancel and the primary action.
 *
 * Steps switch in the browser by default. With `submit`, every move posts the closest
 * form instead, so the server can validate each step and render the next one.
 *
 * @slot - `pk-wizard-step` elements, in order.
 * @slot footer-start - Extra buttons after Back in the footer.
 *
 * @event pk-step-change - Before the wizard moves to another step. Cancelable.
 * @event pk-wizard-finish - The primary action was pressed on the last step. Cancelable.
 * @event pk-wizard-cancel - The Cancel button was pressed. Cancelable.
 *
 * @csspart base - Root container.
 * @csspart steps - The step list.
 * @csspart step - One item in the step list.
 * @csspart marker - A step's number, tick or warning sign.
 * @csspart summary - A finished step's summary in the `rail` layout.
 * @csspart progress - The segmented bar in the `compact` layout.
 * @csspart header - The heading area above the content in `rail` and `compact`.
 * @csspart heading - The heading.
 * @csspart panel - The active step's content.
 * @csspart footer - The footer.
 *
 * @cssproperty --pk-wizard-accent - Current step colour.
 * @cssproperty --pk-wizard-done - Finished step colour.
 * @cssproperty --pk-wizard-error - Colour of a step with an error.
 * @cssproperty --pk-wizard-padding - Inline padding of the header, content and footer.
 * @cssproperty --pk-wizard-rail-width - Width of the `rail` layout's step list.
 * @cssproperty --pk-wizard-footer-background - Footer background.
 *
 * @dependency pk-button - Footer actions.
 */
export declare class PkWizard extends PkElement {
    static styles: import('lit').CSSResult;
    private readonly hasSlotController;
    private readonly baseId;
    /** `stepper` (connected steps across the top), `rail` (steps down the side with summaries) or `compact` (a progress bar, for dialogs). */
    layout: PkWizardLayout;
    /** Value of the active step. Defaults to the first step that isn't skipped. */
    value: string;
    /** `linear` lets people revisit only earlier steps. `free` lets them open any step. */
    navigation: PkWizardNavigation;
    /** Title shown by the `compact` layout and used as the step list's accessible name. */
    heading: string;
    headingLevel: PkWizardHeadingLevel;
    /**
     * Post the closest form, or the one named by `form`, on every move instead of switching
     * steps in the browser. The form receives `{action-name}[direction]` (`next`, `back`,
     * `jump` or `finish`) and `{action-name}[step]` (the step being opened).
     */
    submit: boolean;
    /** ID of the form to post when `submit` is set. Defaults to the closest form. */
    form: string;
    actionName: string;
    hideFooter: boolean;
    /** Shows the primary button's spinner, for example while a step is posting. */
    loading: boolean;
    backLabel: string;
    nextLabel: string;
    finishLabel: string;
    /** Label for a Cancel button. Leave empty for none. */
    cancelLabel: string;
    /** Progress text. `{current}`, `{total}` and `{label}` are replaced. */
    progressLabel: string;
    doneLabel: string;
    errorLabel: string;
    skippedLabel: string;
    private steps;
    private panel?;
    private focusPanelAfterUpdate;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private handleStepUpdate;
    private collectSteps;
    private handleSlotChange;
    private stepValue;
    private isSkipped;
    private get currentIndex();
    /** Value of the active step. */
    get currentStep(): string;
    private view;
    private canOpen;
    private findOpen;
    private get isLast();
    private get isFirst();
    /** Move to the next step that isn't skipped, or finish on the last one. */
    next(): void;
    /** Move to the previous step that isn't skipped. */
    back(): void;
    /** Open a step by value, if the navigation mode allows it. */
    goTo(value: string): void;
    private move;
    private finish;
    private cancel;
    private resolveForm;
    private setHiddenInput;
    private postForm;
    willUpdate(): void;
    updated(): void;
    private progressText;
    private stateText;
    private renderMarker;
    private renderStepItem;
    private renderStepList;
    private renderHeading;
    private renderFooter;
    private renderPanel;
    render(): TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-wizard': PkWizard;
    }
}
//# sourceMappingURL=pk-wizard.d.ts.map