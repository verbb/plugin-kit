import { PropertyValues } from 'lit';
import { PkFormAssociatedElement } from '../../base/pk-form-associated-element.js';
import { PkValidator } from '../../validators/index.js';
import { PkChoiceCardIndicator, PkChoiceCardSize } from './pk-choice-card.js';
export type PkChoiceCardsColumns = 'auto' | 1 | 2 | 3 | 4 | 5 | 6;
export type PkChoiceCardsSize = PkChoiceCardSize;
export type PkChoiceCardsIndicator = PkChoiceCardIndicator;
export type PkChoiceCardsValue = string | string[];
export type PkChoiceCardsChangeDetail = {
    value: PkChoiceCardsValue;
};
/**
 * A group of selectable cards, each with a title and optional description, media and badge. Single select by
 * default, like a radio group, or several with `multiple`, like a set of checkboxes.
 *
 * @slot label - Group label
 * @slot instructions - Instructions text
 * @slot hint - Alias for `instructions`
 * @slot - `pk-choice-card` items
 *
 * @fires pk-change - When the selection changes. `{ value: string | string[] }`
 * @fires input - When the selection changes
 * @fires change - When the selection changes
 *
 * @csspart form-control - Form control wrapper
 * @csspart label - Label text
 * @csspart instructions - Instructions text
 * @csspart cards - Cards container
 *
 * @cssproperty --pk-choice-cards-min-width - Narrowest a card gets before the grid wraps (`columns="auto"`) or
 *   drops to one column (fixed columns). Defaults to 180px, or 110px with `size="sm"`.
 * @cssproperty --pk-choice-cards-gap - Space between cards. Defaults to 0.5rem, or 0.375rem with `size="sm"`.
 * @cssproperty --pk-choice-cards-padding - Padding inside each card.
 * @cssproperty --pk-choice-cards-selected-color - Border, ring and indicator colour of a selected card.
 * @cssproperty --pk-choice-cards-selected-background - Background of a selected card.
 */
export declare class PkChoiceCards extends PkFormAssociatedElement {
    static shadowRootOptions: ShadowRootInit;
    static styles: import('lit').CSSResult[];
    static get validators(): PkValidator[];
    assumeInteractionOn: string[];
    private readonly hasSlotController;
    private _value;
    /**
     * The selected value. It's a string in a single group, or an array of strings with `multiple`, where each
     * selected value is submitted as its own form entry.
     */
    get value(): PkChoiceCardsValue;
    set value(value: PkChoiceCardsValue | null);
    /**
     * Initial value, reflected as the `value` attribute and restored when the form resets. Use a JSON array, such
     * as `value='["oak","walnut"]'`, to select several cards in a `multiple` group.
     */
    defaultValue: string[];
    /** Allows several cards to be selected, each shown with a checkbox. */
    multiple: boolean;
    /**
     * Number of columns, from 1 to 6, or `auto` to fit as many cards to a row as `--pk-choice-cards-min-width`
     * allows. Fixed columns drop to one column when the cards would be narrower than the minimum width.
     */
    columns: PkChoiceCardsColumns;
    /** `sm` suits compact preset tiles with a short hint. */
    size: PkChoiceCardsSize;
    /**
     * Where each card shows its radio or checkbox, either `start`, `end` (the top corner) or `none`. A `multiple`
     * group always shows its checkboxes, so `none` applies only to a single group.
     */
    indicator: PkChoiceCardsIndicator;
    /**
     * Removes the gap so the cards share borders, with only the outer corners rounded. Applies to one column, or one
     * row with as many columns as cards. A joined row becomes a joined stack when it drops to one column, and
     * `columns="auto"` or a wrapping grid stays apart.
     */
    joined: boolean;
    /** Marks the group invalid (visual and ARIA). */
    invalid: boolean;
    /** Group label. */
    label: string;
    /** Instructions shown under the label. */
    instructions: string;
    /** Accessible name for the group when it has no visible label. */
    ariaLabel: string | null;
    private items;
    /** A fixed-column grid too narrow for its minimum card width shows one column. */
    private stacked;
    private cardsElement?;
    private minWidthProbe?;
    private resizeObserver?;
    private measureFrame;
    /** The selected values as a list, whichever mode the group is in. */
    get selectedValues(): string[];
    protected syncFormValue(): void;
    protected resetToDefaultValue(): void;
    protected restoreFormState(state: string | File | FormData | null): void;
    protected get validationTarget(): HTMLElement | undefined;
    connectedCallback(): void;
    disconnectedCallback(): void;
    firstUpdated(changed: PropertyValues): void;
    willUpdate(changed: PropertyValues): void;
    updated(changed: PropertyValues): void;
    formResetCallback(): void;
    focus(options?: FocusOptions): void;
    private getAllCards;
    private syncItems;
    private getEnabledItems;
    /** How the cards join, given the columns that are showing. */
    private resolveJoin;
    private applySelection;
    /**
     * A single group has one tab stop, on the selected card or else the first enabled one, and the arrow keys move
     * between cards. In a multiple group every enabled card is a tab stop.
     */
    private syncTabStops;
    /** Checks whether fixed columns fit at the minimum card width, falling back to one column when they don't. */
    private measureColumns;
    private findCard;
    /** A card's own `value` or `disabled` changed, which can move the selection or the tab stop. */
    private handleCardSync;
    private handleCardToggle;
    private handleKeyDown;
    private select;
    private emitValueChange;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-choice-cards': PkChoiceCards;
    }
}
//# sourceMappingURL=pk-choice-cards.d.ts.map