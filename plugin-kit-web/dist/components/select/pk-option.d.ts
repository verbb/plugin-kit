import { PropertyValues } from 'lit';
import { PkElement } from '../../base/pk-element.js';
/**
 * Select option — use inside `pk-select`, `pk-combobox`, or `pk-autocomplete`.
 *
 * @slot start - Presentational decoration before the label (e.g. `pk-status`).
 * @slot - Option label
 *
 * @csspart start - Start decoration container
 * @csspart option - Option row
 * @csspart label - Option label
 * @csspart check - Selected-state check indicator
 *
 * @event pk-option-select - Emitted when the option is activated (click / Enter).
 * @event pk-option-highlight - Emitted when the option becomes the highlighted item.
 */
export declare class PkOption extends PkElement {
    static shadowRootOptions: ShadowRootInit;
    static styles: import('lit').CSSResult;
    /** Option value submitted / emitted when selected. */
    value: string;
    /**
     * Optional short label for the closed trigger / filter identity.
     * When set, preferred over concatenating rich default-slot text (title + subtitle).
     */
    label: string;
    /** Disables the option so it cannot be selected. */
    disabled: boolean;
    /** Whether this option is currently selected. */
    selected: boolean;
    /** Keyboard / pointer highlight within the listbox. */
    highlighted: boolean;
    /** Hides the option from the list (e.g. filtered combobox results). */
    hidden: boolean;
    focusIndex: number;
    optionId: string;
    /** When set, the label renders with matching query text highlighted (combobox filter). */
    matchQuery: string;
    constructor();
    /** Focus the option (listbox keyboard navigation). */
    focusControl(preventScroll?: boolean): void;
    /**
     * Label for the closed combobox/select value.
     * Prefers the `label` attribute when set; otherwise default-slot text
     * (excluding `slot="start"`), joined with spaces for multi-node layouts.
     */
    getLabel(): string;
    /** Full default-slot text for typeahead matching (includes subtitle lines). */
    getSearchText(): string;
    private getDefaultSlotText;
    /** True when the default slot has element children (custom multi-line / rich layouts). */
    private hasRichLabelContent;
    /** Light-DOM elements assigned to the start decoration slot. */
    getStartElements(): HTMLElement[];
    connectedCallback(): void;
    protected willUpdate(changed: PropertyValues<this>): void;
    firstUpdated(): void;
    private syncStartDecoration;
    private handleClick;
    private handleMouseDown;
    private handleMouseEnter;
    private handleKeyDown;
    private renderLabel;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-option': PkOption;
    }
}
//# sourceMappingURL=pk-option.d.ts.map