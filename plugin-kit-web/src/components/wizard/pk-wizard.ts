import { html, nothing, type TemplateResult } from 'lit';
import { customElement, property, query, state } from '../../decorators.js';

import { uniqueId } from '../../a11y/focus.js';
import { PkElement } from '../../base/pk-element.js';
import {
    PkStepChangeEvent,
    PkWizardCancelEvent,
    PkWizardFinishEvent,
    type PkWizardDirection,
} from '../../events/pk-wizard.js';
import { HasSlotController } from '../../internal/has-slot.js';
import '../button/pk-button.js';
import { PkWizardStep } from './pk-wizard-step.js';
import { pkWizardStyles } from './pk-wizard.styles.js';

export type PkWizardLayout = 'stepper' | 'rail' | 'compact';
export type PkWizardNavigation = 'linear' | 'free';
export type PkWizardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

type StepView = 'done' | 'current' | 'upcoming' | 'error' | 'skipped';

const checkIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`;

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
@customElement('pk-wizard')
export class PkWizard extends PkElement {
    static override styles = pkWizardStyles;

    private readonly hasSlotController = new HasSlotController(this, 'footer-start');

    private readonly baseId = uniqueId('pk-wizard');

    /** `stepper` (connected steps across the top), `rail` (steps down the side with summaries) or `compact` (a progress bar, for dialogs). */
    @property({ reflect: true })
    layout: PkWizardLayout = 'stepper';

    /** Value of the active step. Defaults to the first step that isn't skipped. */
    @property({ reflect: true })
    value = '';

    /** `linear` lets people revisit only earlier steps. `free` lets them open any step. */
    @property({ reflect: true })
    navigation: PkWizardNavigation = 'linear';

    /** Title shown by the `compact` layout and used as the step list's accessible name. */
    @property()
    heading = '';

    @property({ type: Number, attribute: 'heading-level' })
    headingLevel: PkWizardHeadingLevel = 2;

    /**
     * Post the closest form, or the one named by `form`, on every move instead of switching
     * steps in the browser. The form receives `{action-name}[direction]` (`next`, `back`,
     * `jump` or `finish`) and `{action-name}[step]` (the step being opened).
     */
    @property({ type: Boolean, reflect: true })
    submit = false;

    /** ID of the form to post when `submit` is set. Defaults to the closest form. */
    @property()
    form = '';

    @property({ attribute: 'action-name' })
    actionName = 'wizard';

    @property({ type: Boolean, attribute: 'hide-footer', reflect: true })
    hideFooter = false;

    /** Shows the primary button's spinner, for example while a step is posting. */
    @property({ type: Boolean, reflect: true })
    loading = false;

    @property({ attribute: 'back-label' })
    backLabel = 'Back';

    @property({ attribute: 'next-label' })
    nextLabel = 'Continue';

    @property({ attribute: 'finish-label' })
    finishLabel = 'Finish';

    /** Label for a Cancel button. Leave empty for none. */
    @property({ attribute: 'cancel-label' })
    cancelLabel = '';

    /** Progress text. `{current}`, `{total}` and `{label}` are replaced. */
    @property({ attribute: 'progress-label' })
    progressLabel = 'Step {current} of {total}';

    @property({ attribute: 'done-label' })
    doneLabel = 'Completed';

    @property({ attribute: 'error-label' })
    errorLabel = 'Needs attention';

    @property({ attribute: 'skipped-label' })
    skippedLabel = 'Skipped';

    @state()
    private steps: PkWizardStep[] = [];

    @query('.panel')
    private panel?: HTMLElement;

    private focusPanelAfterUpdate = false;

    override connectedCallback(): void {
        super.connectedCallback();
        this.addEventListener('pk-wizard-step-update', this.handleStepUpdate);
        this.collectSteps();
    }

    override disconnectedCallback(): void {
        this.removeEventListener('pk-wizard-step-update', this.handleStepUpdate);
        super.disconnectedCallback();
    }

    private handleStepUpdate = (): void => {
        this.requestUpdate();
    };

    private collectSteps(): void {
        this.steps = [...this.children].filter((el): el is PkWizardStep => el instanceof PkWizardStep);
    }

    private handleSlotChange(): void {
        this.collectSteps();
    }

    private stepValue(step: PkWizardStep, index: number): string {
        return step.value || String(index + 1);
    }

    private isSkipped(step: PkWizardStep): boolean {
        return step.state === 'skipped' || step.disabled;
    }

    private get currentIndex(): number {
        const byValue = this.steps.findIndex((step, i) => this.stepValue(step, i) === this.value);

        if (byValue !== -1) {
            return byValue;
        }

        const firstOpen = this.steps.findIndex((step) => !this.isSkipped(step));

        return firstOpen === -1 ? 0 : firstOpen;
    }

    /** Value of the active step. */
    get currentStep(): string {
        const step = this.steps[this.currentIndex];

        return step ? this.stepValue(step, this.currentIndex) : '';
    }

    private view(index: number): StepView {
        const step = this.steps[index];
        const current = this.currentIndex;

        if (index === current) {
            return 'current';
        }

        if (step.state === 'error' || step.state === 'skipped') {
            return step.state;
        }

        return index < current ? 'done' : 'upcoming';
    }

    private canOpen(index: number): boolean {
        const step = this.steps[index];

        if (!step || index === this.currentIndex || this.isSkipped(step)) {
            return false;
        }

        return this.navigation === 'free' || index < this.currentIndex;
    }

    private findOpen(from: number, direction: 1 | -1): number {
        for (let i = from + direction; i >= 0 && i < this.steps.length; i += direction) {
            if (!this.isSkipped(this.steps[i])) {
                return i;
            }
        }

        return -1;
    }

    private get isLast(): boolean {
        return this.findOpen(this.currentIndex, 1) === -1;
    }

    private get isFirst(): boolean {
        return this.findOpen(this.currentIndex, -1) === -1;
    }

    /** Move to the next step that isn't skipped, or finish on the last one. */
    next(): void {
        const target = this.findOpen(this.currentIndex, 1);

        if (target === -1) {
            this.finish();
            return;
        }

        this.move(target, 'next');
    }

    /** Move to the previous step that isn't skipped. */
    back(): void {
        const target = this.findOpen(this.currentIndex, -1);

        if (target !== -1) {
            this.move(target, 'back');
        }
    }

    /** Open a step by value, if the navigation mode allows it. */
    goTo(value: string): void {
        const target = this.steps.findIndex((step, i) => this.stepValue(step, i) === value);

        if (target !== -1 && this.canOpen(target)) {
            this.move(target, 'jump');
        }
    }

    private move(target: number, direction: PkWizardDirection): void {
        const from = this.currentStep;
        const to = this.stepValue(this.steps[target], target);
        const event = new PkStepChangeEvent({ from, to, direction });

        this.dispatchEvent(event);

        if (event.defaultPrevented) {
            return;
        }

        if (this.submit) {
            this.postForm(direction, to);
            return;
        }

        this.value = to;
        this.focusPanelAfterUpdate = true;
    }

    private finish(): void {
        const event = new PkWizardFinishEvent(this.currentStep);

        this.dispatchEvent(event);

        if (!event.defaultPrevented && this.submit) {
            this.postForm('finish', this.currentStep);
        }
    }

    private cancel(): void {
        this.dispatchEvent(new PkWizardCancelEvent(this.currentStep));
    }

    private resolveForm(): HTMLFormElement | null {
        if (this.form) {
            const el = this.ownerDocument.getElementById(this.form);

            return el instanceof HTMLFormElement ? el : null;
        }

        return this.closest('form');
    }

    private setHiddenInput(form: HTMLFormElement, name: string, value: string): void {
        let input = form.querySelector<HTMLInputElement>(`input[type="hidden"][name="${CSS.escape(name)}"]`);

        if (!input) {
            input = this.ownerDocument.createElement('input');
            input.type = 'hidden';
            input.name = name;
            form.append(input);
        }

        input.value = value;
    }

    private postForm(direction: PkWizardDirection | 'finish', step: string): void {
        const form = this.resolveForm();

        if (!form) {
            console.warn('pk-wizard: `submit` is set but no form was found.');
            return;
        }

        this.setHiddenInput(form, `${this.actionName}[direction]`, direction);
        this.setHiddenInput(form, `${this.actionName}[step]`, step);

        // Back and jumps skip browser validation, since the current step may be half filled in.
        // Validation runs synchronously inside requestSubmit, so the old value can be restored straight after.
        const noValidate = form.noValidate;

        if (direction === 'back' || direction === 'jump') {
            form.noValidate = true;
        }

        if (typeof form.requestSubmit === 'function') {
            form.requestSubmit();
        } else {
            form.submit();
        }

        form.noValidate = noValidate;
    }

    override willUpdate(): void {
        const current = this.currentIndex;

        this.steps.forEach((step, i) => {
            step.active = i === current;
        });
    }

    override updated(): void {
        // In the narrow rail the step list scrolls sideways, so keep the current step in view.
        // Scrolling the list itself avoids scrollIntoView moving the whole page.
        const rail = this.renderRoot.querySelector<HTMLElement>('.rail');
        const current = rail?.querySelector<HTMLElement>('.step[data-view="current"]');

        if (rail && current && rail.scrollWidth > rail.clientWidth) {
            const left = current.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft;
            rail.scrollLeft = Math.max(0, left - (rail.clientWidth - current.offsetWidth) / 2);
        }

        if (this.focusPanelAfterUpdate) {
            this.focusPanelAfterUpdate = false;
            this.panel?.focus({ preventScroll: false });
        }
    }

    private progressText(): string {
        const step = this.steps[this.currentIndex];
        const open = this.steps.filter((s) => !this.isSkipped(s));
        const position = open.indexOf(step) + 1;

        return this.progressLabel
            .replace('{current}', String(position || 1))
            .replace('{total}', String(open.length))
            .replace('{label}', step?.label ?? '');
    }

    private stateText(view: StepView): string {
        return view === 'done'
            ? this.doneLabel
            : view === 'error'
                ? this.errorLabel
                : view === 'skipped'
                    ? this.skippedLabel
                    : '';
    }

    private renderMarker(view: StepView, index: number): TemplateResult {
        const content = view === 'done' ? checkIcon : view === 'error' ? '!' : view === 'skipped' ? '–' : index + 1;
        const hasError = view === 'current' && this.steps[index]?.state === 'error';

        return html`<span part="marker" class="marker" ?data-error=${hasError} aria-hidden="true">${content}</span>`;
    }

    private renderStepItem(step: PkWizardStep, index: number): TemplateResult {
        const view = this.view(index);
        const open = this.canOpen(index);
        const stateText = this.stateText(view);
        const showSummary = this.layout === 'rail' && (view === 'done' || view === 'error') && step.summary;
        const inner = html`
            ${this.renderMarker(view, index)}
            <span class="text">
                <span class="label">${step.label}</span>
                ${showSummary ? html`<span part="summary" class="summary">${step.summary}</span>` : nothing}
            </span>
            ${stateText ? html`<span class="sr-only">, ${stateText}</span>` : nothing}
        `;

        return html`
            <li
                part="step"
                class="step"
                data-view=${view}
                aria-current=${view === 'current' ? 'step' : nothing}
            >
                ${open
                    ? html`<button type="button" class="step-target" @click=${() => this.goTo(this.stepValue(step, index))}>${inner}</button>`
                    : html`<span class="step-target">${inner}</span>`}
            </li>
        `;
    }

    private renderStepList(): TemplateResult {
        return html`
            <ol part="steps" class="steps" aria-label=${this.heading || nothing}>
                ${this.steps.map((step, i) => this.renderStepItem(step, i))}
            </ol>
        `;
    }

    private renderHeading(text: string, id?: string): TemplateResult {
        return html`<div part="heading" class="heading" role="heading" aria-level=${this.headingLevel} id=${id ?? nothing}>${text}</div>`;
    }

    private renderFooter(): TemplateResult | typeof nothing {
        if (this.hideFooter) {
            return nothing;
        }

        const step = this.steps[this.currentIndex];
        const primary = step?.nextLabel || (this.isLast ? this.finishLabel : this.nextLabel);

        return html`
            <div part="footer" class="footer">
                <div class="footer-start">
                    ${this.isFirst
                        ? nothing
                        : html`<pk-button class="back" @click=${() => this.back()}>${this.backLabel}</pk-button>`}
                    ${this.hasSlotController.test('footer-start') ? html`<slot name="footer-start"></slot>` : nothing}
                </div>
                <div class="footer-end">
                    ${this.cancelLabel
                        ? html`<pk-button class="cancel" variant="transparent" @click=${() => this.cancel()}>${this.cancelLabel}</pk-button>`
                        : nothing}
                    <pk-button class="next" variant="primary" ?loading=${this.loading} @click=${() => this.next()}>${primary}</pk-button>
                </div>
            </div>
        `;
    }

    private renderPanel(labelledBy: string): TemplateResult {
        return html`
            <div part="panel" class="panel" role="group" tabindex="-1" aria-labelledby=${labelledBy}>
                <slot @slotchange=${this.handleSlotChange}></slot>
            </div>
        `;
    }

    override render() {
        const step = this.steps[this.currentIndex];
        const headingId = `${this.baseId}-heading`;

        if (this.layout === 'compact') {
            return html`
                <div part="base" class="base">
                    <div part="header" class="header">
                        <div class="header-row">
                            ${this.renderHeading(this.heading || step?.label || '', headingId)}
                            <span class="progress-text" aria-live="polite">${this.progressText()}${this.heading && step ? html` · ${step.label}` : nothing}</span>
                        </div>
                        <div part="progress" class="progress" aria-hidden="true">
                            ${this.steps.filter((s) => !this.isSkipped(s)).map((s) => html`<i data-view=${this.view(this.steps.indexOf(s))}></i>`)}
                        </div>
                    </div>
                    ${this.renderPanel(headingId)}
                    ${this.renderFooter()}
                </div>
            `;
        }

        if (this.layout === 'rail') {
            return html`
                <div part="base" class="base">
                    <nav class="rail">${this.renderStepList()}</nav>
                    <div class="main">
                        <div part="header" class="header">
                            <span class="progress-text">${this.progressText()}</span>
                            ${this.renderHeading(step?.label ?? '', headingId)}
                        </div>
                        ${this.renderPanel(headingId)}
                        ${this.renderFooter()}
                    </div>
                </div>
            `;
        }

        return html`
            <div part="base" class="base">
                <nav class="stepper">${this.renderStepList()}</nav>
                <span class="sr-only" id=${headingId}>${step?.label ?? ''}, ${this.progressText()}</span>
                ${this.renderPanel(headingId)}
                ${this.renderFooter()}
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-wizard': PkWizard;
    }
}
