import { html, nothing } from 'lit';
import { customElement, property, state } from '../../decorators.js';

import { uniqueId } from '../../a11y/focus.js';
import { PkElement } from '../../base/pk-element.js';
import { HasSlotController } from '../../internal/has-slot.js';
import { PkSetupStep, type PkSetupStepHeadingLevel } from './pk-setup-step.js';
import { pkSetupChecklistStyles } from './pk-setup-checklist.styles.js';

export type PkSetupChecklistHeadingLevel = 1 | 2 | 3 | 4 | 5;
export type PkSetupChecklistPrimaryAction = 'current' | 'none';
export type PkSetupChecklistAppearance = 'card' | 'plain';

/** Marks a button the checklist made primary, so it only ever undoes its own change. */
const PRIMARY_MARK = 'data-pk-setup-primary';

/** The button inside a step's `action` slot: the slotted element itself, or the first button within it, such as in a form. */
function findActionButton(action: Element): HTMLElement | null {
    const selector = 'pk-button, .btn, button';

    return (action.matches(selector) ? action : action.querySelector(selector)) as HTMLElement | null;
}

/**
 * The first-run checklist a plugin shows on its landing page until its first real outcome, such as
 * the first thing it was installed to collect or send. Each `pk-setup-step` says whether it's done, and
 * the checklist numbers the steps, counts them and marks the first one not done as current.
 *
 * The current step's action is the page's primary button unless `primary-action="none"`, which suits a page
 * whose header already has a primary button. A `pk-button` gets `variant="primary"`, and anything else gets
 * `primary-class` (Craft's `submit` by default).
 *
 * Put an optional `aside` beside the card for something the steps can't say, such as a few facts
 * worth knowing first or a preview of what people see right now. Without one, the card takes the
 * full width. The aside moves below the card in narrow containers.
 *
 * @slot - `pk-setup-step` elements, in order.
 * @slot intro - One sentence saying what will appear on this page once setup is done.
 * @slot aside - Optional content for a second card beside the checklist, including its own heading.
 *
 * @csspart base - The grid holding the card and the aside.
 * @csspart card - The checklist card.
 * @csspart header - The heading, intro and count.
 * @csspart heading - The checklist's heading.
 * @csspart intro - The intro wrapper.
 * @csspart count - The "{done} of {total} done" text.
 * @csspart steps - The list of steps.
 * @csspart aside - The aside card.
 *
 * @cssproperty --pk-setup-checklist-padding - Inline padding of each card. With `appearance="plain"`, how far the current step's highlight reaches past the checklist on each side, such as Craft's `--pane-padding`.
 * @cssproperty --pk-setup-checklist-accent - Marker colour of the current step.
 * @cssproperty --pk-setup-checklist-done - Marker colour of a done step.
 * @cssproperty --pk-setup-checklist-current-background - Background of the current step's row.
 * @cssproperty --pk-setup-checklist-card-background - Card background.
 * @cssproperty --pk-setup-checklist-card-shadow - Card border and shadow.
 * @cssproperty --pk-setup-checklist-aside-width - Minimum width of the aside beside the card.
 */
@customElement('pk-setup-checklist')
export class PkSetupChecklist extends PkElement {
    static override styles = pkSetupChecklistStyles;

    private readonly hasSlotController = new HasSlotController(this, 'intro', 'aside');

    private readonly headingId = uniqueId('pk-setup-checklist-heading');

    /** Names the outcome in Title Case, such as "Start Sending Newsletters". Leave out the number of steps. */
    @property()
    heading = '';

    /** Steps use one level below this. */
    @property({ type: Number, attribute: 'heading-level' })
    headingLevel: PkSetupChecklistHeadingLevel = 2;

    /** Progress text. `{done}` and `{total}` are replaced. */
    @property({ attribute: 'count-label' })
    countLabel = '{done} of {total} done';

    /** Read out after a done step's heading. */
    @property({ attribute: 'done-label' })
    doneLabel = '(done)';

    /** Accessible name of a step snippet's copy button. */
    @property({ attribute: 'copy-label' })
    copyLabel = 'Copy';

    /** The copy button's accessible name just after a step's snippet is copied. */
    @property({ attribute: 'copied-label' })
    copiedLabel = 'Copied';

    /** `current` makes the current step's action the primary button. Use `none` when the page header already has one. */
    @property({ attribute: 'primary-action', reflect: true })
    primaryAction: PkSetupChecklistPrimaryAction = 'current';

    /** Class that makes a slotted button primary. A `pk-button` gets `variant="primary"` instead. */
    @property({ attribute: 'primary-class' })
    primaryClass = 'submit';

    /** `card` draws the checklist and aside as cards. `plain` drops the cards, for a checklist inside a pane that is already one. */
    @property({ reflect: true })
    appearance: PkSetupChecklistAppearance = 'card';

    @state()
    private steps: PkSetupStep[] = [];

    /** How many steps are done. */
    get doneCount(): number {
        return this.steps.filter((step) => step.done).length;
    }

    /** Position of the current step, starting at 1, or 0 once every step is done. */
    get currentPosition(): number {
        return this.steps.findIndex((step) => !step.done) + 1;
    }

    override connectedCallback(): void {
        super.connectedCallback();
        this.addEventListener('pk-setup-step-update', this.handleStepUpdate);
        this.collectSteps();
    }

    override disconnectedCallback(): void {
        this.removeEventListener('pk-setup-step-update', this.handleStepUpdate);
        super.disconnectedCallback();
    }

    private handleStepUpdate = (): void => {
        this.requestUpdate();
    };

    private collectSteps(): void {
        this.steps = [...this.children].filter((el): el is PkSetupStep => el instanceof PkSetupStep);
    }

    override willUpdate(): void {
        // Steps are numbered and marked from here, so a plugin only ever says which ones are done.
        const current = this.currentPosition;
        const stepHeadingLevel = Math.min(this.headingLevel + 1, 6) as PkSetupStepHeadingLevel;

        this.steps.forEach((step, index) => {
            step.position = index + 1;
            step.current = index + 1 === current;
            step.headingLevel = stepHeadingLevel;
            step.doneLabel = this.doneLabel;
            step.copyLabel = this.copyLabel;
            step.copiedLabel = this.copiedLabel;
        });
    }

    override updated(): void {
        this.syncPrimaryAction();
    }

    /**
     * Gives the current step's action the primary treatment and takes it from every other step. Only changes the
     * checklist made itself are undone, so a class or variant the page set stays put.
     */
    private syncPrimaryAction(): void {
        this.steps.forEach((step) => {
            const primary = this.primaryAction === 'current' && step.current && !step.done;

            for (const action of step.querySelectorAll(':scope > [slot="action"]')) {
                const button = findActionButton(action);

                if (!button) {
                    continue;
                }

                const marked = button.hasAttribute(PRIMARY_MARK);

                if (primary && !marked) {
                    if (button.localName === 'pk-button') {
                        button.setAttribute(PRIMARY_MARK, button.getAttribute('variant') ?? '');
                        button.setAttribute('variant', 'primary');
                    } else if (!button.classList.contains(this.primaryClass)) {
                        button.setAttribute(PRIMARY_MARK, '');
                        button.classList.add(this.primaryClass);
                    }
                } else if (!primary && marked) {
                    if (button.localName === 'pk-button') {
                        const original = button.getAttribute(PRIMARY_MARK);

                        if (original) {
                            button.setAttribute('variant', original);
                        } else {
                            button.removeAttribute('variant');
                        }
                    } else {
                        button.classList.remove(this.primaryClass);
                    }

                    button.removeAttribute(PRIMARY_MARK);
                }
            }
        });
    }

    private renderCount() {
        if (!this.steps.length) {
            return nothing;
        }

        const text = this.countLabel
            .replaceAll('{done}', String(this.doneCount))
            .replaceAll('{total}', String(this.steps.length));

        return html`<span part="count" class="count">${text}</span>`;
    }

    override render() {
        const hasAside = this.hasSlotController.test('aside');

        return html`
            <div part="base" class="base" ?data-aside=${hasAside}>
                <section part="card" class="card checklist" aria-labelledby=${this.headingId}>
                    <div part="header" class="header">
                        <div class="header-text">
                            <div part="heading" class="heading" id=${this.headingId} role="heading" aria-level=${this.headingLevel}>${this.heading}</div>
                            ${this.hasSlotController.test('intro') ? html`<div part="intro" class="intro"><slot name="intro"></slot></div>` : nothing}
                        </div>
                        ${this.renderCount()}
                    </div>
                    <div part="steps" class="steps" role="list" aria-labelledby=${this.headingId}>
                        <slot @slotchange=${this.collectSteps}></slot>
                    </div>
                </section>
                ${hasAside ? html`<div part="aside" class="card aside"><slot name="aside"></slot></div>` : nothing}
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-setup-checklist': PkSetupChecklist;
    }
}
