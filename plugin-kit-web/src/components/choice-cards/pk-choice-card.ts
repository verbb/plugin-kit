import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { customElement, property, query } from '../../decorators.js';
import type { PropertyValues } from 'lit';

import { PkElement } from '../../base/pk-element.js';
import { renderCheckboxCheckIcon } from '../../icons/checkbox-indicators.js';
import { HasSlotController } from '../../internal/has-slot.js';
// Side-effect import — a disabled card with a reason renders `pk-tooltip` in its shadow tree.
import '../tooltip/pk-tooltip.js';
import { pkChoiceCardStyles } from './pk-choice-card.styles.js';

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
@customElement('pk-choice-card')
export class PkChoiceCard extends PkElement {
    static override styles = pkChoiceCardStyles;

    /** Value submitted when this card is selected. Give every card a non-empty value, such as `none` for a “None” card. */
    @property()
    value = '';

    /** Disables the card and removes it from the tab order. */
    @property({ type: Boolean, reflect: true })
    disabled = false;

    /** Why the card is disabled. Shown in a tooltip and read as part of the card's description. */
    @property({ attribute: 'disabled-reason' })
    disabledReason = '';

    /** Places the `media` slot beside the text (`start`) or above it (`top`). */
    @property({ attribute: 'media-position', reflect: true })
    mediaPosition: PkChoiceCardMediaPosition = 'start';

    /** Whether the card is selected. Set by `pk-choice-cards` from its value. */
    @property({ type: Boolean, reflect: true })
    checked = false;

    /** @internal Set by `pk-choice-cards`. */
    @property({ type: Boolean, attribute: false })
    multiple = false;

    /** @internal Set by `pk-choice-cards`. */
    @property({ attribute: false })
    indicator: PkChoiceCardIndicator = 'start';

    /** @internal Set by `pk-choice-cards`. */
    @property({ attribute: false })
    size: PkChoiceCardSize = 'default';

    /** @internal Set by `pk-choice-cards`. */
    @property({ type: Boolean, attribute: false })
    invalid = false;

    /** @internal Set by `pk-choice-cards`. */
    @property({ type: Boolean, attribute: false })
    required = false;

    /** @internal Set by `pk-choice-cards` when the group is disabled. */
    @property({ type: Boolean, attribute: false })
    forceDisabled = false;

    /** @internal Set by `pk-choice-cards`: the joined direction, or empty when the cards are apart. */
    @property({ attribute: false })
    join: PkChoiceCardJoin = '';

    /** @internal Set by `pk-choice-cards`: first card of a joined group. */
    @property({ type: Boolean, attribute: false })
    joinFirst = false;

    /** @internal Set by `pk-choice-cards`: last card of a joined group. */
    @property({ type: Boolean, attribute: false })
    joinLast = false;

    /** @internal Set by `pk-choice-cards`: the input's tab stop, for the group's roving tab index. */
    @property({ type: Number, attribute: false })
    controlTabIndex = 0;

    /** @internal Set by `pk-choice-cards`: position and count, since inputs in separate shadow roots don't group natively. */
    @property({ type: Number, attribute: false })
    positionInSet = 0;

    /** @internal Set by `pk-choice-cards`. */
    @property({ type: Number, attribute: false })
    setSize = 0;

    @query('.input')
    private input?: HTMLInputElement;

    private hasRendered = false;

    private readonly hasSlotController = new HasSlotController(this, 'description', 'media', 'badge');

    /** @internal Whether the card or its group is disabled. */
    get isDisabled(): boolean {
        return this.disabled || this.forceDisabled;
    }

    override updated(changed: PropertyValues): void {
        super.updated(changed);

        // The group owns the selection and the tab stop, so it needs to hear when either input to them changes.
        if (this.hasRendered && (changed.has('value') || changed.has('disabled'))) {
            this.dispatchEvent(new Event('pk-choice-card-sync', { bubbles: true }));
        }

        this.hasRendered = true;

        // The native input keeps its own checked state after a click, so re-assert the group's value.
        if (this.input && changed.has('checked')) {
            this.input.checked = this.checked;
        }
    }

    /** Focuses the card's input. */
    focusControl(options?: FocusOptions): void {
        this.input?.focus(options);
    }

    /** The native `input` event is composed, so it would reach the group's listeners before the group decides. */
    private stopNativeInput(event: Event): void {
        event.stopPropagation();
    }

    private handleChange(event: Event): void {
        event.stopPropagation();
        const input = event.target as HTMLInputElement;

        if (this.isDisabled) {
            input.checked = this.checked;
            return;
        }

        const checked = input.checked;

        // The group decides the outcome, so the input waits for the `checked` property it sets.
        input.checked = this.checked;

        this.dispatchEvent(new CustomEvent<PkChoiceCardToggleDetail>('pk-choice-card-toggle', {
            detail: { value: this.value, checked },
            bubbles: true,
            composed: true,
        }));
    }

    private renderIndicator() {
        return html`
            <span
                part="indicator"
                class=${classMap({
                    indicator: true,
                    'indicator--radio': !this.multiple,
                    'indicator--check': this.multiple,
                    'indicator--end': this.indicator === 'end',
                })}
                aria-hidden="true"
            >${this.multiple ? renderCheckboxCheckIcon() : nothing}</span>
        `;
    }

    override render() {
        const hasDescription = this.hasSlotController.test('description');
        const hasMedia = this.hasSlotController.test('media');
        const hasBadge = this.hasSlotController.test('badge');
        const reason = this.isDisabled ? this.disabledReason.trim() : '';
        // A multiple group always shows its checkboxes, so people can tell it apart from a single choice.
        const indicator = this.multiple && this.indicator === 'none' ? 'start' : this.indicator;
        const describedBy = [hasDescription ? 'description' : '', reason ? 'reason' : ''].filter(Boolean).join(' ');

        const card = html`
            <label
                part="base"
                slot=${reason ? 'trigger' : nothing}
                class=${classMap({
                    card: true,
                    'card--sm': this.size === 'sm',
                    'card--top': hasMedia && this.mediaPosition === 'top',
                    'card--indicator-end': indicator === 'end',
                    'card--checked': this.checked,
                    'card--disabled': this.isDisabled,
                    'card--invalid': this.invalid,
                    'card--joined-row': this.join === 'row',
                    'card--joined-column': this.join === 'column',
                    'card--joined-first': this.join !== '' && this.joinFirst,
                    'card--joined-last': this.join !== '' && this.joinLast,
                })}
                data-state=${this.checked ? 'checked' : nothing}
                ?data-disabled=${this.isDisabled}
            >
                <input
                    part="input"
                    class="input"
                    type=${this.multiple ? 'checkbox' : 'radio'}
                    .checked=${this.checked}
                    ?disabled=${this.isDisabled}
                    ?required=${this.required && !this.multiple}
                    value=${this.value}
                    tabindex=${this.controlTabIndex}
                    aria-labelledby="title"
                    aria-describedby=${describedBy || nothing}
                    aria-invalid=${this.invalid ? 'true' : nothing}
                    aria-posinset=${this.positionInSet > 0 ? String(this.positionInSet) : nothing}
                    aria-setsize=${this.setSize > 0 ? String(this.setSize) : nothing}
                    @input=${this.stopNativeInput}
                    @change=${this.handleChange}
                />
                ${indicator === 'start' && !(hasMedia && this.mediaPosition === 'top') ? this.renderIndicator() : nothing}
                <span part="media" class="media" ?hidden=${!hasMedia}><slot name="media"></slot></span>
                <span class="content">
                    ${indicator === 'start' && hasMedia && this.mediaPosition === 'top' ? this.renderIndicator() : nothing}
                    <span part="body" class="body">
                        <span part="title" class="title" id="title">
                            <slot></slot>
                            <span part="badge" class="badge" ?hidden=${!hasBadge}><slot name="badge"></slot></span>
                        </span>
                        <span part="description" class="description" id="description" ?hidden=${!hasDescription}>
                            <slot name="description"></slot>
                        </span>
                    </span>
                </span>
                ${indicator === 'end' ? this.renderIndicator() : nothing}
                ${reason ? html`<span class="sr-only" id="reason">${reason}</span>` : nothing}
            </label>
        `;

        return reason
            ? html`<pk-tooltip class="tooltip" content=${reason}>${card}</pk-tooltip>`
            : card;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-choice-card': PkChoiceCard;
    }
}
