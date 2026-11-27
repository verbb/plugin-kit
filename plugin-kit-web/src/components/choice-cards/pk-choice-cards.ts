import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { styleMap } from 'lit/directives/style-map.js';
import { customElement, property, query, state } from '../../decorators.js';
import type { ComplexAttributeConverter, PropertyValues } from 'lit';

import { formControlStyles } from '../../base/form-control.styles.js';
import { PkFormAssociatedElement } from '../../base/pk-form-associated-element.js';
import { HasSlotController } from '../../internal/has-slot.js';
import { hasInstructionContent, readLegacyInstructions } from '../../internal/field-labels.js';
import type { PkValidator } from '../../validators/index.js';
// Side-effect import — the group manages `pk-choice-card` children.
import './pk-choice-card.js';
import type {
    PkChoiceCard,
    PkChoiceCardIndicator,
    PkChoiceCardJoin,
    PkChoiceCardSize,
    PkChoiceCardToggleDetail,
} from './pk-choice-card.js';
import { pkChoiceCardsStyles } from './pk-choice-cards.styles.js';

export type PkChoiceCardsColumns = 'auto' | 1 | 2 | 3 | 4 | 5 | 6;
export type PkChoiceCardsSize = PkChoiceCardSize;
export type PkChoiceCardsIndicator = PkChoiceCardIndicator;
export type PkChoiceCardsValue = string | string[];

export type PkChoiceCardsChangeDetail = {
    value: PkChoiceCardsValue;
};

const MAX_COLUMNS = 6;

const columnsConverter: ComplexAttributeConverter<PkChoiceCardsColumns> = {
    fromAttribute(value) {
        if (value === 'auto') {
            return 'auto';
        }

        const count = Number.parseInt(value ?? '', 10);

        return (Number.isFinite(count) ? Math.min(Math.max(count, 1), MAX_COLUMNS) : 1) as PkChoiceCardsColumns;
    },
    toAttribute(value) {
        return String(value);
    },
};

/**
 * Normalises a value to a list of selected values. A JSON array in the `value` attribute lets Twig set several
 * values for a `multiple` group.
 */
function toValueList(value: unknown): string[] {
    if (value == null || value === '') {
        return [];
    }

    if (Array.isArray(value)) {
        return [...new Set(value.filter((item) => item != null && item !== '').map(String))];
    }

    const text = String(value);

    if (text.trimStart().startsWith('[')) {
        try {
            const parsed: unknown = JSON.parse(text);

            if (Array.isArray(parsed)) {
                return toValueList(parsed);
            }
        } catch {
            // Not JSON, so it's a single value that happens to start with a bracket.
        }
    }

    return [text];
}

const valueConverter: ComplexAttributeConverter<string[]> = {
    fromAttribute: (value) => toValueList(value),
    toAttribute: (value) => (value.length > 1 ? JSON.stringify(value) : (value[0] ?? '')),
};

const SINGLE_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', ' '];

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
@customElement('pk-choice-cards')
export class PkChoiceCards extends PkFormAssociatedElement {
    static override shadowRootOptions: ShadowRootInit = {
        mode: 'open',
        delegatesFocus: true,
    };

    static override styles = [formControlStyles, pkChoiceCardsStyles];

    static override get validators(): PkValidator[] {
        return [
            ...super.validators,
            {
                observedAttributes: ['required'],
                checkValidity: (element) => {
                    const group = element as PkChoiceCards;
                    const result = {
                        message: group.multiple
                            ? 'Please select at least one option.'
                            : 'Please select one of these options.',
                        isValid: true,
                        invalidKeys: [] as ReturnType<PkValidator['checkValidity']>['invalidKeys'],
                    };

                    if (!group.required || group.selectedValues.length > 0) {
                        return result;
                    }

                    result.isValid = false;
                    result.invalidKeys.push('valueMissing');

                    return result;
                },
            },
        ];
    }

    override assumeInteractionOn = ['change'];

    private readonly hasSlotController = new HasSlotController(this, 'instructions', 'hint', 'label');

    private _value: string[] | null = null;

    /**
     * The selected value. It's a string in a single group, or an array of strings with `multiple`, where each
     * selected value is submitted as its own form entry.
     */
    get value(): PkChoiceCardsValue {
        const values = this.selectedValues;

        return this.multiple ? values : (values[0] ?? '');
    }

    @state()
    set value(value: PkChoiceCardsValue | null) {
        this._value = value == null ? null : toValueList(value);
        this.valueHasChanged = true;
    }

    /**
     * Initial value, reflected as the `value` attribute and restored when the form resets. Use a JSON array, such
     * as `value='["oak","walnut"]'`, to select several cards in a `multiple` group.
     */
    @property({ attribute: 'value', converter: valueConverter })
    defaultValue: string[] = [];

    /** Allows several cards to be selected, each shown with a checkbox. */
    @property({ type: Boolean, reflect: true })
    multiple = false;

    /**
     * Number of columns, from 1 to 6, or `auto` to fit as many cards to a row as `--pk-choice-cards-min-width`
     * allows. Fixed columns drop to one column when the cards would be narrower than the minimum width.
     */
    @property({ reflect: true, converter: columnsConverter })
    columns: PkChoiceCardsColumns = 1;

    /** `sm` suits compact preset tiles with a short hint. */
    @property({ reflect: true })
    size: PkChoiceCardsSize = 'default';

    /**
     * Where each card shows its radio or checkbox, either `start`, `end` (the top corner) or `none`. A `multiple`
     * group always shows its checkboxes, so `none` applies only to a single group.
     */
    @property({ reflect: true })
    indicator: PkChoiceCardsIndicator = 'start';

    /**
     * Removes the gap so the cards share borders, with only the outer corners rounded. Applies to one column, or one
     * row with as many columns as cards. A joined row becomes a joined stack when it drops to one column, and
     * `columns="auto"` or a wrapping grid stays apart.
     */
    @property({ type: Boolean, reflect: true })
    joined = false;

    /** Marks the group invalid (visual and ARIA). */
    @property({ type: Boolean, reflect: true })
    invalid = false;

    /** Group label. */
    @property()
    label = '';

    /** Instructions shown under the label. */
    @property()
    instructions = '';

    /** Accessible name for the group when it has no visible label. */
    @property({ attribute: 'aria-label' })
    override ariaLabel: string | null = null;

    @state()
    private items: PkChoiceCard[] = [];

    /** A fixed-column grid too narrow for its minimum card width shows one column. */
    @state()
    private stacked = false;

    @query('.cards')
    private cardsElement?: HTMLElement;

    @query('.min-width-probe')
    private minWidthProbe?: HTMLElement;

    private resizeObserver?: ResizeObserver;

    private measureFrame = 0;

    /** The selected values as a list, whichever mode the group is in. */
    get selectedValues(): string[] {
        const values = this.valueHasChanged ? (this._value ?? []) : (this._value ?? this.defaultValue);

        // A copy, so changing the returned array (or an event's `detail.value`) can't change the group's state.
        return this.multiple ? [...values] : values.slice(0, 1);
    }

    protected override syncFormValue(): void {
        const values = this.selectedValues;

        if (!this.multiple) {
            this.setFormValue(values[0] ?? null);
            return;
        }

        if (!this.name || values.length === 0) {
            this.setFormValue(null);
            return;
        }

        const formData = new FormData();

        for (const value of values) {
            formData.append(this.name, value);
        }

        this.setFormValue(formData);
    }

    protected override resetToDefaultValue(): void {
        this._value = null;
        this.applySelection();
    }

    protected override restoreFormState(state: string | File | FormData | null): void {
        if (state instanceof FormData) {
            this.value = this.name ? state.getAll(this.name).map(String) : [];
        } else if (typeof state === 'string') {
            this.value = state;
        }

        this.applySelection();
    }

    protected override get validationTarget(): HTMLElement | undefined {
        return this.getAllCards().find((item) => !item.isDisabled) ?? this.getAllCards()[0];
    }

    override connectedCallback(): void {
        this.instructions = readLegacyInstructions(this, this.instructions);
        super.connectedCallback();
        this.addEventListener('keydown', this.handleKeyDown);
        this.addEventListener('pk-choice-card-toggle', this.handleCardToggle);
        this.addEventListener('pk-choice-card-sync', this.handleCardSync);

        // Set up on every connection, since disconnecting tears the observer down and a group can be moved.
        if (typeof ResizeObserver !== 'undefined') {
            // Measuring in the next frame keeps the layout change it causes out of the observer's own callback,
            // which would otherwise report a ResizeObserver loop.
            this.resizeObserver = new ResizeObserver(() => {
                cancelAnimationFrame(this.measureFrame);
                this.measureFrame = requestAnimationFrame(() => this.measureColumns());
            });
            this.resizeObserver.observe(this);
        }
    }

    override disconnectedCallback(): void {
        this.removeEventListener('keydown', this.handleKeyDown);
        this.removeEventListener('pk-choice-card-toggle', this.handleCardToggle);
        this.removeEventListener('pk-choice-card-sync', this.handleCardSync);
        this.resizeObserver?.disconnect();
        this.resizeObserver = undefined;
        cancelAnimationFrame(this.measureFrame);
        super.disconnectedCallback();
    }

    override firstUpdated(changed: PropertyValues): void {
        super.firstUpdated(changed);
        this.measureColumns();
    }

    override willUpdate(changed: PropertyValues): void {
        super.willUpdate(changed);

        // The converter only runs for the attribute, and frameworks often set the property to a string such as "3".
        if (changed.has('columns') && this.columns !== 'auto' && !Number.isInteger(this.columns)) {
            this.columns = columnsConverter.fromAttribute!(String(this.columns), undefined) as PkChoiceCardsColumns;
        }
    }

    override updated(changed: PropertyValues): void {
        if (
            changed.has('value') ||
            changed.has('defaultValue') ||
            changed.has('multiple') ||
            changed.has('disabled') ||
            changed.has('invalid') ||
            changed.has('required') ||
            changed.has('size') ||
            changed.has('indicator') ||
            changed.has('joined') ||
            changed.has('columns') ||
            changed.has('stacked') ||
            changed.has('items')
        ) {
            this.applySelection();
        }

        if (changed.has('columns') || changed.has('size') || changed.has('joined')) {
            this.measureColumns();
        }

        // The base class resyncs the form value for `value` changes; the initial value and mode matter too.
        if (changed.has('defaultValue') || changed.has('multiple')) {
            this.syncFormValue();
        }

        super.updated(changed);
    }

    override formResetCallback(): void {
        this._value = null;
        super.formResetCallback();
        this.applySelection();
    }

    override focus(options?: FocusOptions): void {
        if (this.disabled) {
            return;
        }

        const enabled = this.getEnabledItems();
        const target = enabled.find((item) => item.checked) ?? enabled[0];
        target?.focusControl(options);
    }

    private getAllCards(): PkChoiceCard[] {
        return [...this.querySelectorAll(':scope > pk-choice-card')] as PkChoiceCard[];
    }

    private syncItems = (): void => {
        this.items = this.getAllCards();
        this.applySelection();
    };

    private getEnabledItems(): PkChoiceCard[] {
        return this.getAllCards().filter((item) => !item.isDisabled);
    }

    /** How the cards join, given the columns that are showing. */
    private resolveJoin(count: number): PkChoiceCardJoin {
        if (!this.joined || count < 2 || this.columns === 'auto') {
            return '';
        }

        if (this.columns === 1 || this.stacked) {
            return 'column';
        }

        return this.columns === count ? 'row' : '';
    }

    private applySelection(): void {
        const cards = this.getAllCards();
        const selected = this.selectedValues;
        const join = this.resolveJoin(cards.length);

        cards.forEach((card, index) => {
            // React sets custom element booleans as properties, while hand-written HTML uses attributes. Keep a
            // card's own disabled state from either, without a past group-level disable sticking to every card.
            const itemDisabled = card.hasAttribute('disabled') || (card.disabled && !card.forceDisabled);
            card.disabled = itemDisabled;
            card.forceDisabled = this.disabled;
            card.checked = selected.includes(card.value);
            card.multiple = this.multiple;
            card.indicator = this.indicator;
            card.size = this.size;
            card.invalid = this.invalid;
            card.required = this.required;
            card.join = join;
            card.joinFirst = index === 0;
            card.joinLast = index === cards.length - 1;
            card.positionInSet = index + 1;
            card.setSize = cards.length;
        });

        this.syncTabStops(cards);
    }

    /**
     * A single group has one tab stop, on the selected card or else the first enabled one, and the arrow keys move
     * between cards. In a multiple group every enabled card is a tab stop.
     */
    private syncTabStops(cards: PkChoiceCard[]): void {
        const enabled = cards.filter((card) => !card.isDisabled);
        const stop = this.multiple ? null : (enabled.find((card) => card.checked) ?? enabled[0]);

        for (const card of cards) {
            if (card.isDisabled) {
                card.controlTabIndex = -1;
            } else {
                card.controlTabIndex = this.multiple || card === stop ? 0 : -1;
            }
        }
    }

    /** Checks whether fixed columns fit at the minimum card width, falling back to one column when they don't. */
    private measureColumns = (): void => {
        if (typeof this.columns !== 'number' || this.columns < 2 || !this.cardsElement || !this.minWidthProbe) {
            this.stacked = false;
            return;
        }

        const available = this.cardsElement.clientWidth;
        const minWidth = this.minWidthProbe.getBoundingClientRect().width;
        const gap = Number.parseFloat(getComputedStyle(this.cardsElement).columnGap) || 0;

        if (available === 0) {
            return;
        }

        this.stacked = available < this.columns * minWidth + (this.columns - 1) * gap;
    };

    private findCard(event: Event): PkChoiceCard | null {
        for (const node of event.composedPath()) {
            if (node instanceof HTMLElement && node.localName === 'pk-choice-card' && node.parentElement === this) {
                return node as PkChoiceCard;
            }
        }

        return null;
    }

    /** A card's own `value` or `disabled` changed, which can move the selection or the tab stop. */
    private handleCardSync = (event: Event): void => {
        event.stopPropagation();
        this.applySelection();
    };

    private handleCardToggle = (event: CustomEvent<PkChoiceCardToggleDetail>): void => {
        const card = this.findCard(event);
        event.stopPropagation();

        if (!card || card.isDisabled || this.disabled) {
            return;
        }

        if (this.multiple) {
            const values = this.selectedValues.filter((value) => value !== card.value);
            this.select(event.detail.checked ? [...values, card.value] : values);
            return;
        }

        this.select([card.value]);
    };

    private handleKeyDown = (event: KeyboardEvent): void => {
        // A multiple group leaves Tab and Space to the native checkboxes.
        if (this.multiple || this.disabled || !SINGLE_KEYS.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }

        const enabled = this.getEnabledItems();
        const current = this.findCard(event);

        if (!current || enabled.length === 0) {
            return;
        }

        event.preventDefault();

        let index = Math.max(enabled.indexOf(current), 0);

        if (event.key === 'Home') {
            index = 0;
        } else if (event.key === 'End') {
            index = enabled.length - 1;
        } else if (event.key !== ' ') {
            const rtl = getComputedStyle(this).direction === 'rtl';
            const back = event.key === 'ArrowUp' || event.key === (rtl ? 'ArrowRight' : 'ArrowLeft');
            index = (index + (back ? -1 : 1) + enabled.length) % enabled.length;
        }

        const target = enabled[index]!;
        this.select([target.value]);
        target.focusControl();
    };

    private select(values: string[]): void {
        const previous = this.selectedValues;

        if (this.multiple) {
            // Selected cards follow the cards' order, so the submitted order doesn't depend on click order. Values
            // without a card, set in code, are kept after them.
            const cardValues = this.getAllCards().map((card) => card.value);
            this.value = [
                ...cardValues.filter((value) => values.includes(value)),
                ...values.filter((value) => !cardValues.includes(value)),
            ];
        } else {
            this.value = values;
        }

        this.applySelection();

        const next = this.selectedValues;

        if (next.length !== previous.length || next.some((value, index) => value !== previous[index])) {
            this.emitValueChange();
        }
    }

    private emitValueChange(): void {
        this.dispatchEvent(new CustomEvent<PkChoiceCardsChangeDetail>('pk-change', {
            detail: { value: this.value },
            bubbles: true,
            composed: true,
        }));

        this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    override render() {
        const hasLabelSlot = this.hasSlotController.test('label');
        const hasInstructions = hasInstructionContent(
            (name, flag) => this.hasSlotController.test(name, flag),
            this.instructions,
        );
        const hasLabel = Boolean(this.label) || hasLabelSlot;
        const join = this.resolveJoin(this.items.length);

        return html`
            <div part="form-control" class="form-control">
                ${hasLabel
                    ? html`
                        <div part="label" class="form-control__label" id="label">
                            <slot name="label">${this.label}</slot>
                        </div>
                    `
                    : nothing}

                ${hasInstructions
                    ? html`
                        <div part="instructions" class="form-control__instructions" id="instructions">
                            <slot name="instructions">${this.instructions}</slot>
                            <slot name="hint"></slot>
                        </div>
                    `
                    : nothing}

                <div
                    part="cards"
                    class=${classMap({
                        cards: true,
                        'cards--auto': this.columns === 'auto',
                        'cards--stacked': this.stacked || this.columns === 1,
                        'cards--joined': join !== '',
                    })}
                    style=${styleMap({ '--_columns': typeof this.columns === 'number' ? String(this.columns) : null })}
                    role=${this.multiple ? 'group' : 'radiogroup'}
                    aria-labelledby=${hasLabel ? 'label' : nothing}
                    aria-label=${!hasLabel ? (this.ariaLabel ?? nothing) : nothing}
                    aria-describedby=${hasInstructions ? 'instructions' : nothing}
                    aria-invalid=${this.invalid ? 'true' : nothing}
                    aria-required=${this.required && !this.multiple ? 'true' : nothing}
                    aria-disabled=${this.disabled ? 'true' : nothing}
                >
                    <slot @slotchange=${this.syncItems}></slot>
                </div>
                <span class="min-width-probe" aria-hidden="true"></span>
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-choice-cards': PkChoiceCards;
    }
}
