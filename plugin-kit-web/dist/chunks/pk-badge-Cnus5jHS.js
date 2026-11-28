import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { t as property } from "./decorators-BkErmuYK.js";
import { t as HasSlotController } from "./has-slot-DJv86HKx.js";
import "./pk-status-CdiRBRyh.js";
import { n as resolveStatusTone, r as statusToneStyles, t as isKnownStatus } from "./status-tones-BSGf7xLe.js";
import "../components/icon/pk-icon.js";
import { css, html, nothing } from "lit";
//#region src/components/badge/pk-badge.styles.ts
var pkBadgeStyles = css`
    @layer pk-component {
        :host {
            display: inline-flex;
            vertical-align: middle;
            max-width: 100%;
            font-family: var(--pk-font-family, system-ui, sans-serif);
        }

        .base {
            --_text: var(--pk-color-gray-900);
            --_tint: var(--pk-badge-neutral-tint, var(--pk-color-gray-500));
            --_fill: 15%;
            display: inline-flex;
            align-items: start;
            gap: 0.25rem;
            max-width: 100%;
            box-sizing: border-box;
            margin: 0;
            padding: 0.25rem 0.5rem;
            border: 0;
            /* Half the single-line height: a full capsule on one line that stays tidy when the label wraps. */
            border-radius: var(--pk-badge-radius, calc(0.5lh + 0.25rem));
            background: var(
                --pk-badge-background,
                color-mix(in srgb, var(--_tint) var(--_fill), transparent)
            );
            color: var(--pk-badge-color, var(--_text));
            font-family: inherit;
            font-size: var(--pk-badge-font-size, 0.75rem);
            font-weight: 500;
            line-height: 1.1;
            text-align: start;
            text-decoration: none;
            appearance: none;
        }

        :host([shape='square']) .base {
            border-radius: var(--pk-badge-radius, var(--pk-radius-md));
        }

        /* Craft's status labels set uppercase text a size smaller so it matches sentence case visually. */
        :host([uppercase]) .base {
            font-size: var(--pk-badge-font-size, 0.6875rem);
            text-transform: uppercase;
        }

        :host([marker='dot']) .base {
            padding-inline-start: 0.25rem;
        }

        :host([marker='icon']) .base {
            padding-inline-start: 0.375rem;
        }

        .label {
            min-width: 0;
            overflow-wrap: anywhere;
        }

        /* One line box tall, so the marker centres on the first line of a wrapped label. */
        .marker {
            display: inline-flex;
            flex: none;
            align-items: center;
            height: 1lh;
        }

        .marker[hidden] {
            display: none;
        }

        pk-status {
            width: 0.75rem;
            height: 0.75rem;
        }

        .marker pk-icon,
        .marker ::slotted(*) {
            font-size: var(--pk-badge-icon-size, 0.75rem);
        }

        a.base,
        button.base {
            cursor: pointer;
            transition: background-color 120ms ease;
        }

        a.base:hover,
        button.base:hover {
            --_fill: 25%;
        }

        a.base:focus,
        button.base:focus {
            outline: none;
        }

        a.base:focus-visible,
        button.base:focus-visible {
            box-shadow: var(--pk-shadow-focus);
        }

        ${statusToneStyles}
    }
`;
//#endregion
//#region src/components/badge/pk-badge.ts
var PkBadge = class PkBadge extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.hasSlotController = new HasSlotController(this, "icon");
		this.variant = "gray";
		this.marker = "none";
		this.icon = "";
		this.shape = "round";
		this.uppercase = false;
		this.button = false;
	}
	static {
		this.shadowRootOptions = {
			mode: "open",
			delegatesFocus: true
		};
	}
	static {
		this.styles = pkBadgeStyles;
	}
	renderMarker() {
		if (this.marker === "dot") {
			const status = isKnownStatus(this.variant) ? this.variant : "gray";
			return html`<span part="marker" class="marker" aria-hidden="true">
                <pk-status .status=${status}></pk-status>
            </span>`;
		}
		if (this.marker === "icon") {
			const empty = !this.icon && !this.hasSlotController.test("icon");
			return html`<span part="marker" class="marker" aria-hidden="true" ?hidden=${empty}>
                <slot name="icon">${this.icon ? html`<pk-icon .icon=${this.icon}></pk-icon>` : nothing}</slot>
            </span>`;
		}
		return nothing;
	}
	renderContent() {
		return html`${this.renderMarker()}<span part="label" class="label"><slot></slot></span>`;
	}
	render() {
		const tone = resolveStatusTone(this.variant);
		if (this.href) return html`<a
                part="base"
                class="base"
                data-tone=${tone}
                data-indicator=${this.variant}
                href=${this.href}
                target=${this.target ?? nothing}
                rel=${this.rel ?? nothing}
            >${this.renderContent()}</a>`;
		if (this.button) return html`<button
                part="base"
                class="base"
                type="button"
                data-tone=${tone}
                data-indicator=${this.variant}
            >${this.renderContent()}</button>`;
		return html`<span
            part="base"
            class="base"
            data-tone=${tone}
            data-indicator=${this.variant}
        >${this.renderContent()}</span>`;
	}
};
__decorate([property({ reflect: true })], PkBadge.prototype, "variant", void 0);
__decorate([property({ reflect: true })], PkBadge.prototype, "marker", void 0);
__decorate([property()], PkBadge.prototype, "icon", void 0);
__decorate([property({ reflect: true })], PkBadge.prototype, "shape", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkBadge.prototype, "uppercase", void 0);
__decorate([property()], PkBadge.prototype, "href", void 0);
__decorate([property()], PkBadge.prototype, "target", void 0);
__decorate([property()], PkBadge.prototype, "rel", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkBadge.prototype, "button", void 0);
PkBadge = __decorate([customElement("pk-badge")], PkBadge);
//#endregion
export { PkBadge as t };

//# sourceMappingURL=pk-badge-Cnus5jHS.js.map