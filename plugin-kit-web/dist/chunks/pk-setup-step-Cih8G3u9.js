import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { t as property } from "./decorators-BkErmuYK.js";
import { t as HasSlotController } from "./has-slot-DJv86HKx.js";
import "./pk-input-OJU_0hYY.js";
import "./pk-copy-button-Dfji6-PV.js";
import { css, html, nothing } from "lit";
//#region src/components/setup-checklist/pk-setup-checklist.styles.ts
var srOnly = css`
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
    }
`;
var pkSetupChecklistStyles = css`
    @layer pk-component {
        :host {
            display: block;
            container-type: inline-size;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            line-height: var(--pk-line-height);
            color: var(--pk-color-gray-800);
            --pk-setup-checklist-padding: 1.5rem;
            --pk-setup-checklist-accent: var(--pk-color-gray-800);
            --pk-setup-checklist-done: var(--pk-color-emerald-600);
            --pk-setup-checklist-current-background: var(--pk-color-gray-50);
            --pk-setup-checklist-card-background: var(--pk-color-white);
            --pk-setup-checklist-card-shadow:
                0 0 0 1px color-mix(in srgb, var(--pk-color-gray-900) 10%, transparent),
                0 2px 12px -4px color-mix(in srgb, var(--pk-color-gray-900) 10%, transparent);
            --pk-setup-checklist-aside-width: 15rem;
        }

        .base {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 1.5rem;
            align-items: start;
        }

        @container (min-width: 48rem) {
            .base[data-aside] {
                grid-template-columns: minmax(0, 2fr) minmax(var(--pk-setup-checklist-aside-width), 1fr);
            }
        }

        .card {
            min-width: 0;
            box-sizing: border-box;
            padding: 1.25rem var(--pk-setup-checklist-padding);
            border-radius: var(--pk-radius-lg);
            background: var(--pk-setup-checklist-card-background);
            box-shadow: var(--pk-setup-checklist-card-shadow);
        }

        /* The last step's row sits flush with the card's bottom edge, so its highlight reaches the corners. */
        .checklist {
            padding-bottom: 0;
            overflow: hidden;
        }

        .header {
            display: flex;
            gap: 0.75rem;
            align-items: flex-start;
            justify-content: space-between;
            margin-bottom: 1rem;
        }

        .header-text {
            min-width: 0;
        }

        .heading {
            margin: 0;
            font-size: 1rem;
            font-weight: 700;
            line-height: 1.375;
        }

        .intro {
            margin-top: 0.25rem;
            color: var(--pk-color-gray-500);
        }

        .intro ::slotted(*) {
            margin: 0;
        }

        .count {
            flex: none;
            padding-top: 0.125rem;
            color: var(--pk-color-gray-500);
            font-size: var(--pk-font-size-sm);
            white-space: nowrap;
        }

        .steps {
            display: block;
            margin-inline: calc(-1 * var(--pk-setup-checklist-padding));
        }

        /* Inside a pane that is already a card, the checklist and aside drop their own cards. The steps still reach past
           the content by the padding, so the current step's highlight runs to the pane's edges. */
        :host([appearance='plain']) .card {
            padding: 0;
            border-radius: 0;
            background: none;
            box-shadow: none;
        }

        :host([appearance='plain']) .checklist {
            overflow: visible;
        }
    }
`;
var pkSetupStepStyles = [srOnly, css`
        @layer pk-component {
            :host {
                display: block;
                container-type: inline-size;
                padding-inline: var(--pk-setup-checklist-padding, 1.5rem);
                font-family: var(--pk-font-family);
                font-size: var(--pk-font-size-base);
                line-height: var(--pk-line-height);
                color: var(--pk-color-gray-800);
            }

            :host([current]) {
                background: var(--pk-setup-checklist-current-background, var(--pk-color-gray-50));
            }

            /* The marker and action line up with the heading's first line, so a tall step, such as one holding starter
               cards, keeps its number beside its heading. */
            .base {
                --_heading-line: calc(var(--pk-font-size-base) * var(--pk-line-height));
                display: grid;
                grid-template-columns: 1.5rem minmax(0, 1fr) auto;
                gap: 0.25rem 0.75rem;
                align-items: start;
                padding-block: 0.875rem;
                border-top: 1px solid color-mix(in srgb, var(--pk-color-gray-900) 10%, transparent);
            }

            .marker {
                display: grid;
                place-items: center;
                width: 1.5rem;
                height: 1.5rem;
                border-radius: 50%;
                background: var(--pk-color-gray-100);
                color: var(--pk-color-gray-600);
                margin-top: calc((var(--_heading-line) - 1.5rem) / 2);
                font-size: 0.75rem;
                font-weight: 600;
                font-variant-numeric: tabular-nums;
            }

            .marker svg {
                width: 0.875rem;
                height: 0.875rem;
                fill: none;
                stroke: currentColor;
                stroke-width: 3;
                stroke-linecap: round;
                stroke-linejoin: round;
            }

            :host([current]) .marker {
                background: var(--pk-setup-checklist-accent, var(--pk-color-gray-800));
                color: var(--pk-color-white);
            }

            :host([done]) .marker {
                background: var(--pk-setup-checklist-done, var(--pk-color-emerald-600));
                color: var(--pk-color-white);
            }

            .body {
                min-width: 0;
            }

            .heading {
                font-weight: 600;
            }

            :host([done]) .heading-text {
                color: var(--pk-color-gray-500);
                text-decoration: line-through;
            }

            .description {
                margin-top: 0.125rem;
                color: var(--pk-color-gray-500);
            }

            .description ::slotted(*) {
                margin: 0;
            }

            .snippet {
                margin-top: 0.625rem;
            }

            .snippet pk-input {
                display: block;
            }

            /* Matches a read-only pk-input, with room on the right for the copy button in the corner. */
            .snippet--block {
                position: relative;
            }

            pre {
                box-sizing: border-box;
                margin: 0;
                padding: 0.5rem 2.5rem 0.5rem 0.75rem;
                overflow-x: auto;
                border: 1px solid var(--pk-color-gray-200);
                border-radius: var(--pk-radius-md);
                background: var(--pk-color-white);
                color: var(--pk-color-gray-800);
                font-family: var(--pk-font-family-mono);
                font-size: var(--pk-font-size-mono);
                line-height: 1.5;
                white-space: pre;
            }

            .snippet--block .copy {
                position: absolute;
                top: 0.25rem;
                right: 0.25rem;
            }

            .actions {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
                justify-content: flex-end;
            }

            /* In a narrow card the action drops under the description instead of squeezing it. */
            @container (max-width: 30rem) {
                .base {
                    grid-template-columns: 1.5rem minmax(0, 1fr);
                }

                .actions {
                    grid-column: 2;
                    justify-content: flex-start;
                }
            }
        }
    `];
//#endregion
//#region src/components/setup-checklist/pk-setup-step.ts
var checkIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`;
var PkSetupStep = class PkSetupStep extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.hasSlotController = new HasSlotController(this, "action", "change");
		this.heading = "";
		this.done = false;
		this.snippet = "";
		this.position = 0;
		this.current = false;
		this.headingLevel = 3;
		this.doneLabel = "(done)";
		this.copyLabel = "Copy";
		this.copiedLabel = "Copied";
		this.handleActionSlotChange = () => {
			this.dispatchEvent(new Event("pk-setup-step-update", {
				bubbles: true,
				composed: false
			}));
		};
	}
	static {
		this.styles = pkSetupStepStyles;
	}
	connectedCallback() {
		super.connectedCallback();
		if (!this.hasAttribute("role")) this.setAttribute("role", "listitem");
	}
	updated(changed) {
		if (changed.has("current")) {
			if (this.current) this.setAttribute("aria-current", "step");
			else this.removeAttribute("aria-current");
		}
		if (changed.has("done")) this.dispatchEvent(new Event("pk-setup-step-update", {
			bubbles: true,
			composed: false
		}));
	}
	renderSnippet() {
		if (this.done || !this.snippet) return nothing;
		const copyButton = (slot) => html`<pk-copy-button
            slot=${slot ?? nothing}
            class="copy"
            .value=${this.snippet}
            aria-label=${this.copyLabel}
            copied-label=${this.copiedLabel}
        ></pk-copy-button>`;
		if (!this.snippet.includes("\n")) return html`
                <div part="snippet" class="snippet">
                    <pk-input readonly mono .value=${this.snippet} aria-label=${this.heading}>${copyButton("end")}</pk-input>
                </div>
            `;
		return html`
            <div part="snippet" class="snippet snippet--block">
                <pre aria-label=${this.heading}><code>${this.snippet}</code></pre>
                ${copyButton()}
            </div>
        `;
	}
	renderActions() {
		const slot = this.done ? "change" : "action";
		if (!this.hasSlotController.test(slot)) return nothing;
		return html`<div part="actions" class="actions"><slot name=${slot} @slotchange=${this.handleActionSlotChange}></slot></div>`;
	}
	render() {
		return html`
            <div part="base" class="base">
                <span part="marker" class="marker" aria-hidden="true">${this.done ? checkIcon : this.position || nothing}</span>
                <div part="body" class="body">
                    <div part="heading" class="heading" role="heading" aria-level=${this.headingLevel}>
                        <span class="heading-text">${this.heading}</span>${this.done ? html`<span class="sr-only"> ${this.doneLabel}</span>` : nothing}
                    </div>
                    <div part="description" class="description"><slot></slot></div>
                    ${this.renderSnippet()}
                </div>
                ${this.renderActions()}
            </div>
        `;
	}
};
__decorate([property()], PkSetupStep.prototype, "heading", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkSetupStep.prototype, "done", void 0);
__decorate([property()], PkSetupStep.prototype, "snippet", void 0);
__decorate([property({
	type: Number,
	reflect: true
})], PkSetupStep.prototype, "position", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkSetupStep.prototype, "current", void 0);
__decorate([property({
	type: Number,
	attribute: "heading-level"
})], PkSetupStep.prototype, "headingLevel", void 0);
__decorate([property({ attribute: "done-label" })], PkSetupStep.prototype, "doneLabel", void 0);
__decorate([property({ attribute: "copy-label" })], PkSetupStep.prototype, "copyLabel", void 0);
__decorate([property({ attribute: "copied-label" })], PkSetupStep.prototype, "copiedLabel", void 0);
PkSetupStep = __decorate([customElement("pk-setup-step")], PkSetupStep);
//#endregion
export { pkSetupChecklistStyles as n, PkSetupStep as t };

//# sourceMappingURL=pk-setup-step-Cih8G3u9.js.map