import { i as customElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { n as query, r as state, t as property } from "./decorators-BkErmuYK.js";
import { t as formControlStyles } from "./form-control.styles-CQ93gnVf.js";
import { t as PkFormAssociatedElement } from "./pk-form-associated-element-Doh2K3pG.js";
import { t as HasSlotController } from "./has-slot-DJv86HKx.js";
import { n as readLegacyInstructions, t as hasInstructionContent } from "./field-labels-pY-gQDwQ.js";
import "./pk-choice-card-ZPHta8rL.js";
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { classMap } from "lit/directives/class-map.js";
//#region src/components/choice-cards/pk-choice-cards.styles.ts
var pkChoiceCardsStyles = css`
    @layer pk-component {
        :host {
            display: block;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
        }

        .form-control {
            position: relative;
        }

        .cards {
            --_min-width: var(--pk-choice-cards-min-width, 180px);
            display: grid;
            grid-template-columns: repeat(var(--_columns, 1), minmax(0, 1fr));
            gap: var(--pk-choice-cards-gap, 0.5rem);
        }

        :host([size='sm']) .cards {
            --_min-width: var(--pk-choice-cards-min-width, 110px);
            gap: var(--pk-choice-cards-gap, 0.375rem);
        }

        .cards--auto {
            grid-template-columns: repeat(auto-fill, minmax(min(var(--_min-width), 100%), 1fr));
        }

        .cards--stacked {
            grid-template-columns: minmax(0, 1fr);
        }

        .cards--joined,
        :host([size='sm']) .cards--joined {
            gap: 0;
        }

        /* Resolves the minimum card width to pixels, so the group can tell when fixed columns no longer fit. */
        .min-width-probe {
            position: absolute;
            visibility: hidden;
            width: var(--pk-choice-cards-min-width, 180px);
            height: 0;
            pointer-events: none;
        }

        :host([size='sm']) .min-width-probe {
            width: var(--pk-choice-cards-min-width, 110px);
        }
    }
`;
//#endregion
//#region src/components/choice-cards/pk-choice-cards.ts
var MAX_COLUMNS = 6;
var columnsConverter = {
	fromAttribute(value) {
		if (value === "auto") return "auto";
		const count = Number.parseInt(value ?? "", 10);
		return Number.isFinite(count) ? Math.min(Math.max(count, 1), MAX_COLUMNS) : 1;
	},
	toAttribute(value) {
		return String(value);
	}
};
/**
* Normalises a value to a list of selected values. A JSON array in the `value` attribute lets Twig set several
* values for a `multiple` group.
*/
function toValueList(value) {
	if (value == null || value === "") return [];
	if (Array.isArray(value)) return [...new Set(value.filter((item) => item != null && item !== "").map(String))];
	const text = String(value);
	if (text.trimStart().startsWith("[")) try {
		const parsed = JSON.parse(text);
		if (Array.isArray(parsed)) return toValueList(parsed);
	} catch {}
	return [text];
}
var valueConverter = {
	fromAttribute: (value) => toValueList(value),
	toAttribute: (value) => value.length > 1 ? JSON.stringify(value) : value[0] ?? ""
};
var SINGLE_KEYS = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"Home",
	"End",
	" "
];
var PkChoiceCards = class PkChoiceCards extends PkFormAssociatedElement {
	constructor(..._args) {
		super(..._args);
		this.assumeInteractionOn = ["change"];
		this.hasSlotController = new HasSlotController(this, "instructions", "hint", "label");
		this._value = null;
		this.defaultValue = [];
		this.multiple = false;
		this.columns = 1;
		this.size = "default";
		this.indicator = "start";
		this.joined = false;
		this.invalid = false;
		this.label = "";
		this.instructions = "";
		this.ariaLabel = null;
		this.items = [];
		this.stacked = false;
		this.measureFrame = 0;
		this.syncItems = () => {
			this.items = this.getAllCards();
			this.applySelection();
		};
		this.measureColumns = () => {
			if (typeof this.columns !== "number" || this.columns < 2 || !this.cardsElement || !this.minWidthProbe) {
				this.stacked = false;
				return;
			}
			const available = this.cardsElement.clientWidth;
			const minWidth = this.minWidthProbe.getBoundingClientRect().width;
			const gap = Number.parseFloat(getComputedStyle(this.cardsElement).columnGap) || 0;
			if (available === 0) return;
			this.stacked = available < this.columns * minWidth + (this.columns - 1) * gap;
		};
		this.handleCardSync = (event) => {
			event.stopPropagation();
			this.applySelection();
		};
		this.handleCardToggle = (event) => {
			const card = this.findCard(event);
			event.stopPropagation();
			if (!card || card.isDisabled || this.disabled) return;
			if (this.multiple) {
				const values = this.selectedValues.filter((value) => value !== card.value);
				this.select(event.detail.checked ? [...values, card.value] : values);
				return;
			}
			this.select([card.value]);
		};
		this.handleKeyDown = (event) => {
			if (this.multiple || this.disabled || !SINGLE_KEYS.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
			const enabled = this.getEnabledItems();
			const current = this.findCard(event);
			if (!current || enabled.length === 0) return;
			event.preventDefault();
			let index = Math.max(enabled.indexOf(current), 0);
			if (event.key === "Home") index = 0;
			else if (event.key === "End") index = enabled.length - 1;
			else if (event.key !== " ") {
				const rtl = getComputedStyle(this).direction === "rtl";
				const back = event.key === "ArrowUp" || event.key === (rtl ? "ArrowRight" : "ArrowLeft");
				index = (index + (back ? -1 : 1) + enabled.length) % enabled.length;
			}
			const target = enabled[index];
			this.select([target.value]);
			target.focusControl();
		};
	}
	static {
		this.shadowRootOptions = {
			mode: "open",
			delegatesFocus: true
		};
	}
	static {
		this.styles = [formControlStyles, pkChoiceCardsStyles];
	}
	static get validators() {
		return [...super.validators, {
			observedAttributes: ["required"],
			checkValidity: (element) => {
				const group = element;
				const result = {
					message: group.multiple ? "Please select at least one option." : "Please select one of these options.",
					isValid: true,
					invalidKeys: []
				};
				if (!group.required || group.selectedValues.length > 0) return result;
				result.isValid = false;
				result.invalidKeys.push("valueMissing");
				return result;
			}
		}];
	}
	/**
	* The selected value. It's a string in a single group, or an array of strings with `multiple`, where each
	* selected value is submitted as its own form entry.
	*/
	get value() {
		const values = this.selectedValues;
		return this.multiple ? values : values[0] ?? "";
	}
	set value(value) {
		this._value = value == null ? null : toValueList(value);
		this.valueHasChanged = true;
	}
	/** The selected values as a list, whichever mode the group is in. */
	get selectedValues() {
		const values = this.valueHasChanged ? this._value ?? [] : this._value ?? this.defaultValue;
		return this.multiple ? [...values] : values.slice(0, 1);
	}
	syncFormValue() {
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
		for (const value of values) formData.append(this.name, value);
		this.setFormValue(formData);
	}
	resetToDefaultValue() {
		this._value = null;
		this.applySelection();
	}
	restoreFormState(state) {
		if (state instanceof FormData) this.value = this.name ? state.getAll(this.name).map(String) : [];
		else if (typeof state === "string") this.value = state;
		this.applySelection();
	}
	get validationTarget() {
		return this.getAllCards().find((item) => !item.isDisabled) ?? this.getAllCards()[0];
	}
	connectedCallback() {
		this.instructions = readLegacyInstructions(this, this.instructions);
		super.connectedCallback();
		this.addEventListener("keydown", this.handleKeyDown);
		this.addEventListener("pk-choice-card-toggle", this.handleCardToggle);
		this.addEventListener("pk-choice-card-sync", this.handleCardSync);
		if (typeof ResizeObserver !== "undefined") {
			this.resizeObserver = new ResizeObserver(() => {
				cancelAnimationFrame(this.measureFrame);
				this.measureFrame = requestAnimationFrame(() => this.measureColumns());
			});
			this.resizeObserver.observe(this);
		}
	}
	disconnectedCallback() {
		this.removeEventListener("keydown", this.handleKeyDown);
		this.removeEventListener("pk-choice-card-toggle", this.handleCardToggle);
		this.removeEventListener("pk-choice-card-sync", this.handleCardSync);
		this.resizeObserver?.disconnect();
		this.resizeObserver = void 0;
		cancelAnimationFrame(this.measureFrame);
		super.disconnectedCallback();
	}
	firstUpdated(changed) {
		super.firstUpdated(changed);
		this.measureColumns();
	}
	willUpdate(changed) {
		super.willUpdate(changed);
		if (changed.has("columns") && this.columns !== "auto" && !Number.isInteger(this.columns)) this.columns = columnsConverter.fromAttribute(String(this.columns), void 0);
	}
	updated(changed) {
		if (changed.has("value") || changed.has("defaultValue") || changed.has("multiple") || changed.has("disabled") || changed.has("invalid") || changed.has("required") || changed.has("size") || changed.has("indicator") || changed.has("joined") || changed.has("columns") || changed.has("stacked") || changed.has("items")) this.applySelection();
		if (changed.has("columns") || changed.has("size") || changed.has("joined")) this.measureColumns();
		if (changed.has("defaultValue") || changed.has("multiple")) this.syncFormValue();
		super.updated(changed);
	}
	formResetCallback() {
		this._value = null;
		super.formResetCallback();
		this.applySelection();
	}
	focus(options) {
		if (this.disabled) return;
		const enabled = this.getEnabledItems();
		(enabled.find((item) => item.checked) ?? enabled[0])?.focusControl(options);
	}
	getAllCards() {
		return [...this.querySelectorAll(":scope > pk-choice-card")];
	}
	getEnabledItems() {
		return this.getAllCards().filter((item) => !item.isDisabled);
	}
	/** How the cards join, given the columns that are showing. */
	resolveJoin(count) {
		if (!this.joined || count < 2 || this.columns === "auto") return "";
		if (this.columns === 1 || this.stacked) return "column";
		return this.columns === count ? "row" : "";
	}
	applySelection() {
		const cards = this.getAllCards();
		const selected = this.selectedValues;
		const join = this.resolveJoin(cards.length);
		cards.forEach((card, index) => {
			card.disabled = card.hasAttribute("disabled") || card.disabled && !card.forceDisabled;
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
	syncTabStops(cards) {
		const enabled = cards.filter((card) => !card.isDisabled);
		const stop = this.multiple ? null : enabled.find((card) => card.checked) ?? enabled[0];
		for (const card of cards) if (card.isDisabled) card.controlTabIndex = -1;
		else card.controlTabIndex = this.multiple || card === stop ? 0 : -1;
	}
	findCard(event) {
		for (const node of event.composedPath()) if (node instanceof HTMLElement && node.localName === "pk-choice-card" && node.parentElement === this) return node;
		return null;
	}
	select(values) {
		const previous = this.selectedValues;
		if (this.multiple) {
			const cardValues = this.getAllCards().map((card) => card.value);
			this.value = [...cardValues.filter((value) => values.includes(value)), ...values.filter((value) => !cardValues.includes(value))];
		} else this.value = values;
		this.applySelection();
		const next = this.selectedValues;
		if (next.length !== previous.length || next.some((value, index) => value !== previous[index])) this.emitValueChange();
	}
	emitValueChange() {
		this.dispatchEvent(new CustomEvent("pk-change", {
			detail: { value: this.value },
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
	render() {
		const hasLabelSlot = this.hasSlotController.test("label");
		const hasInstructions = hasInstructionContent((name, flag) => this.hasSlotController.test(name, flag), this.instructions);
		const hasLabel = Boolean(this.label) || hasLabelSlot;
		const join = this.resolveJoin(this.items.length);
		return html`
            <div part="form-control" class="form-control">
                ${hasLabel ? html`
                        <div part="label" class="form-control__label" id="label">
                            <slot name="label">${this.label}</slot>
                        </div>
                    ` : nothing}

                ${hasInstructions ? html`
                        <div part="instructions" class="form-control__instructions" id="instructions">
                            <slot name="instructions">${this.instructions}</slot>
                            <slot name="hint"></slot>
                        </div>
                    ` : nothing}

                <div
                    part="cards"
                    class=${classMap({
			cards: true,
			"cards--auto": this.columns === "auto",
			"cards--stacked": this.stacked || this.columns === 1,
			"cards--joined": join !== ""
		})}
                    style=${styleMap({ "--_columns": typeof this.columns === "number" ? String(this.columns) : null })}
                    role=${this.multiple ? "group" : "radiogroup"}
                    aria-labelledby=${hasLabel ? "label" : nothing}
                    aria-label=${!hasLabel ? this.ariaLabel ?? nothing : nothing}
                    aria-describedby=${hasInstructions ? "instructions" : nothing}
                    aria-invalid=${this.invalid ? "true" : nothing}
                    aria-required=${this.required && !this.multiple ? "true" : nothing}
                    aria-disabled=${this.disabled ? "true" : nothing}
                >
                    <slot @slotchange=${this.syncItems}></slot>
                </div>
                <span class="min-width-probe" aria-hidden="true"></span>
            </div>
        `;
	}
};
__decorate([state()], PkChoiceCards.prototype, "value", null);
__decorate([property({
	attribute: "value",
	converter: valueConverter
})], PkChoiceCards.prototype, "defaultValue", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkChoiceCards.prototype, "multiple", void 0);
__decorate([property({
	reflect: true,
	converter: columnsConverter
})], PkChoiceCards.prototype, "columns", void 0);
__decorate([property({ reflect: true })], PkChoiceCards.prototype, "size", void 0);
__decorate([property({ reflect: true })], PkChoiceCards.prototype, "indicator", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkChoiceCards.prototype, "joined", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkChoiceCards.prototype, "invalid", void 0);
__decorate([property()], PkChoiceCards.prototype, "label", void 0);
__decorate([property()], PkChoiceCards.prototype, "instructions", void 0);
__decorate([property({ attribute: "aria-label" })], PkChoiceCards.prototype, "ariaLabel", void 0);
__decorate([state()], PkChoiceCards.prototype, "items", void 0);
__decorate([state()], PkChoiceCards.prototype, "stacked", void 0);
__decorate([query(".cards")], PkChoiceCards.prototype, "cardsElement", void 0);
__decorate([query(".min-width-probe")], PkChoiceCards.prototype, "minWidthProbe", void 0);
PkChoiceCards = __decorate([customElement("pk-choice-cards")], PkChoiceCards);
//#endregion
export { PkChoiceCards as t };

//# sourceMappingURL=pk-choice-cards-DHFCqn_p.js.map