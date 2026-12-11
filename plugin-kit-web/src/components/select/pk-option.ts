import { html, nothing } from 'lit';
import type { PropertyValues } from 'lit';
import { customElement, property } from '../../decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';

import { check, renderIconHtml } from '../../icons/index.js';
import { PkElement } from '../../base/pk-element.js';
import { splitHighlightParts } from '../../utils/highlight-text.js';
import { pkOptionStyles } from './pk-option.styles.js';

const CHECK_ICON = renderIconHtml(check);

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
@customElement('pk-option')
export class PkOption extends PkElement {
    // The host takes focus itself; delegating would look for a focusable descendant.
    static override shadowRootOptions: ShadowRootInit = {
        mode: 'open',
        delegatesFocus: false,
    };

    static override styles = pkOptionStyles;

    /** Option value submitted / emitted when selected. */
    @property()
    value = '';

    /**
     * Optional short label for the closed trigger / filter identity.
     * When set, preferred over concatenating rich default-slot text (title + subtitle).
     */
    @property()
    label = '';

    /** Disables the option so it cannot be selected. */
    @property({ type: Boolean, reflect: true })
    disabled = false;

    /** Whether this option is currently selected. */
    @property({ type: Boolean, reflect: true })
    selected = false;

    /** Keyboard / pointer highlight within the listbox. */
    @property({ type: Boolean, reflect: true })
    highlighted = false;

    /** Hides the option from the list (e.g. filtered combobox results). */
    @property({ type: Boolean, reflect: true })
    hidden = false;

    @property({ type: Number, attribute: 'focus-index' })
    focusIndex = -1;

    @property()
    optionId = '';

    /** When set, the label renders with matching query text highlighted (combobox filter). */
    @property({ attribute: false })
    matchQuery = '';

    constructor() {
        super();
        // Host listeners catch clicks on slotted content and keys while the host has focus.
        this.addEventListener('click', this.handleClick);
        this.addEventListener('mousedown', this.handleMouseDown);
        this.addEventListener('mouseenter', this.handleMouseEnter);
        this.addEventListener('keydown', this.handleKeyDown);
    }

    /** Focus the option (listbox keyboard navigation). */
    focusControl(preventScroll = true): void {
        this.tabIndex = this.focusIndex;
        this.focus({ preventScroll });
    }

    /**
     * Label for the closed combobox/select value.
     * Prefers the `label` attribute when set; otherwise default-slot text
     * (excluding `slot="start"`), joined with spaces for multi-node layouts.
     */
    getLabel(): string {
        if (this.label.trim()) {
            return this.label.trim();
        }

        return this.getDefaultSlotText();
    }

    /** Full default-slot text for typeahead matching (includes subtitle lines). */
    getSearchText(): string {
        return this.getDefaultSlotText() || this.getLabel();
    }

    private getDefaultSlotText(): string {
        // Owners read labels before the first render, and highlighting removes
        // the default slot. Read light DOM so decorations never enter the label.
        return [...this.childNodes]
            .filter((node) => node.nodeType === Node.TEXT_NODE || (node instanceof Element && !node.getAttribute('slot')))
            .map((node) => (node.textContent ?? '').trim())
            .filter(Boolean)
            .join(' ');
    }

    /** True when the default slot has element children (custom multi-line / rich layouts). */
    private hasRichLabelContent(): boolean {
        return [...this.children].some((node) => {
            if (!(node instanceof HTMLElement)) {
                return false;
            }

            // Named slots (e.g. start) are not part of the label.
            return !node.slot || node.slot === '';
        });
    }

    /** Light-DOM elements assigned to the start decoration slot. */
    getStartElements(): HTMLElement[] {
        return [...this.querySelectorAll(':scope > [slot="start"]')].filter(
            (node): node is HTMLElement => node instanceof HTMLElement,
        );
    }

    override connectedCallback(): void {
        super.connectedCallback();
        // The host is the option, so a combobox input can reference it from inside
        // its own shadow root and Select can focus it. Host attributes rather than
        // ElementInternals, so tools that read the DOM (Playwright roles, axe) see it.
        this.setAttribute('role', 'option');
    }

    protected override willUpdate(changed: PropertyValues<this>): void {
        if (changed.has('focusIndex')) {
            this.tabIndex = this.focusIndex;
        }

        if (changed.has('selected')) {
            this.setAttribute('aria-selected', this.selected ? 'true' : 'false');
        }

        if (changed.has('disabled')) {
            if (this.disabled) {
                this.setAttribute('aria-disabled', 'true');
            } else {
                this.removeAttribute('aria-disabled');
            }
        }
    }

    override firstUpdated(): void {
        const startSlot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="start"]');

        startSlot?.addEventListener('slotchange', () => this.syncStartDecoration());
        this.syncStartDecoration();
    }

    private syncStartDecoration(): void {
        this.toggleAttribute('data-has-start', this.getStartElements().length > 0);
    }

    private handleClick = (): void => {
        if (this.disabled) {
            return;
        }

        this.dispatchEvent(new CustomEvent('pk-option-select', {
            detail: { value: this.value },
            bubbles: true,
            composed: true,
        }));
    };

    private handleMouseDown = (event: MouseEvent): void => {
        // Only the roving focus target may take focus. Combobox options leave focus
        // on the owner's input, which carries the active-option reference.
        if (this.focusIndex < 0) {
            event.preventDefault();
        }
    };

    private handleMouseEnter = (): void => {
        if (this.disabled || this.hidden) {
            return;
        }

        this.dispatchEvent(new CustomEvent('pk-option-highlight', {
            detail: { value: this.value },
            bubbles: true,
            composed: true,
        }));
    };

    private handleKeyDown = (event: KeyboardEvent): void => {
        const navKeys = new Set([
            'ArrowDown',
            'ArrowUp',
            'ArrowLeft',
            'ArrowRight',
            'Home',
            'End',
            'Enter',
            ' ',
            'Escape',
        ]);

        if (!navKeys.has(event.key)) {
            return;
        }

        const owner = this.closest('pk-select, pk-combobox, pk-autocomplete');
        const panel = owner ? null : this.closest('[role="listbox"]');

        if (!owner && !panel) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        const keydownEvent = new CustomEvent('pk-listbox-keydown', {
            detail: { keyboardEvent: event },
            bubbles: true,
        });

        if (owner) {
            owner.dispatchEvent(keydownEvent);
            return;
        }

        panel!.dispatchEvent(keydownEvent);
    };

    private renderLabel() {
        const query = this.matchQuery.trim();
        // Flat highlight replaces the default slot — that collapses custom layouts
        // (title + subtitle) into one run when filtering. Keep the slot for rich content.
        if (!query || this.hasRichLabelContent()) {
            return html`
                <span part="label" class="label">
                    <slot></slot>
                </span>
            `;
        }

        const label = this.getLabel();
        const parts = splitHighlightParts(label, query);

        return html`
            <span part="label" class="label">
                ${parts.map((part) => part.match
                    ? html`<mark class="match">${part.text}</mark>`
                    : html`<span>${part.text}</span>`)}
            </span>
        `;
    }

    override render() {
        return html`
            <div part="option" class="option" id=${this.optionId || nothing}>
                <span part="start" class="start">
                    <slot name="start"></slot>
                </span>
                ${this.renderLabel()}
                <span part="check" class="check" aria-hidden="true">${unsafeSVG(CHECK_ICON)}</span>
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-option': PkOption;
    }
}
