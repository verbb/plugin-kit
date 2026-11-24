import { PkElement } from '../../base/pk-element.js';
export type PkSetupChecklistHeadingLevel = 1 | 2 | 3 | 4 | 5;
export type PkSetupChecklistPrimaryAction = 'current' | 'none';
export type PkSetupChecklistAppearance = 'card' | 'plain';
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
export declare class PkSetupChecklist extends PkElement {
    static styles: import('lit').CSSResult;
    private readonly hasSlotController;
    private readonly headingId;
    /** Names the outcome in Title Case, such as "Start Sending Newsletters". Leave out the number of steps. */
    heading: string;
    /** Steps use one level below this. */
    headingLevel: PkSetupChecklistHeadingLevel;
    /** Progress text. `{done}` and `{total}` are replaced. */
    countLabel: string;
    /** Read out after a done step's heading. */
    doneLabel: string;
    /** Accessible name of a step snippet's copy button. */
    copyLabel: string;
    /** The copy button's accessible name just after a step's snippet is copied. */
    copiedLabel: string;
    /** `current` makes the current step's action the primary button. Use `none` when the page header already has one. */
    primaryAction: PkSetupChecklistPrimaryAction;
    /** Class that makes a slotted button primary. A `pk-button` gets `variant="primary"` instead. */
    primaryClass: string;
    /** `card` draws the checklist and aside as cards. `plain` drops the cards, for a checklist inside a pane that is already one. */
    appearance: PkSetupChecklistAppearance;
    private steps;
    /** How many steps are done. */
    get doneCount(): number;
    /** Position of the current step, starting at 1, or 0 once every step is done. */
    get currentPosition(): number;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private handleStepUpdate;
    private collectSteps;
    willUpdate(): void;
    updated(): void;
    /**
     * Gives the current step's action the primary treatment and takes it from every other step. Only changes the
     * checklist made itself are undone, so a class or variant the page set stays put.
     */
    private syncPrimaryAction;
    private renderCount;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-setup-checklist': PkSetupChecklist;
    }
}
//# sourceMappingURL=pk-setup-checklist.d.ts.map