import type { PropertyValues } from 'lit';

import { customElement } from '../../decorators.js';

import { createIconElement, clock } from '../../icons/index.js';
import { PkSelect } from '../select/pk-select.js';
// Time picker seeds light-DOM options at connect — register the CE so getLabel() works.
import '../select/pk-option.js';
import type { PkOption } from '../select/pk-option.js';
import { pkSelectStyles } from '../select/pk-select.styles.js';
import { createTimeOption, generateTimeOptions, type TimeOption } from '../../utils/time-options.js';
import { pkTimePickerStyles } from './pk-time-picker.styles.js';

/**
 * Time picker — select wrapper with 30-minute increments and a clock icon.
 * Mirrors React `TimePicker` (not  `pk-time-input`).
 * A value between increments, such as `09:15`, is added to the list so it can be seen and kept.
 *
 * @slot start - Overrides the default clock icon
 * @slot - Additional `pk-option` items append after the generated list
 *
 * @event input
 * @event change
 * @event pk-change - `detail.value`
 */
@customElement('pk-time-picker')
export class PkTimePicker extends PkSelect {
    // Flatten — `pkSelectStyles` is already a CSSResult[].
    static override styles = [...pkSelectStyles, pkTimePickerStyles];

    private optionsSeeded = false;
    /** The option added for a value that isn't in the list. */
    private valueOption: PkOption | null = null;

    override connectedCallback(): void {
        this.ensureTimeOptions();
        this.ensureClockIcon();
        super.connectedCallback();
    }

    protected override willUpdate(changed: PropertyValues<this>): void {
        if (changed.has('value')) {
            this.ensureValueOption();
        }

        super.willUpdate(changed);
    }

    private ensureTimeOptions(): void {
        if (this.optionsSeeded || this.querySelector('pk-option')) {
            this.optionsSeeded = true;
            return;
        }

        for (const option of generateTimeOptions()) {
            this.append(this.createOptionElement(option));
        }

        this.optionsSeeded = true;
    }

    private createOptionElement(option: TimeOption): PkOption {
        const element = document.createElement('pk-option');
        element.value = option.value;
        element.textContent = option.label;

        return element;
    }

    /** The list only has every half hour, so a time between those needs its own option. */
    private ensureValueOption(): void {
        const option = createTimeOption(this.value);
        const elements = this.getOptionElements();

        if (!option || elements.some((element) => element.value === option.value)) {
            return;
        }

        // Only the latest is kept, so changing the value again and again doesn't fill the list.
        this.valueOption?.remove();

        const element = this.createOptionElement(option);
        this.valueOption = element;
        const next = elements.find((item) => item.isConnected && createTimeOption(item.value) && item.value > option.value);

        if (next) {
            next.before(element);
        } else {
            this.append(element);
        }
    }

    private ensureClockIcon(): void {
        if (this.querySelector('[slot="start"]')) {
            return;
        }

        const icon = createIconElement(clock);
        icon.setAttribute('slot', 'start');
        this.prepend(icon);
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-time-picker': PkTimePicker;
    }
}
