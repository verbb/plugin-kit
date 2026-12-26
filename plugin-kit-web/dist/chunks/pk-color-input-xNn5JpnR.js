import { i as customElement, t as __decorate } from "./decorate-7k4YEGMk.js";
import { n as query, r as state, t as property } from "./decorators-BkErmuYK.js";
import { t as PkFormAssociatedElement } from "./pk-form-associated-element-CpWexmkG.js";
import { t as MirrorValidator } from "./mirror-validator-BkZlEv1Z.js";
import { t as RequiredValidator } from "./required-validator-I58oJGZ3.js";
import { css, html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
//#region src/components/color-input/pk-color-input.styles.ts
/** Color input uses the shared single-line control scale. */
var pkColorInputStyles = css`
    @layer pk-component {
        :host {
            --pk-color-input-font-size: var(--pk-control-font-default);
            display: inline-block;
            position: relative;
            /* Former lg min-width — default now matches input default chrome. */
            min-width: 6.75rem;
            font-family: var(--pk-font-family);
            vertical-align: middle;
        }

        :host([size='xxs']) {
            --pk-color-input-font-size: var(--pk-control-font-xxs);
            min-width: 5.5rem;
        }

        :host([size='xs']) {
            --pk-color-input-font-size: var(--pk-control-font-xs);
            min-width: 5.5rem;
        }

        :host([size='sm']) {
            --pk-color-input-font-size: var(--pk-control-font-sm);
            min-width: 6.125rem;
        }

        :host([size='lg']),
        :host([size='xl']) {
            --pk-color-input-font-size: var(--pk-control-font-xl);
            min-width: 7.375rem;
        }

        :host([size='lg']) {
            --pk-color-input-font-size: var(--pk-control-font-lg);
        }

        :host([fit-cell]) {
            display: block;
            width: 100%;
            min-width: 0;
            max-width: 100%;
            height: 100%;
        }

        :host([fit-cell]) .root {
            display: block;
            width: 100%;
            height: 100%;
        }

        .root {
            position: relative;
            display: inline-block;
            width: 100%;
        }

        .swatch {
            position: absolute;
            top: 50%;
            left: 0.5rem;
            z-index: 2;
            width: 1.25rem;
            height: 1.25rem;
            transform: translateY(-50%);
            border-radius: var(--pk-radius-sm);
        }

        :host([size='xxs']) .swatch {
            left: 0.375rem;
            width: 1rem;
            height: 1rem;
        }

        :host([size='xs']) .swatch {
            left: 0.375rem;
            width: 1rem;
            height: 1rem;
        }

        :host([size='sm']) .swatch {
            left: 0.375rem;
            width: 1.25rem;
            height: 1.25rem;
        }

        :host([size='lg']) .swatch,
        :host([size='xl']) .swatch {
            left: 0.5rem;
            width: 1.5rem;
            height: 1.5rem;
        }

        :host([fit-cell]) .swatch {
            left: 0.5rem;
            width: 1rem;
            height: 1rem;
        }

        .swatch-preview {
            position: absolute;
            inset: 0;
            border-radius: inherit;
            box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.15);
        }

        .swatch-preview.is-transparent {
            background-color: #fff;
            background-image:
                linear-gradient(45deg, #d1d5db 25%, transparent 25%),
                linear-gradient(-45deg, #d1d5db 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, #d1d5db 75%),
                linear-gradient(-45deg, transparent 75%, #d1d5db 75%);
            background-size: 8px 8px;
            background-position: 0 0, 0 4px, 4px -4px, -4px 0;
        }

        .swatch-picker {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
            border: 0;
            opacity: 0;
            cursor: pointer;
            appearance: none;
        }

        /* The color picker itself is invisible, so the swatch shows its focus. */
        .swatch:has(.swatch-picker:focus-visible) {
            /* The transparent outline remains visible in forced-colors mode. */
            outline: 2px solid transparent;
            outline-offset: 1px;
            box-shadow: var(--pk-shadow-focus-inset);
        }

        .swatch-picker:disabled {
            cursor: not-allowed;
        }

        .hash {
            position: absolute;
            top: 50%;
            left: 2.125rem;
            z-index: 1;
            transform: translateY(-50%);
            color: var(--pk-color-gray-300);
            font-family: var(--pk-font-family-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
            font-size: var(--pk-color-input-font-size);
            line-height: var(--pk-line-height-mono, 1.5);
            pointer-events: none;
            user-select: none;
        }

        :host([size='xxs']) .hash {
            left: 1.625rem;
        }

        :host([size='xs']) .hash {
            left: 1.625rem;
        }

        :host([size='sm']) .hash {
            left: 2rem;
        }

        :host([size='lg']) .hash,
        :host([size='xl']) .hash {
            left: 2.5rem;
        }

        :host([fit-cell]) .hash {
            left: 1.75rem;
        }

        .hex-input {
            display: block;
            width: 100%;
            /* Former lg — matches pk-input default chrome (~34px). */
            height: var(--pk-control-height-default);
            margin: 0;
            padding-inline: 3rem 0.75rem;
            border: var(--pk-input-border);
            border-radius: var(--pk-input-border-radius);
            background: var(--pk-input-bg);
            color: var(--pk-color-gray-700);
            font-family: var(--pk-font-family-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
            font-size: var(--pk-color-input-font-size);
            line-height: var(--pk-line-height-mono, 1.5);
            outline: none;
            box-sizing: border-box;
            transition: border-color 0.12s ease, box-shadow 0.12s ease;
        }

        :host([size='xxs']) .hex-input {
            height: var(--pk-control-height-xxs);
            padding-inline: 2.25rem 0.625rem;
        }

        :host([size='xs']) .hex-input {
            height: var(--pk-control-height-xs);
            padding-inline: 2.25rem 0.625rem;
        }

        :host([size='sm']) .hex-input {
            height: var(--pk-control-height-sm);
            padding-inline: 2.75rem 0.75rem;
        }

        :host([size='lg']) .hex-input {
            height: var(--pk-control-height-lg);
            padding-inline: 3.25rem 0.875rem;
        }

        :host([size='xl']) .hex-input {
            height: var(--pk-control-height-xl);
            padding-inline: 3.25rem 0.875rem;
        }

        :host([fit-cell]) .hex-input {
            width: 100%;
            max-width: 100%;
            height: 100%;
            padding-inline: 2.25rem 0.5rem;
            border: 0;
            border-radius: 0;
            background: transparent;
        }

        .hex-input:focus,
        .hex-input:focus-visible {
            border-color: var(--pk-color-sky-600);
            box-shadow: var(--pk-input-focus-shadow);
        }

        :host([invalid]) .hex-input:focus,
        :host([invalid]) .hex-input:focus-visible {
            border-color: var(--pk-color-rose-600);
            box-shadow: var(--pk-input-invalid-focus-shadow);
        }

        :host([fit-cell]:not([invalid])) .hex-input:focus,
        :host([fit-cell]:not([invalid])) .hex-input:focus-visible {
            box-shadow: inset 0 0 0 1px var(--pk-color-gray-200);
        }

        :host([fit-cell][invalid]) .hex-input,
        :host([fit-cell][invalid]) .hex-input:focus,
        :host([fit-cell][invalid]) .hex-input:focus-visible {
            box-shadow: inset 0 0 0 1px var(--pk-color-rose-600);
        }

        .hex-input:disabled {
            cursor: not-allowed;
            opacity: 0.5;
        }

        :host([invalid]) .hex-input {
            border-color: var(--pk-color-rose-600);
        }

        :host([disabled]) .swatch {
            opacity: 0.5;
        }
    }
`;
//#endregion
//#region src/components/color-input/pk-color-input.ts
var DEFAULT_COLOR = "#000000";
function sanitizeHex(value) {
	return String(value || "").replace(/^#/, "").replace(/[^0-9a-fA-F]/g, "").slice(0, 6).toLowerCase();
}
function isCompleteHex(value) {
	return value.length === 3 || value.length === 6;
}
function expandShortHex(value) {
	if (value.length !== 3) return value;
	return value.split("").map((char) => `${char}${char}`).join("");
}
function toPickerValue(hex) {
	if (hex.length === 6) return `#${hex}`;
	if (hex.length === 3) return `#${expandShortHex(hex)}`;
	return DEFAULT_COLOR;
}
var PkColorInput = class PkColorInput extends PkFormAssociatedElement {
	constructor(..._args) {
		super(..._args);
		this.assumeInteractionOn = ["blur", "input"];
		this.size = "default";
		this.fitCell = false;
		this.readonly = false;
		this.invalid = false;
		this.value = "";
		this.defaultValue = "";
		this.ariaLabel = null;
		this.hexValue = "";
	}
	static {
		this.styles = pkColorInputStyles;
	}
	static get validators() {
		return [
			...super.validators,
			MirrorValidator(),
			RequiredValidator()
		];
	}
	/** The color picker comes first, so the browser would focus that, and typing would be lost. */
	focus(options) {
		this.input?.focus(options);
	}
	connectedCallback() {
		super.connectedCallback();
		this.syncHexFromValue();
	}
	willUpdate(changed) {
		if (changed.has("value")) this.syncHexFromValue();
		super.willUpdate(changed);
	}
	syncHexFromValue() {
		this.hexValue = sanitizeHex(this.value);
	}
	get validationTarget() {
		return this.input;
	}
	syncFormValue() {
		const submitted = this.hexValue ? `#${this.hexValue}` : "";
		this.setFormValue(submitted, submitted);
	}
	resetToDefaultValue() {
		this.value = this.defaultValue;
		this.hexValue = sanitizeHex(this.defaultValue);
	}
	restoreFormState(state) {
		if (typeof state === "string") {
			this.value = state;
			this.hexValue = sanitizeHex(state);
		}
	}
	emitChange() {
		const next = this.hexValue ? `#${this.hexValue}` : "";
		this.value = next;
		this.dispatchEvent(new CustomEvent("pk-change", {
			detail: { value: next },
			bubbles: true,
			composed: true
		}));
		this.dispatchEvent(new Event("input", {
			bubbles: true,
			composed: true
		}));
		this.dispatchEvent(new Event("change", {
			bubbles: true,
			composed: true
		}));
	}
	/** Stops typing at six digits. A `maxlength` would also cut a pasted `#rrggbb` before its `#` is removed. */
	handleHexBeforeInput(event) {
		const input = event.target;
		if (event.inputType === "insertText" && input.value.length >= 6 && input.selectionStart === input.selectionEnd) event.preventDefault();
	}
	handleHexInput(event) {
		if (this.disabled || this.readonly) return;
		const input = event.target;
		const nextHex = sanitizeHex(input.value);
		if (input.value !== nextHex) {
			const caret = sanitizeHex(input.value.slice(0, input.selectionStart ?? void 0)).length;
			input.value = nextHex;
			input.setSelectionRange(caret, caret);
		}
		this.hexValue = nextHex;
		this.emitChange();
	}
	handlePickerChange(event) {
		if (this.disabled || this.readonly) return;
		const nextHex = sanitizeHex(event.target.value);
		this.hexValue = nextHex;
		this.emitChange();
	}
	render() {
		const previewColor = toPickerValue(this.hexValue);
		const isTransparent = !isCompleteHex(this.hexValue);
		return html`
            <div class="root">
                <div part="swatch" class="swatch">
                    <div
                        class=${classMap({
			"swatch-preview": true,
			"is-transparent": isTransparent
		})}
                        style=${isTransparent ? nothing : `background-color: ${previewColor}`}
                    ></div>
                    <input
                        part="picker"
                        class="swatch-picker"
                        type="color"
                        .value=${previewColor}
                        ?disabled=${this.disabled || this.readonly}
                        aria-label="Color picker"
                        @input=${this.handlePickerChange}
                    />
                </div>
                <span class="hash" aria-hidden="true">#</span>
                <input
                    part="input"
                    class="hex-input"
                    type="text"
                    inputmode="text"
                    autocomplete="off"
                    .value=${this.hexValue}
                    ?disabled=${this.disabled}
                    ?readonly=${this.readonly}
                    ?required=${this.required}
                    aria-label=${this.ariaLabel ?? nothing}
                    aria-invalid=${this.invalid ? "true" : nothing}
                    @beforeinput=${this.handleHexBeforeInput}
                    @input=${this.handleHexInput}
                />
            </div>
        `;
	}
};
__decorate([property({ reflect: true })], PkColorInput.prototype, "size", void 0);
__decorate([property({
	type: Boolean,
	reflect: true,
	attribute: "fit-cell"
})], PkColorInput.prototype, "fitCell", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkColorInput.prototype, "readonly", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkColorInput.prototype, "invalid", void 0);
__decorate([property()], PkColorInput.prototype, "value", void 0);
__decorate([property({ attribute: "default-value" })], PkColorInput.prototype, "defaultValue", void 0);
__decorate([property({ attribute: "aria-label" })], PkColorInput.prototype, "ariaLabel", void 0);
__decorate([query(".hex-input")], PkColorInput.prototype, "input", void 0);
__decorate([state()], PkColorInput.prototype, "hexValue", void 0);
PkColorInput = __decorate([customElement("pk-color-input")], PkColorInput);
//#endregion
export { PkColorInput as t };

//# sourceMappingURL=pk-color-input-xNn5JpnR.js.map