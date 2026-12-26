import { i as customElement, t as __decorate } from "./decorate-7k4YEGMk.js";
import { n as query, r as state, t as property } from "./decorators-BkErmuYK.js";
import { n as buttonGroupCornerRadiusStyles, r as buttonGroupCornerRoleStyles, t as buttonGroupBorderJoinStyles } from "./button-group-item.styles-D7tuu-sr.js";
import { t as formControlStyles } from "./form-control.styles-CQ93gnVf.js";
import { n as syncStandaloneControlAria } from "./control-aria-CtNg2izr.js";
import { t as PkFormAssociatedElement } from "./pk-form-associated-element-CpWexmkG.js";
import { t as MirrorValidator } from "./mirror-validator-BkZlEv1Z.js";
import { t as RequiredValidator } from "./required-validator-I58oJGZ3.js";
import { i as uniqueId } from "./focus-DcVUPVqn.js";
import { t as PkClearEvent } from "./pk-clear-DHxP_2cm.js";
import { t as HasSlotController } from "./has-slot-DJv86HKx.js";
import { n as readLegacyInstructions, t as hasInstructionContent } from "./field-labels-pY-gQDwQ.js";
import { css, html, nothing } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";
import { live } from "lit/directives/live.js";
//#region src/internal/implicit-form-submit.ts
/**
* Restore HTML “implicit submission” for FACE controls with a shadow native input.
*
* Native light-DOM text inputs inside a <form> submit on Enter via the default
* submitter. Shadow inputs do not — the host must request submit on the schema
* form (never Craft’s outer #main-form when nested under the CP form).
*
* Prefer `pk-implicit-submit` (handled by SchemaFormEngine → handleSubmit) over
* `HTMLFormElement.requestSubmit()`, which will navigate if the wrong form is
* targeted or if preventDefault never runs.
*
* Skip types that never implicit-submit, and modified Enter.
*/
var NON_IMPLICIT_SUBMIT_INPUT_TYPES = /* @__PURE__ */ new Set([
	"button",
	"submit",
	"reset",
	"checkbox",
	"radio",
	"file",
	"image",
	"hidden"
]);
var shouldRequestFormSubmitOnEnter = (event, inputType) => {
	if (event.key !== "Enter" || event.defaultPrevented || event.isComposing) return false;
	if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false;
	const type = (inputType || "text").toLowerCase();
	return !NON_IMPLICIT_SUBMIT_INPUT_TYPES.has(type);
};
/**
* Resolve the form that should receive implicit submit.
* Inside pk-dialog, prefer the SchemaFormEngine form in the dialog — not Craft’s
* outer #main-form (nested forms make FACE form owner ambiguous / wrong).
*/
var resolveSubmitForm = (host) => {
	const dialog = host.closest?.("pk-dialog");
	if (dialog) {
		const dialogForm = dialog.querySelector("form");
		if (dialogForm) return dialogForm;
	}
	const associated = host.form;
	if (associated && associated.id === "main-form") return host.closest?.("form") !== associated ? host.closest("form") : null;
	return associated;
};
/**
* Call from a shadow `<input>` keydown handler on a form-associated host.
* Returns true when submit was requested.
*/
var requestAssociatedFormSubmitOnEnter = (host, event, inputType) => {
	if (host.disabled || host.readonly) return false;
	if (!shouldRequestFormSubmitOnEnter(event, inputType)) return false;
	const form = resolveSubmitForm(host);
	if (!form) return false;
	if (!!form.dispatchEvent(new CustomEvent("pk-implicit-submit", {
		bubbles: false,
		cancelable: true
	}))) return false;
	event.preventDefault();
	event.stopPropagation();
	return true;
};
//#endregion
//#region src/components/input/pk-input.styles.ts
var pkInputStyles = css`
    @layer pk-component {
        :host {
            display: block;
            width: 100%;
            font-family: var(--pk-font-family);
            font-size: var(--pk-control-font-default);
            line-height: var(--pk-line-height);
            /*
             * Control chrome tokens — inherit into light-DOM in-control actions
             * (e.g. pk-copy-button[slot=end]) the same way combobox/image-browser
             * size their trailing clear/expand hit targets.
             */
            --pk-input-padding-block: calc((var(--pk-control-height-default) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 8px;
            --pk-input-control-gap: 6px;
            --pk-input-decoration-size: 0.75rem;
        }

        :host([data-pk-group-orientation]) {
            display: flex;
            flex-direction: column;
            width: auto;
            flex: 0 1 auto;
            align-self: stretch;
        }

        :host([data-pk-group-orientation]) .form-control {
            gap: 0;
            height: 100%;
        }

        :host([data-pk-group-orientation]) .form-control__input {
            min-height: var(--pk-btn-height-default);
            height: 100%;
        }

        :host([data-pk-group-orientation]) .form-control__start,
        :host([data-pk-group-orientation]) .form-control__end {
            display: none;
        }

        :host([data-pk-group-orientation]) .form-control__input {
            width: 100%;
        }

        :host([data-pk-group-orientation]) .input {
            width: 100%;
        }

        :host([data-pk-group-orientation]) .input {
            min-height: var(--pk-btn-height-default);
            height: 100%;
        }

        :host([data-pk-group-orientation='vertical']) {
            width: 100%;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])) {
            margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])) {
            margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider][data-pk-group-join]) {
            margin-inline-start: var(--pk-bg-horizontal-indent-outlined, 0);
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider][data-pk-group-join]) {
            margin-block-start: var(--pk-bg-vertical-indent-outlined, 0);
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider]) .form-control__input {
            border-left-width: 1px;
            border-left-style: solid;
            border-left-color: var(--pk-btn-group-divider-color-outline, var(--pk-input-border-color));
            box-shadow: none;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider]) .form-control__input {
            border-top-width: 1px;
            border-top-style: solid;
            border-top-color: var(--pk-btn-group-divider-color-outline, var(--pk-input-border-color));
            box-shadow: none;
        }

        :host([data-pk-group-divider]) .form-control__input:focus-within,
        :host([data-pk-group-divider][data-state='focus-visible']) .form-control__input {
            box-shadow: var(--pk-input-focus-shadow);
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider]) .form-control__input:focus-within,
        :host([data-pk-group-orientation='vertical'][data-pk-group-divider][data-state='focus-visible']) .form-control__input {
            box-shadow: var(--pk-input-focus-shadow);
        }

        /* Chrome lives on the flex shell (part=base) so slot=start/end adornments sit
         * inside the border — same visual contract as pk-input-group / v1 InputGroup.
         * Height is content-sized (v1): padding-block + --pk-input-control-line-height + border.
         * Trailing actions (clear, pk-copy-button[slot=end]) stay in flex flow so long
         * values never paint under the button — mirror combobox / image-browser.
         */
        .form-control__input {
            align-items: center;
            gap: var(--pk-input-control-gap);
            padding-inline: var(--pk-input-padding-inline);
            border: var(--pk-input-border);
            border-radius: var(--pk-input-border-radius, var(--pk-radius-sm));
            background: var(--pk-input-bg);
            background-clip: padding-box;
            box-sizing: border-box;
            transition: border-color 0.12s ease, box-shadow 0.12s ease;
        }

        .form-control__start,
        .form-control__end {
            margin: 0;
            color: var(--pk-color-gray-400);
            line-height: 0;
            align-self: stretch;
            align-items: center;
        }

        /* Decorative glyphs only — interactive in-control actions opt out below. */
        .form-control__start ::slotted(*),
        .form-control__end ::slotted(*) {
            display: block;
            max-width: 1.25rem;
            max-height: 1.25rem;
        }

        /* Copy (and similar) inside the field: flex-reserved space, not absolute overlay. */
        .form-control__end.has-action {
            align-items: stretch;
        }

        .form-control__end ::slotted(pk-copy-button) {
            display: inline-flex;
            align-self: stretch;
            align-items: stretch;
            max-width: none;
            max-height: none;
            /*
             * Pull into trailing padding like combobox expand/clear, but leave a
             * small inset so the glyph is not tight against the field border.
             */
            margin-inline-end: calc(-1 * var(--pk-input-padding-inline) + 4px);
            margin-block: calc(-1 * var(--pk-input-padding-block));
        }

        .input {
            display: block;
            width: 100%;
            margin: 0;
            /* v1 Input default: py-1.5 + text-sm (14px / 1.25rem lh) → 34px with border. */
            padding-block: var(--pk-input-padding-block);
            padding-inline: 0;
            border: 0;
            border-radius: 0;
            background: transparent;
            /* Craft CP body / field value text. */
            color: var(--pk-color-gray-700);
            font: inherit;
            line-height: var(--pk-input-control-line-height, 1.25rem);
            appearance: none;
            box-sizing: border-box;
            outline: none;
        }

        .form-control__input .input {
            flex: 1 1 auto;
            min-width: 0;
        }

        /* The focus outline is drawn inside the input, so make room for it beside the text without moving the text. */
        @media (forced-colors: active) {
            .input:focus-visible {
                margin-inline: -4px;
                padding-inline: 4px;
            }
        }

        /* Keep the browser from adding a second clear control. */
        .input[data-custom-clear]::-webkit-search-cancel-button {
            -webkit-appearance: none;
            display: none;
        }

        .input::placeholder {
            color: var(--pk-input-placeholder-color, var(--pk-color-gray-400));
        }

        /*
         * Craft text:focus-visible only sets box-shadow (--focus-ring); resting border stays.
         * Do not also set border-color — --pk-input-focus-shadow already includes 0 0 0 1px,
         * so border-color + that ring reads as a double focus treatment.
         */
        :host(:not([invalid]):not(:state(user-invalid))) .form-control__input:focus-within,
        :host([data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .form-control__input {
            box-shadow: var(--pk-input-focus-shadow);
        }

        .form-control__input:has(.input:disabled) {
            cursor: not-allowed;
            opacity: 0.5;
        }

        .input:disabled {
            cursor: not-allowed;
        }

        :host([invalid]) .form-control__input,
        :host(:state(user-invalid)) .form-control__input {
            border-color: var(--pk-color-rose-600);
        }

        /* Invalid + focus: rose ring (same token as select/combobox), not sky over rose border. */
        :host([invalid]) .form-control__input:focus-within,
        :host([invalid][data-state='focus-visible']) .form-control__input,
        :host(:state(user-invalid)) .form-control__input:focus-within {
            box-shadow: var(--pk-input-invalid-focus-shadow);
        }

        :host([size='xxs']) {
            --pk-input-padding-block: calc((var(--pk-control-height-xxs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 6px;
            --pk-input-control-gap: 4px;
            --pk-input-decoration-size: 0.625rem;
        }

        :host([size='xs']) {
            --pk-input-padding-block: calc((var(--pk-control-height-xs) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 6px;
            --pk-input-control-gap: 4px;
            --pk-input-decoration-size: 0.625rem;
        }

        :host([size='xxs']) .input {
            font-size: var(--pk-control-font-xxs);
        }

        :host([size='xs']) .input {
            font-size: var(--pk-control-font-xs);
        }

        :host([size='sm']) {
            --pk-input-padding-block: calc((var(--pk-control-height-sm) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 8px;
            --pk-input-control-gap: 4px;
            --pk-input-decoration-size: 0.6875rem;
        }

        :host([size='sm']) .input {
            font-size: var(--pk-control-font-sm);
        }

        :host([size='lg']) {
            --pk-input-padding-block: calc((var(--pk-control-height-lg) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 12px;
            --pk-input-control-gap: 8px;
            --pk-input-decoration-size: 0.875rem;
        }

        :host([size='lg']) .input {
            font-size: var(--pk-control-font-lg);
        }

        :host([size='xl']) {
            --pk-input-padding-block: calc((var(--pk-control-height-xl) - var(--pk-input-control-line-height, 1.25rem) - 2px) / 2);
            --pk-input-padding-inline: 16px;
            --pk-input-control-gap: 8px;
            --pk-input-decoration-size: 1rem;
        }

        :host([size='xl']) .input {
            font-size: var(--pk-control-font-xl);
        }

        /* Optical font sizing must not change the control height. */
        :host([mono]) .input {
            font-family: var(--pk-input-mono-font-family);
            font-size: calc(var(--pk-control-font-default) * 0.9);
            line-height: var(--pk-input-control-line-height, 1.25rem);
        }

        :host([mono][size='xxs']) .input {
            font-size: calc(var(--pk-control-font-xxs) * 0.9);
        }

        :host([mono][size='xs']) .input {
            font-size: calc(var(--pk-control-font-xs) * 0.9);
        }

        :host([mono][size='sm']) .input {
            font-size: calc(var(--pk-control-font-sm) * 0.9);
        }

        :host([mono][size='lg']) .input {
            font-size: calc(var(--pk-control-font-lg) * 0.9);
        }

        :host([mono][size='xl']) .input {
            font-size: calc(var(--pk-control-font-xl) * 0.9);
        }

        /* Editable-table cells (v1): flush into the row — no chrome border/radius.
         * Prefer reflected fit-cell (Lit property); data-editable-table-input is a legacy alias.
         * Fill host → form-control → input so the control spans the full td.
         */
        :host([fit-cell]),
        :host([data-editable-table-input]) {
            display: block;
            height: 100%;
            min-height: 100%;
            box-sizing: border-box;
        }

        :host([fit-cell]) .form-control,
        :host([data-editable-table-input]) .form-control {
            height: 100%;
            min-height: 100%;
            gap: 0;
        }

        :host([fit-cell]) .form-control__input,
        :host([data-editable-table-input]) .form-control__input {
            height: 100%;
            min-height: 100%;
            flex: 1 1 auto;
            padding-inline: 0;
            border: none;
            border-radius: 0;
            background: transparent;
            box-shadow: none;
        }

        :host([fit-cell]) .input,
        :host([data-editable-table-input]) .input {
            height: 100%;
            min-height: 100%;
        }

        :host([fit-cell]:not([invalid]):not(:state(user-invalid))) .form-control__input:focus-within,
        :host([fit-cell][data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .form-control__input,
        :host([data-editable-table-input]:not([invalid]):not(:state(user-invalid))) .form-control__input:focus-within,
        :host([data-editable-table-input][data-state='focus-visible']:not([invalid]):not(:state(user-invalid))) .form-control__input {
            border: none;
            box-shadow: inset 0 0 0 1px var(--pk-color-gray-200);
        }

        :host([fit-cell][invalid]) .form-control__input,
        :host([fit-cell]:state(user-invalid)) .form-control__input,
        :host([data-editable-table-input][invalid]) .form-control__input,
        :host([data-editable-table-input]:state(user-invalid)) .form-control__input {
            border: none;
            box-shadow: inset 0 0 0 1px var(--pk-color-rose-600);
        }

        :host([fit-cell][invalid]) .form-control__input:focus-within,
        :host([fit-cell][invalid][data-state='focus-visible']) .form-control__input,
        :host([fit-cell]:state(user-invalid)) .form-control__input:focus-within,
        :host([data-editable-table-input][invalid]) .form-control__input:focus-within,
        :host([data-editable-table-input][invalid][data-state='focus-visible']) .form-control__input,
        :host([data-editable-table-input]:state(user-invalid)) .form-control__input:focus-within {
            border: none;
            box-shadow: inset 0 0 0 1px var(--pk-color-rose-600);
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-join]:not([data-pk-group-divider])) .form-control__input {
            border-left-width: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-join]:not([data-pk-group-divider])) .form-control__input {
            border-top-width: 0;
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-divider]) .form-control__input {
            border-left-width: 1px;
            border-left-style: solid;
            border-left-color: var(--pk-btn-group-divider-color-outline, var(--pk-input-border-color));
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-divider]) .form-control__input {
            border-top-width: 1px;
            border-top-style: solid;
            border-top-color: var(--pk-btn-group-divider-color-outline, var(--pk-input-border-color));
        }

        :host([data-pk-group-orientation='horizontal'][data-pk-group-internal-trail]) .form-control__input {
            border-right-width: 0;
        }

        :host([data-pk-group-orientation='vertical'][data-pk-group-internal-trail]) .form-control__input {
            border-bottom-width: 0;
        }

        /*
         * Clear is a flex trailing action (not absolute). Reserves width in the
         * control so values cannot scroll under the glyph — same contract as
         * combobox clear/expand and image-browser clear.
         */
        .clear-button {
            display: inline-flex;
            flex-shrink: 0;
            align-self: stretch;
            align-items: center;
            justify-content: center;
            box-sizing: border-box;
            width: calc(var(--pk-input-decoration-size) + var(--pk-input-padding-inline));
            margin-block: calc(-1 * var(--pk-input-padding-block));
            /* Match pk-copy-button[slot=end]: pull into padding but leave a 4px glyph inset. */
            margin-inline-end: calc(-1 * var(--pk-input-padding-inline) + 4px);
            font-size: var(--pk-input-decoration-size);
            line-height: 1;
        }
    }
`;
//#endregion
//#region src/components/input/pk-input.ts
var PkInput = class PkInput extends PkFormAssociatedElement {
	constructor(..._args) {
		super(..._args);
		this.assumeInteractionOn = ["blur", "input"];
		this.hasSlotController = new HasSlotController(this, "instructions", "hint", "label", "start", "end");
		this.inputId = uniqueId("pk-input");
		this.type = "text";
		this._value = null;
		this.defaultValue = null;
		this.size = "default";
		this.label = "";
		this.ariaLabel = null;
		this.instructions = "";
		this.withClear = false;
		this.clearLabel = "Clear";
		this.placeholder = "";
		this.readonly = false;
		this.invalid = false;
		this.fitCell = false;
		this.mono = false;
		this.autofocus = false;
		this.withLabel = false;
		this.withInstructions = false;
	}
	static {
		this.styles = [
			formControlStyles,
			buttonGroupCornerRoleStyles(),
			buttonGroupCornerRadiusStyles(".input", "var(--pk-input-border-radius, var(--pk-radius-sm))"),
			buttonGroupBorderJoinStyles(".input"),
			pkInputStyles
		];
	}
	static get validators() {
		return [
			...super.validators,
			MirrorValidator(),
			RequiredValidator()
		];
	}
	get value() {
		if (this.valueHasChanged) return this._value ?? "";
		return this._value ?? this.defaultValue ?? "";
	}
	set value(val) {
		const next = val ?? "";
		if (this._value === next) return;
		this.valueHasChanged = true;
		this._value = next;
	}
	connectedCallback() {
		this.instructions = readLegacyInstructions(this, this.instructions);
		if (this.hasAttribute("with-hint")) this.withInstructions = true;
		super.connectedCallback();
	}
	syncFormValue() {
		this.setValue(this.value || "");
	}
	resetToDefaultValue() {
		this.valueHasChanged = false;
		this._value = null;
	}
	restoreFormState(state) {
		if (typeof state === "string") this.value = state;
	}
	formResetCallback() {
		this.valueHasChanged = false;
		this._value = null;
		if (this.input) this.input.value = this.defaultValue ?? "";
		super.formResetCallback();
	}
	updated(changed) {
		if (changed.has("value") || changed.has("defaultValue")) this.setState("blank", !this.value);
		super.updated(changed);
	}
	syncStandaloneAria() {
		if (!this.input) return;
		const hasLabel = Boolean(this.label) || this.hasSlotController.test("label", this.withLabel);
		const hasInstructions = hasInstructionContent((name, flag) => this.hasSlotController.test(name, flag), this.instructions, this.withInstructions);
		syncStandaloneControlAria({
			control: this.input,
			labelId: `${this.inputId}-label`,
			instructionsId: `${this.inputId}-instructions`,
			hasLabel,
			hasInstructions,
			required: this.required,
			invalid: this.invalid || !this.internals.validity.valid
		});
	}
	hasLabelContent() {
		return Boolean(this.label) || this.hasSlotController.test("label", this.withLabel);
	}
	hasInstructionsContent() {
		return hasInstructionContent((name, flag) => this.hasSlotController.test(name, flag), this.instructions, this.withInstructions);
	}
	focus(options) {
		this.input?.focus(options);
	}
	blur() {
		this.input?.blur();
	}
	select() {
		this.input?.select();
	}
	handleInput() {
		this.value = this.input.value;
		this.dispatchEvent(new Event("input", {
			bubbles: true,
			composed: true
		}));
	}
	handleChange(event) {
		this.value = this.input.value;
		event.stopPropagation();
		this.dispatchEvent(new Event("change", {
			bubbles: true,
			composed: true
		}));
	}
	/**
	* Shadow native inputs do not participate in HTML implicit form submission.
	* Bridge Enter → associated form.requestSubmit() (SchemaFormEngine hidden submitter).
	*/
	handleKeyDown(event) {
		requestAssociatedFormSubmitOnEnter(this, event, this.type);
	}
	handleClearClick(event) {
		event.preventDefault();
		if (this.value === "") return;
		this.value = "";
		this.dispatchEvent(new PkClearEvent());
		this.dispatchEvent(new Event("input", {
			bubbles: true,
			composed: true
		}));
		this.dispatchEvent(new Event("change", {
			bubbles: true,
			composed: true
		}));
		this.input.focus();
	}
	endHasAction() {
		return [...this.children].some((child) => child.getAttribute("slot") === "end" && child.localName === "pk-copy-button");
	}
	handleEndSlotChange() {
		this.requestUpdate();
	}
	render() {
		const hasLabel = this.hasLabelContent();
		const hasInstructions = this.hasInstructionsContent();
		const showClear = this.withClear && !this.disabled && !this.readonly && this.value.length > 0;
		const hasStart = this.hasSlotController.test("start");
		const hasEnd = this.hasSlotController.test("end");
		return html`
            <div part="form-control" class="form-control">
                ${hasLabel || hasInstructions ? html`
                        <div part="header" class="form-control__header">
                            ${hasLabel ? html`
                                    <label
                                        part="label"
                                        class="form-control__label"
                                        id=${`${this.inputId}-label`}
                                        for=${`${this.inputId}-control`}
                                    >
                                        <slot name="label">${this.label}</slot>
                                    </label>
                                ` : nothing}

                            ${hasInstructions ? html`
                                    <p
                                        part="instructions"
                                        class="form-control__instructions"
                                        id=${`${this.inputId}-instructions`}
                                    >
                                        <slot name="instructions">${this.instructions}</slot>
                                        <slot name="hint"></slot>
                                    </p>
                                ` : nothing}
                        </div>
                    ` : nothing}

                <div part="base" class="form-control__input">
                    ${hasStart ? html`
                            <span part="start" class="form-control__start">
                                <slot name="start"></slot>
                            </span>
                        ` : html`<slot name="start" hidden></slot>`}

                    <input
                        part="input"
                        class="input"
                        ?data-custom-clear=${this.withClear}
                        id=${hasLabel ? `${this.inputId}-control` : nothing}
                        type=${this.type}
                        aria-label=${this.ariaLabel ?? nothing}
                        .value=${live(this.value)}
                        placeholder=${this.placeholder || nothing}
                        pattern=${ifDefined(this.pattern)}
                        minlength=${ifDefined(this.minlength)}
                        maxlength=${ifDefined(this.maxlength)}
                        min=${ifDefined(this.min)}
                        max=${ifDefined(this.max)}
                        step=${ifDefined(this.step)}
                        autocomplete=${ifDefined(this.autocomplete)}
                        ?disabled=${this.disabled}
                        ?readonly=${this.readonly}
                        ?required=${this.required}
                        ?autofocus=${this.autofocus}
                        @input=${this.handleInput}
                        @change=${this.handleChange}
                        @keydown=${this.handleKeyDown}
                        @focus=${() => this.dispatchEvent(new Event("focus", {
			bubbles: true,
			composed: true
		}))}
                        @blur=${() => this.dispatchEvent(new Event("blur", {
			bubbles: true,
			composed: true
		}))}
                    />

                    ${showClear ? html`
                            <button
                                part="clear-button"
                                class="icon-button clear-button"
                                type="button"
                                aria-label=${this.clearLabel}
                                @click=${this.handleClearClick}
                            >
                                <slot name="clear-icon">×</slot>
                            </button>
                        ` : nothing}

                    ${hasEnd ? html`
                            <span part="end" class=${this.endHasAction() ? "form-control__end has-action" : "form-control__end"}>
                                <slot name="end" @slotchange=${this.handleEndSlotChange}></slot>
                            </span>
                        ` : html`<slot name="end" hidden></slot>`}
                </div>
            </div>
        `;
	}
};
__decorate([query("input")], PkInput.prototype, "input", void 0);
__decorate([property({ reflect: true })], PkInput.prototype, "type", void 0);
__decorate([state()], PkInput.prototype, "value", null);
__decorate([property({
	attribute: "value",
	reflect: true
})], PkInput.prototype, "defaultValue", void 0);
__decorate([property({ reflect: true })], PkInput.prototype, "size", void 0);
__decorate([property()], PkInput.prototype, "label", void 0);
__decorate([property({ attribute: "aria-label" })], PkInput.prototype, "ariaLabel", void 0);
__decorate([property()], PkInput.prototype, "instructions", void 0);
__decorate([property({
	attribute: "with-clear",
	type: Boolean
})], PkInput.prototype, "withClear", void 0);
__decorate([property({ attribute: "clear-label" })], PkInput.prototype, "clearLabel", void 0);
__decorate([property()], PkInput.prototype, "placeholder", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkInput.prototype, "readonly", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkInput.prototype, "invalid", void 0);
__decorate([property({
	type: Boolean,
	reflect: true,
	attribute: "fit-cell"
})], PkInput.prototype, "fitCell", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkInput.prototype, "mono", void 0);
__decorate([property()], PkInput.prototype, "pattern", void 0);
__decorate([property({ type: Number })], PkInput.prototype, "minlength", void 0);
__decorate([property({ type: Number })], PkInput.prototype, "maxlength", void 0);
__decorate([property()], PkInput.prototype, "min", void 0);
__decorate([property()], PkInput.prototype, "max", void 0);
__decorate([property()], PkInput.prototype, "step", void 0);
__decorate([property()], PkInput.prototype, "autocomplete", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkInput.prototype, "autofocus", void 0);
__decorate([property({
	attribute: "with-label",
	type: Boolean
})], PkInput.prototype, "withLabel", void 0);
__decorate([property({
	attribute: "with-instructions",
	type: Boolean
})], PkInput.prototype, "withInstructions", void 0);
PkInput = __decorate([customElement("pk-input")], PkInput);
//#endregion
export { PkInput as t };

//# sourceMappingURL=pk-input-CebOojSQ.js.map