import { PkElement } from '../../base/pk-element.js';
export type PkSetupStepHeadingLevel = 2 | 3 | 4 | 5 | 6;
/**
 * One step of a `pk-setup-checklist`. The step's done state comes from the plugin's real data,
 * and the checklist works out its number and whether it's the current step.
 *
 * The action is hidden once the step is done, and the `change` slot shows instead. A `snippet` uses Plugin Kit's
 * copy pattern: a one-line snippet sits in a read-only `pk-input` with `pk-copy-button` in its end slot, and a
 * longer one in a code block with the copy button in its corner.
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
 * @csspart snippet - The template snippet and its copy button.
 * @csspart actions - The action or change link.
 *
 * @event pk-copy - The snippet was copied. Fired by its `pk-copy-button`.
 * @event pk-copy-error - The snippet couldn't be copied. Fired by its `pk-copy-button`.
 * @event pk-setup-step-update - Internal. Tells the parent checklist to recount after `done` or the action changes.
 *
 * @dependency pk-input - Holds a one-line snippet.
 * @dependency pk-copy-button - Copies the snippet.
 */
export declare class PkSetupStep extends PkElement {
    static styles: import('lit').CSSResult[];
    private readonly hasSlotController;
    /** The step as an action in sentence case, such as "Create a mailing list". */
    heading: string;
    /** Whether the plugin has seen this step done. */
    done: boolean;
    /** A short template tag to copy, shown with a copy button until the step is done. */
    snippet: string;
    /** Set by `pk-setup-checklist` to the step's position, starting at 1. */
    position: number;
    /** Set by `pk-setup-checklist` on the first step that isn't done. */
    current: boolean;
    /** Set by `pk-setup-checklist` to one level below its own heading. */
    headingLevel: PkSetupStepHeadingLevel;
    /** Set by `pk-setup-checklist`. Read out after a done step's heading. */
    doneLabel: string;
    /** Set by `pk-setup-checklist`. The snippet copy button's accessible name. */
    copyLabel: string;
    /** Set by `pk-setup-checklist`. The copy button's accessible name just after copying. */
    copiedLabel: string;
    connectedCallback(): void;
    private handleActionSlotChange;
    updated(changed: Map<string, unknown>): void;
    private renderSnippet;
    private renderActions;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-setup-step': PkSetupStep;
    }
}
//# sourceMappingURL=pk-setup-step.d.ts.map