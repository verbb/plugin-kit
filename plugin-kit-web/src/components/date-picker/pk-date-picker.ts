import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { customElement, property, query, state } from '../../decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { PropertyValues } from 'lit';

import { calendar, xmark, renderIconHtml } from '../../icons/index.js';
import { activeElements } from '../../a11y/active-elements.js';
import { isTopDismissible, registerDismissible, unregisterDismissible } from '../../a11y/dismissible-stack.js';
import { formControlStyles } from '../../base/form-control.styles.js';
import { PkFormAssociatedElement } from '../../base/pk-form-associated-element.js';
import { uniqueId } from '../../a11y/focus.js';
import { PkClearEvent } from '../../events/pk-clear.js';
import {
    PkAfterHideEvent,
    PkAfterShowEvent,
    PkHideEvent,
    PkShowEvent,
    type PkOverlaySource,
} from '../../events/overlay-lifecycle.js';
import { HasSlotController } from '../../internal/has-slot.js';
import { readLegacyInstructions } from '../../internal/field-labels.js';
import { MirrorValidator, RequiredValidator } from '../../validators/index.js';
// Keep the internal element registered when production builds erase type-only imports.
import '../popup/pk-popup.js';
import type { PkPopup, PkPopupPlacement } from '../popup/pk-popup.js';
import { PkCalendar, type PkCalendarDayContent } from '../calendar/pk-calendar.js';
import { coerceToDate, formatIsoDate, parseDateList, parseIsoDate, parseRange } from '../../utils/date.js';
import { formatHostDate, resolveHostLocale } from '../../utils/host-date.js';
import { waitForPopupReposition } from '../../utils/popup-placement-animation.js';
import { isPointerInsideOverlay } from '../../utils/popup-pointer.js';
import { pkDatePickerStyles } from './pk-date-picker.styles.js';

export type PkDatePickerSize = 'xs' | 'sm' | 'default' | 'lg' | 'xl';
export type PkDatePickerMode = 'single' | 'range' | 'multiple';

const CALENDAR_ICON = renderIconHtml(calendar);
const CLEAR_ICON = renderIconHtml(xmark);

/**
 * Date picker — mirrors React `DatePicker` ( `pk-date-input` API).
 *
 * @slot label
 * @slot instructions
 * @slot hint
 * @slot start
 * @slot end
 * @slot clear-icon
 * @slot expand-icon
 * @slot footer
 *
 * @event input
 * @event change
 * @event pk-clear
 */
@customElement('pk-date-picker')
export class PkDatePicker extends PkFormAssociatedElement {
    static override styles = [formControlStyles, pkDatePickerStyles];

    static override get validators() {
        return [...super.validators, MirrorValidator(), RequiredValidator()];
    }

    override assumeInteractionOn = ['input'];

    private readonly hasSlotController = new HasSlotController(
        this,
        'label',
        'instructions',
        'hint',
        'start',
        'end',
        'footer',
    );

    private readonly controlId = uniqueId('pk-date-picker');

    @property({ type: Boolean, reflect: true })
    open = false;

    @property({ reflect: true })
    placement: PkPopupPlacement = 'bottom';

    @property({ attribute: 'side-offset', type: Number })
    sideOffset = 4;

    @property({ reflect: true })
    size: PkDatePickerSize = 'default';

    @property({ reflect: true })
    mode: PkDatePickerMode = 'single';

    // Accept Date at the boundary (Formie/v1); willUpdate coerces to ISO string.
    @property()
    value: string | Date = '';

    @property({ attribute: 'default-value' })
    defaultValue = '';

    @property()
    label = '';

    @property()
    instructions = '';

    @property()
    placeholder = '';

    @property({ attribute: 'with-clear', type: Boolean })
    withClear = false;

    @property({ type: Boolean, reflect: true })
    readonly = false;

    @property({ type: Boolean, reflect: true })
    invalid = false;

    @property({ reflect: true })
    min = '';

    @property({ reflect: true })
    max = '';

    @property({ reflect: true })
    locale = '';

    @property({ attribute: 'disable-past', type: Boolean, reflect: true })
    disablePast = false;

    @property({ attribute: 'disable-future', type: Boolean, reflect: true })
    disableFuture = false;

    @property({ attribute: 'disabled-dates' })
    disabledDates = '';

    @property({ attribute: 'disabled-days-of-week', reflect: true })
    disabledDaysOfWeek = '';

    @property({ attribute: 'first-day-of-week', reflect: true })
    firstDayOfWeek: 'auto' | 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' = 'auto';

    @property({ attribute: 'with-outside-days', type: Boolean, reflect: true })
    withOutsideDays = true;

    @property({ attribute: 'with-week-numbers', type: Boolean, reflect: true })
    withWeekNumbers = false;

    @property({ attribute: 'weekday-format', reflect: true })
    weekdayFormat?: 'narrow' | 'short' | 'long';

    @property({ type: Number, reflect: true })
    months: 1 | 2 = 1;

    @property({ attribute: 'page-by', reflect: true })
    pageBy: 'months' | 'single' = 'months';

    @property({ attribute: 'min-range', type: Number })
    minRange = 0;

    @property({ attribute: 'max-range', type: Number })
    maxRange = 0;

    @property({ attribute: false })
    isDateDisabled?: (date: Date) => boolean;

    @property({ attribute: false })
    dayContent?: PkCalendarDayContent;

    @property({ attribute: 'with-label', type: Boolean })
    withLabel = false;

    @property({ attribute: 'with-instructions', type: Boolean })
    withInstructions = false;

    @property({ attribute: 'aria-label' })
    ariaLabel: string | null = null;

    /** When `full`, the control stretches to the host width. */
    @property({ reflect: true })
    width?: 'full';

    @query('.value-input')
    override input!: HTMLInputElement;

    @query('pk-popup')
    private popupElement!: PkPopup;

    @query('pk-calendar')
    private calendarElement?: PkCalendar;

    @query('.control')
    private controlElement!: HTMLElement;

    private dismissRegistered = false;

    private tabbing = false;

    @state()
    private daySlotNames: string[] = [];

    private childrenObserver?: MutationObserver;

    override connectedCallback(): void {
        this.instructions = readLegacyInstructions(this, this.instructions);

        if (this.hasAttribute('with-hint')) {
            this.withInstructions = true;
        }

        super.connectedCallback();
        this.addEventListener('focusout', this.onFocusOut);
        this.toggleAttribute('data-has-value', Boolean(this.value));
        this.setState('blank', !this.value);
        this.updateDaySlots();
        this.childrenObserver = new MutationObserver(() => this.updateDaySlots());
        this.childrenObserver.observe(this, { childList: true, attributes: true, attributeFilter: ['slot'] });
    }

    override disconnectedCallback(): void {
        this.childrenObserver?.disconnect();
        this.removeEventListener('focusout', this.onFocusOut);
        void this.closePanel('api');
        super.disconnectedCallback();
    }

    protected override willUpdate(changed: PropertyValues): void {
        if (changed.has('value')) {
            // Normalize Date → ISO so form values and parseIsoDate stay string-typed.
            // Formie/v1 pass `value={Date}`; assigning a Date used to throw in displayText.
            if (this.value instanceof Date) {
                this.value = formatIsoDate(coerceToDate(this.value));
            }

            this.toggleAttribute('data-has-value', Boolean(this.value));
            this.setState('blank', !this.value);
        }

        if (changed.has('open')) {
            this.setState('open', this.open);
            this.controlElement?.toggleAttribute('data-popup-open', this.open);
        }

        if (changed.has('mode')) {
            this.setState('range', this.mode === 'range');
            this.setState('multiple', this.mode === 'multiple');
        }

        super.willUpdate(changed);
    }

    private updateDaySlots(): void {
        const names = [...this.children]
            .map((child) => child.getAttribute('slot'))
            .filter((name): name is string => Boolean(name?.startsWith('day-')));

        if (names.join(',') !== this.daySlotNames.join(',')) {
            this.daySlotNames = names;
        }
    }

    /**
     * `value` accepts a Date at the boundary (Formie/v1) but is normalized to an ISO
     * string in willUpdate. Coerce defensively so string-typed consumers (form value,
     * parseRange) never receive a Date if they read before the next update tick.
     */
    private get valueString(): string {
        return this.value instanceof Date ? formatIsoDate(coerceToDate(this.value)) : this.value;
    }

    protected override syncFormValue(): void {
        this.setValue(this.valueString || '');
    }

    protected override resetToDefaultValue(): void {
        this.value = this.defaultValue;
    }

    protected override restoreFormState(state: string | File | FormData | null): void {
        if (typeof state === 'string') {
            this.value = state;
        }
    }

    private get resolvedLocale(): string {
        return this.locale || this.lang || resolveHostLocale();
    }

    private get displayText(): string {
        if (!this.value) {
            return this.placeholder;
        }

        if (this.mode === 'multiple') {
            const count = parseDateList(this.valueString).length;

            if (count === 0) {
                return this.placeholder;
            }

            return `${count} date${count === 1 ? '' : 's'} selected`;
        }

        if (this.mode === 'range') {
            const range = parseRange(this.valueString);

            if (range.from && range.to) {
                return `${formatHostDate(range.from, this.resolvedLocale)} – ${formatHostDate(range.to, this.resolvedLocale)}`;
            }

            if (range.from) {
                return formatHostDate(range.from, this.resolvedLocale);
            }

            return this.placeholder;
        }

        const date = parseIsoDate(this.value);

        return date ? formatHostDate(date, this.resolvedLocale) : this.placeholder;
    }

    get valueAsDate(): Date | null {
        return this.mode === 'single' ? parseIsoDate(this.value) : null;
    }

    get valueAsRange() {
        return parseRange(this.valueString);
    }

    /** Sorted, deduped selection for `multiple` mode (empty otherwise). */
    get valueAsDates(): Date[] {
        return this.mode === 'multiple' ? parseDateList(this.valueString) : [];
    }

    async show(): Promise<void> {
        await this.openPanel();
    }

    async hide(): Promise<void> {
        await this.closePanel('api');
    }

    clear(): void {
        if (this.disabled || this.readonly || !this.value) {
            return;
        }

        this.value = '';
        this.dispatchEvent(new PkClearEvent());
        this.emitValueChange();
        this.controlElement?.focus();
    }

    private emitValueChange(): void {
        this.dispatchEvent(new CustomEvent('pk-change', {
            detail: { value: this.value },
            bubbles: true,
            composed: true,
        }));

        this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    }

    private async openPanel(): Promise<void> {
        if (this.disabled || this.open) {
            return;
        }

        if (!this.dispatchEvent(new PkShowEvent())) {
            return;
        }

        this.open = true;
        this.registerDismissHandlers();

        await this.updateComplete;
        await waitForPopupReposition(this.popupElement, this.placement);

        this.dispatchEvent(new PkAfterShowEvent());
    }

    private async openPanelAndFocusCalendar(): Promise<void> {
        if (!this.open) {
            const revealed = waitForPopupReposition(this.popupElement, this.placement, 500, { requireEvent: true });
            void this.openPanel();
            await revealed;
        }

        if (this.open && this.shadowRoot?.activeElement === this.controlElement) {
            this.calendarElement?.focus();
        }
    }

    private async closePanel(source: PkOverlaySource = 'unknown', closedByUser = source === 'escape'): Promise<void> {
        if (!this.open) {
            return;
        }

        const hideEvent = new PkHideEvent(source);

        if (!this.dispatchEvent(hideEvent)) {
            return;
        }

        // Hiding the panel drops focus from the day in it, so return it to the control. Focus that has moved elsewhere
        // stays there. Safari doesn't focus a clicked day, so focus is on the page then.
        const hasFocus = (closedByUser && document.activeElement === document.body) || [...activeElements()].some((element) => this.isInside(element));

        if (source !== 'light-dismiss' && hasFocus) {
            this.controlElement?.focus({ preventScroll: true });
        }

        this.open = false;
        this.unregisterDismissHandlers();
        this.dispatchEvent(new PkAfterHideEvent());
    }

    private registerDismissHandlers(): void {
        if (this.dismissRegistered) {
            return;
        }

        registerDismissible(this);
        document.addEventListener('pointerdown', this.handleDocumentPointerDown, true);
        document.addEventListener('keydown', this.handleDocumentKeyDown, true);
        this.dismissRegistered = true;
    }

    private unregisterDismissHandlers(): void {
        if (!this.dismissRegistered) {
            return;
        }

        unregisterDismissible(this);
        document.removeEventListener('pointerdown', this.handleDocumentPointerDown, true);
        document.removeEventListener('keydown', this.handleDocumentKeyDown, true);
        this.dismissRegistered = false;
    }

    private handleDocumentPointerDown = (event: PointerEvent): void => {
        if (!this.open || !isTopDismissible(this)) {
            return;
        }

        if (this.isPointerInside(event)) {
            return;
        }

        void this.closePanel('light-dismiss');
    };

    private isPointerInside(event: PointerEvent): boolean {
        return isPointerInsideOverlay(event, {
            host: this,
            panel: this.popupElement?.querySelector('.panel') ?? undefined,
        });
    };

    private handleDocumentKeyDown = (event: KeyboardEvent): void => {
        if (event.key === 'Tab') {
            // The browser moves focus straight after this event.
            this.tabbing = true;
            window.setTimeout(() => {
                this.tabbing = false;
            });
        }

        if (!this.open || event.key !== 'Escape' || !isTopDismissible(this)) {
            return;
        }

        event.preventDefault();
        // The dialog around it would close as well.
        event.stopPropagation();
        void this.closePanel('escape');
    };

    /** Tabbing out closes the calendar. Limited to Tab, because Safari also drops focus when a button is clicked. */
    private onFocusOut = (event: FocusEvent): void => {
        if (this.tabbing && !this.isInside(event.relatedTarget)) {
            void this.closePanel('light-dismiss');
        }
    };

    /** Whether something is in the date picker or its footer, which another component's slot can also fill. */
    private isInside(target: EventTarget | null): boolean {
        let node = target instanceof Node ? target : null;

        while (node && node !== this) {
            node = (node instanceof Element ? node.assignedSlot : null) ?? node.parentNode ?? (node instanceof ShadowRoot ? node.host : null);
        }

        return node === this;
    }

    private handleControlClick = (): void => {
        if (this.disabled) {
            return;
        }

        if (this.open) {
            void this.closePanel('api', true);
            return;
        }

        void this.openPanel();
    };

    private handleControlKeyDown = (event: KeyboardEvent): void => {
        // The clear button sits inside the control and handles its own keys.
        if (this.disabled || event.target !== event.currentTarget) {
            return;
        }

        if (event.key === 'ArrowDown' && event.altKey) {
            event.preventDefault();
            void this.openPanelAndFocusCalendar();
            return;
        }

        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();

            // Holding the key that chose a day would open the calendar again.
            if (!event.repeat) {
                this.handleControlClick();
            }
        }
    };

    private handleClearClick = (event: Event): void => {
        event.preventDefault();
        event.stopPropagation();
        this.clear();
    };

    private handleCalendarChange = (event: Event): void => {
        const calendar = event.target as PkCalendar;
        this.value = calendar.value;
        this.emitValueChange();

        if (this.mode === 'single' && calendar.value) {
            void this.closePanel('api', true);
        }

        if (this.mode === 'range' && parseRange(calendar.value).from && parseRange(calendar.value).to) {
            void this.closePanel('api', true);
        }
    };

    private handleCalendarInput = (event: Event): void => {
        const calendar = event.target as PkCalendar;
        this.value = calendar.value;
        this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    };

    private renderClearButton() {
        if (!this.withClear || !this.value || this.disabled) {
            return nothing;
        }

        return html`
            <button
                type="button"
                class="icon-button clear-button"
                part="clear-button"
                aria-label="Clear date"
                ?disabled=${this.disabled}
                @click=${this.handleClearClick}
            >
                <slot name="clear-icon">
                    <span class="icon" aria-hidden="true">${unsafeSVG(CLEAR_ICON)}</span>
                </slot>
            </button>
        `;
    }

    private renderCalendarIcon() {
        return html`
            <span class="calendar-icon" part="expand-icon" aria-hidden="true">
                <slot name="expand-icon">
                    <span class="icon">${unsafeSVG(CALENDAR_ICON)}</span>
                </slot>
            </span>
        `;
    }

    override render() {
        const hasValue = Boolean(this.value);
        const display = this.displayText;
        const showPlaceholder = !hasValue;

        return html`
            <div part="form-control" class="form-control">
                ${this.label || this.hasSlotController.test('label')
                    ? html`
                        <label part="label" class="label" for=${this.controlId}>
                            <slot name="label">${this.label}</slot>
                        </label>
                    `
                    : nothing}

                <div part="form-control-input" class="form-control-input">
                    <input
                        class="value-input"
                        type="hidden"
                        .value=${this.value}
                        ?required=${this.required}
                    />

                    <div
                        part="base"
                        id=${this.controlId}
                        class=${classMap({
                            control: true,
                            'is-disabled': this.disabled,
                        })}
                        role="combobox"
                        aria-expanded=${this.open ? 'true' : 'false'}
                        aria-haspopup="dialog"
                        aria-label=${this.ariaLabel ?? nothing}
                        tabindex=${this.disabled ? '-1' : '0'}
                        @click=${this.handleControlClick}
                        @keydown=${this.handleControlKeyDown}
                    >
                        ${this.hasSlotController.test('start')
                            ? html`<span part="start" class="control-start"><slot name="start"></slot></span>`
                            : nothing}

                        ${this.renderCalendarIcon()}

                        <span
                            part="input"
                            class=${classMap({
                                'display-value': true,
                                'is-placeholder': showPlaceholder,
                            })}
                        >
                            ${display}
                        </span>

                        ${this.renderClearButton()}

                        ${this.hasSlotController.test('end')
                            ? html`<span part="end" class="control-end"><slot name="end"></slot></span>`
                            : nothing}
                    </div>

                    <pk-popup
                        .active=${this.open}
                        .anchor=${this.controlElement ?? ''}
                        .placement=${this.placement}
                        .distance=${this.sideOffset}
                    >
                        <div part="popup" class="panel" role="dialog" aria-label="Choose date">
                            <pk-calendar
                                part="calendar"
                                .bordered=${false}
                                .mode=${this.mode}
                                .value=${this.value}
                                .min=${this.min}
                                .max=${this.max}
                                .locale=${this.resolvedLocale}
                                .months=${this.months}
                                .pageBy=${this.pageBy}
                                .firstDayOfWeek=${this.firstDayOfWeek}
                                .withOutsideDays=${this.withOutsideDays}
                                .withWeekNumbers=${this.withWeekNumbers}
                                .weekdayFormat=${this.weekdayFormat ?? nothing}
                                .minRange=${this.minRange}
                                .maxRange=${this.maxRange}
                                .disablePast=${this.disablePast}
                                .disableFuture=${this.disableFuture}
                                .disabledDatesRaw=${this.disabledDates}
                                .disabledDaysOfWeek=${this.disabledDaysOfWeek}
                                .isDateDisabled=${this.isDateDisabled}
                                .dayContent=${this.dayContent}
                                .disabled=${this.disabled}
                                .readonly=${this.readonly}
                                @change=${this.handleCalendarChange}
                                @input=${this.handleCalendarInput}
                            >
                                ${this.daySlotNames.map((name) => html`
                                    <slot name=${name} slot=${name}></slot>
                                `)}
                                <slot name="footer" slot="footer"></slot>
                            </pk-calendar>
                        </div>
                    </pk-popup>
                </div>

                ${this.instructions || this.hasSlotController.test('instructions') || this.hasSlotController.test('hint')
                    ? html`
                        <div part="instructions" class="instructions">
                            <slot name="instructions">
                                <slot name="hint">${this.instructions}</slot>
                            </slot>
                        </div>
                    `
                    : nothing}
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-date-picker': PkDatePicker;
    }
}
