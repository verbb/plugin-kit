import { PropertyValues } from 'lit';
import { PkElement } from '../../base/pk-element.js';
export type PkChoiceCardMediaPosition = 'start' | 'top';
export type PkChoiceCardIndicator = 'start' | 'end' | 'none';
export type PkChoiceCardSize = 'default' | 'sm';
/** Where a card sits in a joined group, set by `pk-choice-cards`. */
export type PkChoiceCardJoin = '' | 'row' | 'column';
export type PkChoiceCardToggleDetail = {
    value: string;
    checked: boolean;
};
declare global {
    interface HTMLElementEventMap {
        'pk-choice-card-toggle': CustomEvent<PkChoiceCardToggleDetail>;
    }
}
/**
 * One card in `pk-choice-cards`. The group owns selection, keyboard handling and the submitted value, and sets the
 * group-level state on each card.
 *
 * Don't put links, buttons or other interactive content inside a card, because the whole card is the control.
 *
 * @slot - The card's title
 * @slot description - Supporting text, read as the control's description
 * @slot media - An icon, logo, image or illustration
 * @slot badge - A short status label after the title, such as “Recommended”
 *
 * @csspart base - The card
 * @csspart input - The native radio or checkbox input, visually hidden
 * @csspart indicator - The radio circle or checkbox square
 * @csspart media - Media wrapper
 * @csspart body - Wrapper for the title and description
 * @csspart title - Title row, holding the title and badge
 * @csspart badge - Badge wrapper
 * @csspart description - Description wrapper
 */
export declare class PkChoiceCard extends PkElement {
    static styles: import('lit').CSSResult;
    /** Value submitted when this card is selected. Give every card a non-empty value, such as `none` for a “None” card. */
    value: string;
    /** Disables the card and removes it from the tab order. */
    disabled: boolean;
    /** Why the card is disabled. Shown in a tooltip and read as part of the card's description. */
    disabledReason: string;
    /** Places the `media` slot beside the text (`start`) or above it (`top`). */
    mediaPosition: PkChoiceCardMediaPosition;
    /** Whether the card is selected. Set by `pk-choice-cards` from its value. */
    checked: boolean;
    /** @internal Set by `pk-choice-cards`. */
    multiple: boolean;
    /** @internal Set by `pk-choice-cards`. */
    indicator: PkChoiceCardIndicator;
    /** @internal Set by `pk-choice-cards`. */
    size: PkChoiceCardSize;
    /** @internal Set by `pk-choice-cards`. */
    invalid: boolean;
    /** @internal Set by `pk-choice-cards`. */
    required: boolean;
    /** @internal Set by `pk-choice-cards` when the group is disabled. */
    forceDisabled: boolean;
    /** @internal Set by `pk-choice-cards`: the joined direction, or empty when the cards are apart. */
    join: PkChoiceCardJoin;
    /** @internal Set by `pk-choice-cards`: first card of a joined group. */
    joinFirst: boolean;
    /** @internal Set by `pk-choice-cards`: last card of a joined group. */
    joinLast: boolean;
    /** @internal Set by `pk-choice-cards`: the input's tab stop, for the group's roving tab index. */
    controlTabIndex: number;
    /** @internal Set by `pk-choice-cards`: position and count, since inputs in separate shadow roots don't group natively. */
    positionInSet: number;
    /** @internal Set by `pk-choice-cards`. */
    setSize: number;
    private input?;
    private hasRendered;
    private readonly hasSlotController;
    /** @internal Whether the card or its group is disabled. */
    get isDisabled(): boolean;
    updated(changed: PropertyValues): void;
    /** Focuses the card's input. */
    focusControl(options?: FocusOptions): void;
    /** The native `input` event is composed, so it would reach the group's listeners before the group decides. */
    private stopNativeInput;
    private handleChange;
    private renderIndicator;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-choice-card': PkChoiceCard;
    }
}
//# sourceMappingURL=pk-choice-card.d.ts.map