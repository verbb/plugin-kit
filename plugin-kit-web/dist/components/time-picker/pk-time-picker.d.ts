import { PropertyValues } from 'lit';
import { PkSelect } from '../select/pk-select.js';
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
export declare class PkTimePicker extends PkSelect {
    static styles: import('lit').CSSResult[];
    private optionsSeeded;
    /** The option added for a value that isn't in the list. */
    private valueOption;
    connectedCallback(): void;
    protected willUpdate(changed: PropertyValues<this>): void;
    private ensureTimeOptions;
    private createOptionElement;
    /** The list only has every half hour, so a time between those needs its own option. */
    private ensureValueOption;
    private ensureClockIcon;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-time-picker': PkTimePicker;
    }
}
//# sourceMappingURL=pk-time-picker.d.ts.map