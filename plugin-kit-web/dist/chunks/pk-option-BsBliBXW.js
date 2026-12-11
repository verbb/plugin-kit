import { t as icons_exports } from "./icons-k1pvx6yX.js";
import { n as renderIconHtml } from "./render-DQZp_Rak.js";
import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { t as property } from "./decorators-BkErmuYK.js";
import { css, html, nothing } from "lit";
import { unsafeSVG } from "lit/directives/unsafe-svg.js";
//#region src/utils/highlight-text.ts
/** Split label text into matched/unmatched segments for typeahead highlighting. */
function splitHighlightParts(text, search) {
	const label = String(text ?? "");
	const query = String(search ?? "").trim();
	if (!query) return [{
		text: label,
		match: false
	}];
	const lowerLabel = label.toLowerCase();
	const lowerQuery = query.toLowerCase();
	const parts = [];
	let cursor = 0;
	let matchIndex = lowerLabel.indexOf(lowerQuery);
	while (matchIndex !== -1) {
		if (matchIndex > cursor) parts.push({
			text: label.slice(cursor, matchIndex),
			match: false
		});
		parts.push({
			text: label.slice(matchIndex, matchIndex + query.length),
			match: true
		});
		cursor = matchIndex + query.length;
		matchIndex = lowerLabel.indexOf(lowerQuery, cursor);
	}
	if (cursor < label.length) parts.push({
		text: label.slice(cursor),
		match: false
	});
	return parts.length > 0 ? parts : [{
		text: label,
		match: false
	}];
}
//#endregion
//#region src/components/select/pk-option.styles.ts
var pkOptionStyles = css`
    @layer pk-component {
        :host {
            display: block;
            /*
             * Slotted option labels inherit type metrics from this host (same
             * Craft-vs-Tailwind trap as pk-dropdown-item). Size tokens arrive via
             * pk-select ::slotted(pk-option) custom properties.
             */
            font-family: var(--pk-font-family);
            font-size: var(--pk-select-item-font-size, var(--pk-font-size-base));
            line-height: var(--pk-select-item-line-height, 1.4);
            color: var(--pk-color-gray-700);
            outline: none;
        }

        .option {
            position: relative;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            width: 100%;
            margin: 0;
            min-height: var(--pk-select-item-min-height, var(--pk-input-height));
            padding-block: var(--pk-select-item-padding-block, 6px);
            padding-inline-start: var(--pk-select-item-padding-inline, 10px);
            padding-inline-end: var(--pk-select-item-padding-inline-end, 2rem);
            border: var(--pk-select-trigger-border-width, 1px) solid transparent;
            background: transparent;
            color: inherit;
            font: inherit;
            font-family: var(--pk-font-family);
            font-size: var(--pk-select-item-font-size, var(--pk-font-size-base));
            line-height: var(--pk-select-item-line-height, 1.4);
            text-align: left;
            white-space: nowrap;
            cursor: default;
            user-select: none;
            outline: none;
            box-sizing: border-box;
        }

        .start {
            display: none;
            flex: 0 0 auto;
            align-items: center;
            /* Decorations must not reserve inline text descender space. */
            line-height: 0;
        }

        :host([data-has-start]) .start {
            display: inline-flex;
        }

        :host([hidden]) {
            display: none !important;
        }

        :host(:focus-visible) .option,
        :host([highlighted]) .option {
            background: var(--pk-color-slate-100);
        }

        :host([disabled]) {
            pointer-events: none;
        }

        :host([disabled]) .option {
            opacity: 0.5;
        }

        .check {
            position: absolute;
            inset-inline-end: var(--pk-select-item-indicator-inset, 0.5rem);
            top: 50%;
            display: none;
            align-items: center;
            justify-content: center;
            width: var(--pk-select-item-indicator-size, 0.75rem);
            height: var(--pk-select-item-indicator-size, 0.75rem);
            color: var(--pk-color-gray-700);
            pointer-events: none;
            transform: translateY(-50%);
            line-height: 0;
        }

        :host([selected]) .check {
            display: inline-flex;
        }

        .check svg {
            display: block;
            width: var(--pk-select-item-indicator-size, 0.75rem);
            height: var(--pk-select-item-indicator-size, 0.75rem);
            flex-shrink: 0;
            pointer-events: none;
        }

        .label {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
            /* Allow custom multi-line option layouts (title + subtitle) to stack. */
            white-space: normal;
        }

        .match {
            padding: 0;
            border-radius: 2px;
            background: var(--pk-color-blue-100);
            color: inherit;
        }
    }
`;
//#endregion
//#region src/components/select/pk-option.ts
var CHECK_ICON = renderIconHtml(icons_exports.check);
var PkOption = class PkOption extends PkElement {
	static {
		this.shadowRootOptions = {
			mode: "open",
			delegatesFocus: false
		};
	}
	static {
		this.styles = pkOptionStyles;
	}
	constructor() {
		super();
		this.value = "";
		this.label = "";
		this.disabled = false;
		this.selected = false;
		this.highlighted = false;
		this.hidden = false;
		this.focusIndex = -1;
		this.optionId = "";
		this.matchQuery = "";
		this.handleClick = () => {
			if (this.disabled) return;
			this.dispatchEvent(new CustomEvent("pk-option-select", {
				detail: { value: this.value },
				bubbles: true,
				composed: true
			}));
		};
		this.handleMouseDown = (event) => {
			if (this.focusIndex < 0) event.preventDefault();
		};
		this.handleMouseEnter = () => {
			if (this.disabled || this.hidden) return;
			this.dispatchEvent(new CustomEvent("pk-option-highlight", {
				detail: { value: this.value },
				bubbles: true,
				composed: true
			}));
		};
		this.handleKeyDown = (event) => {
			if (!(/* @__PURE__ */ new Set([
				"ArrowDown",
				"ArrowUp",
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End",
				"Enter",
				" ",
				"Escape"
			])).has(event.key)) return;
			const owner = this.closest("pk-select, pk-combobox, pk-autocomplete");
			const panel = owner ? null : this.closest("[role=\"listbox\"]");
			if (!owner && !panel) return;
			event.preventDefault();
			event.stopPropagation();
			const keydownEvent = new CustomEvent("pk-listbox-keydown", {
				detail: { keyboardEvent: event },
				bubbles: true
			});
			if (owner) {
				owner.dispatchEvent(keydownEvent);
				return;
			}
			panel.dispatchEvent(keydownEvent);
		};
		this.addEventListener("click", this.handleClick);
		this.addEventListener("mousedown", this.handleMouseDown);
		this.addEventListener("mouseenter", this.handleMouseEnter);
		this.addEventListener("keydown", this.handleKeyDown);
	}
	/** Focus the option (listbox keyboard navigation). */
	focusControl(preventScroll = true) {
		this.tabIndex = this.focusIndex;
		this.focus({ preventScroll });
	}
	/**
	* Label for the closed combobox/select value.
	* Prefers the `label` attribute when set; otherwise default-slot text
	* (excluding `slot="start"`), joined with spaces for multi-node layouts.
	*/
	getLabel() {
		if (this.label.trim()) return this.label.trim();
		return this.getDefaultSlotText();
	}
	/** Full default-slot text for typeahead matching (includes subtitle lines). */
	getSearchText() {
		return this.getDefaultSlotText() || this.getLabel();
	}
	getDefaultSlotText() {
		return [...this.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE || node instanceof Element && !node.getAttribute("slot")).map((node) => (node.textContent ?? "").trim()).filter(Boolean).join(" ");
	}
	/** True when the default slot has element children (custom multi-line / rich layouts). */
	hasRichLabelContent() {
		return [...this.children].some((node) => {
			if (!(node instanceof HTMLElement)) return false;
			return !node.slot || node.slot === "";
		});
	}
	/** Light-DOM elements assigned to the start decoration slot. */
	getStartElements() {
		return [...this.querySelectorAll(":scope > [slot=\"start\"]")].filter((node) => node instanceof HTMLElement);
	}
	connectedCallback() {
		super.connectedCallback();
		this.setAttribute("role", "option");
	}
	willUpdate(changed) {
		if (changed.has("focusIndex")) this.tabIndex = this.focusIndex;
		if (changed.has("selected")) this.setAttribute("aria-selected", this.selected ? "true" : "false");
		if (changed.has("disabled")) {
			if (this.disabled) this.setAttribute("aria-disabled", "true");
			else this.removeAttribute("aria-disabled");
		}
	}
	firstUpdated() {
		(this.shadowRoot?.querySelector("slot[name=\"start\"]"))?.addEventListener("slotchange", () => this.syncStartDecoration());
		this.syncStartDecoration();
	}
	syncStartDecoration() {
		this.toggleAttribute("data-has-start", this.getStartElements().length > 0);
	}
	renderLabel() {
		const query = this.matchQuery.trim();
		if (!query || this.hasRichLabelContent()) return html`
                <span part="label" class="label">
                    <slot></slot>
                </span>
            `;
		const parts = splitHighlightParts(this.getLabel(), query);
		return html`
            <span part="label" class="label">
                ${parts.map((part) => part.match ? html`<mark class="match">${part.text}</mark>` : html`<span>${part.text}</span>`)}
            </span>
        `;
	}
	render() {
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
};
__decorate([property()], PkOption.prototype, "value", void 0);
__decorate([property()], PkOption.prototype, "label", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkOption.prototype, "disabled", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkOption.prototype, "selected", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkOption.prototype, "highlighted", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkOption.prototype, "hidden", void 0);
__decorate([property({
	type: Number,
	attribute: "focus-index"
})], PkOption.prototype, "focusIndex", void 0);
__decorate([property()], PkOption.prototype, "optionId", void 0);
__decorate([property({ attribute: false })], PkOption.prototype, "matchQuery", void 0);
PkOption = __decorate([customElement("pk-option")], PkOption);
//#endregion
export { PkOption as t };

//# sourceMappingURL=pk-option-BsBliBXW.js.map