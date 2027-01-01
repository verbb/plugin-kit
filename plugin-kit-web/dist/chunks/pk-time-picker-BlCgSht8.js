import { t as icons_exports } from "./icons-k1pvx6yX.js";
import { t as createIconElement } from "./render-DQZp_Rak.js";
import { i as customElement, t as __decorate } from "./decorate-7k4YEGMk.js";
import { n as pkSelectStyles, t as PkSelect } from "./pk-select-BjxAYA-n.js";
import "./pk-option-Ccp61sDO.js";
import { r as formatPhpTime } from "./host-date-Cid8MqpW.js";
import { css } from "lit";
import { getCraftHost } from "@verbb/plugin-kit-core/host";
//#region src/utils/time-options.ts
var timeOptionsCache = null;
/** A time option for an `H:i` value, labelled in the user's own time format, or null when the value isn't a time. */
function createTimeOption(value) {
	if (typeof value !== "string") return null;
	const [, hour, minute] = value.match(/^([01]\d|2[0-3]):([0-5]\d)$/) ?? [];
	if (hour === void 0 || minute === void 0) return null;
	const craft = getCraftHost()?.timepickerOptions;
	return {
		value,
		label: formatPhpTime(craft?.timeFormat || "g:i A", {
			hour: Number(hour),
			minute: Number(minute)
		}, craft?.lang)
	};
}
/** Generate time options in 30-minute increments — mirrors React `generateTimeOptions`. */
function generateTimeOptions() {
	if (timeOptionsCache) return timeOptionsCache;
	const options = [];
	for (let hour = 0; hour < 24; hour += 1) for (const minute of ["00", "30"]) options.push(createTimeOption(`${hour.toString().padStart(2, "0")}:${minute}`));
	timeOptionsCache = options;
	return options;
}
//#endregion
//#region src/components/time-picker/pk-time-picker.styles.ts
var pkTimePickerStyles = css`
    @layer pk-component {
        :host {
            display: inline-block;
            width: 8.125rem;
            min-width: 8.125rem;
            color: var(--pk-color-gray-700);
            --pk-select-trigger-border-width: 1px;
            --pk-select-item-min-height: 2.125rem;
            --pk-select-item-padding-block: 0;
            --pk-select-item-padding-inline: 10px;
            --pk-select-item-font-size: var(--pk-font-size-base);
        }

        .control {
            justify-content: flex-start;
            gap: 0.5rem;
            width: 100%;
            height: 2.125rem;
            min-height: 2.125rem;
            border-color: var(--pk-color-slate-400) !important;
            border-radius: var(--pk-radius-lg) !important;
            background: transparent !important;
            background-color: transparent !important;
            text-align: left;
            font-weight: 400;
            line-height: 1.2;
            cursor: default;
        }

        :host([open]) .control {
            background: var(--pk-color-slate-150, var(--pk-color-slate-100)) !important;
            background-color: var(--pk-color-slate-150, var(--pk-color-slate-100)) !important;
            border-color: var(--pk-color-slate-400) !important;
            box-shadow: none;
        }

        :host(:not([disabled])) .control:hover:not(:disabled) {
            background: var(--pk-color-slate-50) !important;
            background-color: var(--pk-color-slate-50) !important;
        }

        :host(:not([disabled])[open]) .control:hover:not(:disabled),
        :host(:not([disabled])) .control:active:not(:disabled) {
            background: var(--pk-color-slate-150, var(--pk-color-slate-100)) !important;
            background-color: var(--pk-color-slate-150, var(--pk-color-slate-100)) !important;
        }

        :host(:not([invalid]):not(:state(user-invalid))) .control:focus-visible,
        :host(:not([invalid]):not(:state(user-invalid))[data-state='focus-visible']) .control {
            border-color: var(--pk-color-sky-600) !important;
            box-shadow: var(--pk-input-focus-shadow);
        }

        :host(:not([invalid]):not(:state(user-invalid))[open]) .control:focus-visible,
        :host(:not([invalid]):not(:state(user-invalid))[open][data-state='focus-visible']) .control {
            border-color: var(--pk-color-slate-400) !important;
            box-shadow: none;
        }

        :host([invalid]) .control,
        :host(:state(user-invalid)) .control {
            border-color: var(--pk-color-error) !important;
        }

        :host([invalid]) .control:focus-visible,
        :host([invalid][data-state='focus-visible']) .control,
        :host(:state(user-invalid)) .control:focus-visible,
        :host(:state(user-invalid)[data-state='focus-visible']) .control {
            box-shadow: var(--pk-input-invalid-focus-shadow);
        }

        .control-start {
            color: var(--pk-color-gray-400);
            pointer-events: none;
        }

        .control-start svg {
            display: block;
            width: 14px;
            height: 14px;
        }

        .value {
            flex: 1;
            line-height: 1.2;
            color: inherit;
        }

        .value.is-placeholder {
            color: var(--pk-color-gray-400);
        }

        .icon {
            margin-inline-start: auto;
            color: var(--pk-color-gray-600);
        }

        .panel {
            min-width: 8rem;
            max-height: 15rem;
        }

        /* Editable-table cells: flush fill — must live here so !important beats the
         * standalone trigger chrome (external ::part cannot override it). */
        :host(.cell-pk-control) {
            display: block;
            width: 100%;
            min-width: 0;
            height: 100%;
            --pk-select-trigger-border-width: 0;
            --pk-select-item-min-height: 100%;
            --pk-select-item-padding-block: 0;
        }

        :host(.cell-pk-control) .control {
            width: 100%;
            height: 100% !important;
            min-height: 100% !important;
            border: 0 !important;
            border-radius: 0 !important;
            background: transparent !important;
            background-color: transparent !important;
        }

        :host(.cell-pk-control:not([disabled])) .control:hover:not(:disabled),
        :host(.cell-pk-control[open]) .control,
        :host(.cell-pk-control:not([disabled])[open]) .control:hover:not(:disabled),
        :host(.cell-pk-control:not([disabled])) .control:active:not(:disabled) {
            border-radius: 0 !important;
        }

        :host(.cell-pk-control:not([invalid]):not(:state(user-invalid))) .control:focus-visible,
        :host(.cell-pk-control:not([invalid]):not(:state(user-invalid))[data-state='focus-visible']) .control {
            border: 0 !important;
            box-shadow: inset 0 0 0 1px var(--pk-color-gray-200, #e5e7eb);
        }
    }
`;
//#endregion
//#region src/components/time-picker/pk-time-picker.ts
var PkTimePicker = class PkTimePicker extends PkSelect {
	constructor(..._args) {
		super(..._args);
		this.optionsSeeded = false;
		this.valueOption = null;
	}
	static {
		this.styles = [...pkSelectStyles, pkTimePickerStyles];
	}
	connectedCallback() {
		this.ensureTimeOptions();
		this.ensureClockIcon();
		super.connectedCallback();
	}
	willUpdate(changed) {
		if (changed.has("value")) this.ensureValueOption();
		super.willUpdate(changed);
	}
	ensureTimeOptions() {
		if (this.optionsSeeded || this.querySelector("pk-option")) {
			this.optionsSeeded = true;
			return;
		}
		for (const option of generateTimeOptions()) this.append(this.createOptionElement(option));
		this.optionsSeeded = true;
	}
	createOptionElement(option) {
		const element = document.createElement("pk-option");
		element.value = option.value;
		element.textContent = option.label;
		return element;
	}
	/** The list only has every half hour, so a time between those needs its own option. */
	ensureValueOption() {
		const option = createTimeOption(this.value);
		const elements = this.getOptionElements();
		if (!option || elements.some((element) => element.value === option.value)) return;
		this.valueOption?.remove();
		const element = this.createOptionElement(option);
		this.valueOption = element;
		const next = elements.find((item) => item.isConnected && createTimeOption(item.value) && item.value > option.value);
		if (next) next.before(element);
		else this.append(element);
	}
	ensureClockIcon() {
		if (this.querySelector("[slot=\"start\"]")) return;
		const icon = createIconElement(icons_exports.clock);
		icon.setAttribute("slot", "start");
		this.prepend(icon);
	}
};
PkTimePicker = __decorate([customElement("pk-time-picker")], PkTimePicker);
//#endregion
export { PkTimePicker as t };

//# sourceMappingURL=pk-time-picker-BlCgSht8.js.map