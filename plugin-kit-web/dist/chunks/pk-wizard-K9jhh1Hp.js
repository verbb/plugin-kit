import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { n as query, r as state, t as property } from "./decorators-BkErmuYK.js";
import "./pk-button-Dzt2a5Nc.js";
import { i as uniqueId } from "./focus-DcVUPVqn.js";
import { t as HasSlotController } from "./has-slot-DJv86HKx.js";
import { PkWizardStep } from "../components/wizard/pk-wizard-step.js";
import { css, html, nothing } from "lit";
//#region src/events/pk-wizard.ts
/** Emitted before a wizard moves to another step. Prevent it to stay, for example while validating. */
var PkStepChangeEvent = class extends Event {
	constructor(detail) {
		super("pk-step-change", {
			bubbles: true,
			cancelable: true,
			composed: true
		});
		this.detail = detail;
	}
};
/** Emitted when the primary action is pressed on the last step. Prevent it to stop a form submission. */
var PkWizardFinishEvent = class extends Event {
	constructor(step) {
		super("pk-wizard-finish", {
			bubbles: true,
			cancelable: true,
			composed: true
		});
		this.detail = { step };
	}
};
/** Emitted when the wizard's Cancel button is pressed. */
var PkWizardCancelEvent = class extends Event {
	constructor(step) {
		super("pk-wizard-cancel", {
			bubbles: true,
			cancelable: true,
			composed: true
		});
		this.detail = { step };
	}
};
//#endregion
//#region src/components/wizard/pk-wizard.styles.ts
var pkWizardStyles = css`
    @layer pk-component {
        :host {
            display: block;
            container-type: inline-size;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-base);
            font-weight: 400;
            line-height: var(--pk-line-height);
            color: var(--pk-color-gray-800);
            --pk-wizard-accent: var(--pk-color-gray-800);
            --pk-wizard-done: var(--pk-color-emerald-600);
            --pk-wizard-error: var(--pk-color-red-700);
            --pk-wizard-padding: 1.5rem;
            --pk-wizard-rail-width: 15rem;
            --pk-wizard-footer-background: var(--pk-color-gray-50);
            --_line: var(--pk-color-gray-200);
            --_muted: var(--pk-color-gray-500);
            --_marker: 1.625rem;
        }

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

        .base {
            display: flex;
            flex-direction: column;
        }

        .steps {
            list-style: none;
            margin: 0;
            padding: 0;
        }

        .step-target {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin: 0;
            padding: 0;
            border: 0;
            background: none;
            font: inherit;
            color: inherit;
            text-align: inherit;
        }

        button.step-target {
            cursor: pointer;
            border-radius: var(--pk-radius-sm);
        }

        button.step-target:hover .label {
            text-decoration: underline;
            text-underline-offset: 3px;
        }

        button.step-target:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
        }

        .marker {
            display: inline-grid;
            place-items: center;
            flex: none;
            width: var(--_marker);
            height: var(--_marker);
            border-radius: 50%;
            background: var(--pk-color-white, #fff);
            box-shadow: inset 0 0 0 2px var(--_line);
            color: var(--_muted);
            font-size: 12px;
            font-weight: 600;
            position: relative;
            z-index: 1;
        }

        .marker svg {
            width: 0.75rem;
            height: 0.75rem;
            fill: none;
            stroke: currentColor;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .label {
            color: var(--_muted);
        }

        [data-view='current'] .marker {
            background: var(--pk-wizard-accent);
            box-shadow: none;
            color: #fff;
        }

        [data-view='current'] .marker[data-error] {
            background: var(--pk-wizard-error);
        }

        [data-view='current'] .label {
            color: var(--pk-color-gray-900);
            font-weight: 600;
        }

        [data-view='done'] .marker {
            background: var(--pk-wizard-done);
            box-shadow: none;
            color: #fff;
        }

        [data-view='done'] .label {
            color: var(--pk-color-gray-700);
        }

        [data-view='error'] .marker {
            background: var(--pk-wizard-error);
            box-shadow: none;
            color: #fff;
        }

        [data-view='error'] .label,
        [data-view='error'] .summary {
            color: var(--pk-wizard-error);
        }

        [data-view='skipped'] .label {
            text-decoration: line-through;
        }

        .heading {
            font-size: 1.0625rem;
            font-weight: 650;
            color: var(--pk-color-gray-900);
        }

        .progress-text {
            font-size: var(--pk-font-size-sm);
            color: var(--_muted);
        }

        .panel {
            display: block;
            padding: var(--pk-wizard-padding);
            outline: none;
        }

        .footer {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem var(--pk-wizard-padding);
            border-top: 1px solid var(--pk-color-gray-150);
            background: var(--pk-wizard-footer-background);
            position: sticky;
            bottom: 0;
            z-index: 2;
        }

        .footer {
            justify-content: space-between;
        }

        .footer-start,
        .footer-end {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.5rem;
        }

        .footer-end {
            margin-left: auto;
        }

        /* Stepper: connected markers across the top. */
        .stepper {
            padding: 1.125rem var(--pk-wizard-padding) 1rem;
            border-bottom: 1px solid var(--pk-color-gray-150);
        }

        .stepper .steps {
            display: flex;
        }

        .stepper .step {
            flex: 1;
            position: relative;
            display: flex;
            justify-content: center;
        }

        .stepper .step::before {
            content: '';
            position: absolute;
            top: calc(var(--_marker) / 2 - 1px);
            left: -50%;
            right: 50%;
            height: 2px;
            background: var(--_line);
        }

        .stepper .step:first-child::before {
            display: none;
        }

        .stepper .step:is([data-view='done'], [data-view='current'], [data-view='error'])::before {
            background: var(--pk-wizard-done);
        }

        .stepper .step-target {
            flex-direction: column;
            gap: 0.375rem;
            text-align: center;
            font-size: var(--pk-font-size-sm);
        }

        @container (max-width: 34rem) {
            .stepper .step:not([data-view='current']) .label {
                position: absolute;
                width: 1px;
                height: 1px;
                overflow: hidden;
                clip: rect(0, 0, 0, 0);
            }
        }

        /* Rail: steps down the side with summaries of finished steps. */
        :host([layout='rail']) .base {
            display: grid;
            grid-template-columns: var(--pk-wizard-rail-width) minmax(0, 1fr);
        }

        .rail {
            border-right: 1px solid var(--pk-color-gray-150);
            background: var(--pk-color-gray-50);
            padding: 1rem 0;
        }

        .rail .step {
            position: relative;
        }

        .rail .step:not(:last-child)::after {
            content: '';
            position: absolute;
            left: calc(1.125rem + var(--_marker) / 2 - 1px);
            top: calc(0.625rem + var(--_marker));
            bottom: calc(-0.625rem + 2px);
            width: 2px;
            background: var(--_line);
        }

        .rail .step[data-view='done']:not(:last-child)::after {
            background: var(--pk-wizard-done);
        }

        .rail .step-target {
            width: 100%;
            align-items: flex-start;
            gap: 0.625rem;
            padding: 0.625rem 1.125rem;
        }

        .rail .step[data-view='current'] {
            background: var(--pk-color-white, #fff);
            box-shadow: inset 3px 0 0 var(--pk-wizard-accent);
        }

        .rail .label {
            font-weight: 600;
        }

        .rail [data-view='upcoming'] .label {
            font-weight: 500;
        }

        .rail .text {
            display: grid;
            gap: 0.125rem;
            min-width: 0;
            padding-top: 0.1875rem;
        }

        .rail .summary {
            font-size: 12px;
            color: var(--_muted);
            overflow-wrap: anywhere;
        }

        .main {
            display: flex;
            flex-direction: column;
            min-width: 0;
        }

        .main .panel {
            flex: 1;
        }

        .main .header {
            display: grid;
            gap: 0.125rem;
            padding: 1.25rem var(--pk-wizard-padding) 0;
        }

        @container (max-width: 30rem) {
            :host([layout='rail']) .base {
                grid-template-columns: minmax(0, 1fr);
            }

            .rail {
                border-right: 0;
                border-bottom: 1px solid var(--pk-color-gray-150);
                padding: 0.5rem;
                overflow-x: auto;
                scrollbar-width: none;
            }

            .rail .steps {
                display: flex;
                gap: 0.25rem;
            }

            .rail .step::after,
            .rail .summary {
                display: none;
            }

            .rail .step[data-view='current'] {
                box-shadow: inset 0 -2px 0 var(--pk-wizard-accent);
            }

            .rail .step-target {
                white-space: nowrap;
                padding: 0.5rem 0.625rem;
            }
        }

        /* Compact: a heading, progress text and a segmented bar, for dialogs. */
        :host([layout='compact']) .header {
            display: grid;
            gap: 0.625rem;
            padding: 1.125rem var(--pk-wizard-padding) 0.25rem;
        }

        .header-row {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            gap: 0.25rem 0.75rem;
        }

        .header-row .heading {
            margin-right: auto;
        }

        .progress {
            display: grid;
            grid-auto-flow: column;
            grid-auto-columns: 1fr;
            gap: 0.25rem;
        }

        .progress i {
            height: 4px;
            border-radius: 2px;
            background: var(--_line);
        }

        .progress i[data-view='done'] {
            background: var(--pk-wizard-done);
        }

        .progress i[data-view='current'] {
            background: var(--pk-wizard-accent);
        }

        .progress i[data-view='error'] {
            background: var(--pk-wizard-error);
        }

        :host([layout='compact']) .panel {
            padding-top: 0.75rem;
        }
    }
`;
//#endregion
//#region src/components/wizard/pk-wizard.ts
var checkIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`;
var PkWizard = class PkWizard extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.hasSlotController = new HasSlotController(this, "footer-start");
		this.baseId = uniqueId("pk-wizard");
		this.layout = "stepper";
		this.value = "";
		this.navigation = "linear";
		this.heading = "";
		this.headingLevel = 2;
		this.submit = false;
		this.form = "";
		this.actionName = "wizard";
		this.hideFooter = false;
		this.loading = false;
		this.backLabel = "Back";
		this.nextLabel = "Continue";
		this.finishLabel = "Finish";
		this.cancelLabel = "";
		this.progressLabel = "Step {current} of {total}";
		this.doneLabel = "Completed";
		this.errorLabel = "Needs attention";
		this.skippedLabel = "Skipped";
		this.steps = [];
		this.focusPanelAfterUpdate = false;
		this.handleStepUpdate = () => {
			this.requestUpdate();
		};
	}
	static {
		this.styles = pkWizardStyles;
	}
	connectedCallback() {
		super.connectedCallback();
		this.addEventListener("pk-wizard-step-update", this.handleStepUpdate);
		this.collectSteps();
	}
	disconnectedCallback() {
		this.removeEventListener("pk-wizard-step-update", this.handleStepUpdate);
		super.disconnectedCallback();
	}
	collectSteps() {
		this.steps = [...this.children].filter((el) => el instanceof PkWizardStep);
	}
	handleSlotChange() {
		this.collectSteps();
	}
	stepValue(step, index) {
		return step.value || String(index + 1);
	}
	isSkipped(step) {
		return step.state === "skipped" || step.disabled;
	}
	get currentIndex() {
		const byValue = this.steps.findIndex((step, i) => this.stepValue(step, i) === this.value);
		if (byValue !== -1) return byValue;
		const firstOpen = this.steps.findIndex((step) => !this.isSkipped(step));
		return firstOpen === -1 ? 0 : firstOpen;
	}
	/** Value of the active step. */
	get currentStep() {
		const step = this.steps[this.currentIndex];
		return step ? this.stepValue(step, this.currentIndex) : "";
	}
	view(index) {
		const step = this.steps[index];
		const current = this.currentIndex;
		if (index === current) return "current";
		if (step.state === "error" || step.state === "skipped") return step.state;
		return index < current ? "done" : "upcoming";
	}
	canOpen(index) {
		const step = this.steps[index];
		if (!step || index === this.currentIndex || this.isSkipped(step)) return false;
		return this.navigation === "free" || index < this.currentIndex;
	}
	findOpen(from, direction) {
		for (let i = from + direction; i >= 0 && i < this.steps.length; i += direction) if (!this.isSkipped(this.steps[i])) return i;
		return -1;
	}
	get isLast() {
		return this.findOpen(this.currentIndex, 1) === -1;
	}
	get isFirst() {
		return this.findOpen(this.currentIndex, -1) === -1;
	}
	/** Move to the next step that isn't skipped, or finish on the last one. */
	next() {
		const target = this.findOpen(this.currentIndex, 1);
		if (target === -1) {
			this.finish();
			return;
		}
		this.move(target, "next");
	}
	/** Move to the previous step that isn't skipped. */
	back() {
		const target = this.findOpen(this.currentIndex, -1);
		if (target !== -1) this.move(target, "back");
	}
	/** Open a step by value, if the navigation mode allows it. */
	goTo(value) {
		const target = this.steps.findIndex((step, i) => this.stepValue(step, i) === value);
		if (target !== -1 && this.canOpen(target)) this.move(target, "jump");
	}
	move(target, direction) {
		const from = this.currentStep;
		const to = this.stepValue(this.steps[target], target);
		const event = new PkStepChangeEvent({
			from,
			to,
			direction
		});
		this.dispatchEvent(event);
		if (event.defaultPrevented) return;
		if (this.submit) {
			this.postForm(direction, to);
			return;
		}
		this.value = to;
		this.focusPanelAfterUpdate = true;
	}
	finish() {
		const event = new PkWizardFinishEvent(this.currentStep);
		this.dispatchEvent(event);
		if (!event.defaultPrevented && this.submit) this.postForm("finish", this.currentStep);
	}
	cancel() {
		this.dispatchEvent(new PkWizardCancelEvent(this.currentStep));
	}
	resolveForm() {
		if (this.form) {
			const el = this.ownerDocument.getElementById(this.form);
			return el instanceof HTMLFormElement ? el : null;
		}
		return this.closest("form");
	}
	setHiddenInput(form, name, value) {
		let input = form.querySelector(`input[type="hidden"][name="${CSS.escape(name)}"]`);
		if (!input) {
			input = this.ownerDocument.createElement("input");
			input.type = "hidden";
			input.name = name;
			form.append(input);
		}
		input.value = value;
	}
	postForm(direction, step) {
		const form = this.resolveForm();
		if (!form) {
			console.warn("pk-wizard: `submit` is set but no form was found.");
			return;
		}
		this.setHiddenInput(form, `${this.actionName}[direction]`, direction);
		this.setHiddenInput(form, `${this.actionName}[step]`, step);
		const noValidate = form.noValidate;
		if (direction === "back" || direction === "jump") form.noValidate = true;
		if (typeof form.requestSubmit === "function") form.requestSubmit();
		else form.submit();
		form.noValidate = noValidate;
	}
	willUpdate() {
		const current = this.currentIndex;
		this.steps.forEach((step, i) => {
			step.active = i === current;
		});
	}
	updated() {
		const rail = this.renderRoot.querySelector(".rail");
		const current = rail?.querySelector(".step[data-view=\"current\"]");
		if (rail && current && rail.scrollWidth > rail.clientWidth) {
			const left = current.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft;
			rail.scrollLeft = Math.max(0, left - (rail.clientWidth - current.offsetWidth) / 2);
		}
		if (this.focusPanelAfterUpdate) {
			this.focusPanelAfterUpdate = false;
			this.panel?.focus({ preventScroll: false });
		}
	}
	progressText() {
		const step = this.steps[this.currentIndex];
		const open = this.steps.filter((s) => !this.isSkipped(s));
		const position = open.indexOf(step) + 1;
		return this.progressLabel.replace("{current}", String(position || 1)).replace("{total}", String(open.length)).replace("{label}", step?.label ?? "");
	}
	stateText(view) {
		return view === "done" ? this.doneLabel : view === "error" ? this.errorLabel : view === "skipped" ? this.skippedLabel : "";
	}
	renderMarker(view, index) {
		const content = view === "done" ? checkIcon : view === "error" ? "!" : view === "skipped" ? "–" : index + 1;
		const hasError = view === "current" && this.steps[index]?.state === "error";
		return html`<span part="marker" class="marker" ?data-error=${hasError} aria-hidden="true">${content}</span>`;
	}
	renderStepItem(step, index) {
		const view = this.view(index);
		const open = this.canOpen(index);
		const stateText = this.stateText(view);
		const showSummary = this.layout === "rail" && (view === "done" || view === "error") && step.summary;
		const inner = html`
            ${this.renderMarker(view, index)}
            <span class="text">
                <span class="label">${step.label}</span>
                ${showSummary ? html`<span part="summary" class="summary">${step.summary}</span>` : nothing}
            </span>
            ${stateText ? html`<span class="sr-only">, ${stateText}</span>` : nothing}
        `;
		return html`
            <li
                part="step"
                class="step"
                data-view=${view}
                aria-current=${view === "current" ? "step" : nothing}
            >
                ${open ? html`<button type="button" class="step-target" @click=${() => this.goTo(this.stepValue(step, index))}>${inner}</button>` : html`<span class="step-target">${inner}</span>`}
            </li>
        `;
	}
	renderStepList() {
		return html`
            <ol part="steps" class="steps" aria-label=${this.heading || nothing}>
                ${this.steps.map((step, i) => this.renderStepItem(step, i))}
            </ol>
        `;
	}
	renderHeading(text, id) {
		return html`<div part="heading" class="heading" role="heading" aria-level=${this.headingLevel} id=${id ?? nothing}>${text}</div>`;
	}
	renderFooter() {
		if (this.hideFooter) return nothing;
		const primary = this.steps[this.currentIndex]?.nextLabel || (this.isLast ? this.finishLabel : this.nextLabel);
		return html`
            <div part="footer" class="footer">
                <div class="footer-start">
                    ${this.isFirst ? nothing : html`<pk-button class="back" @click=${() => this.back()}>${this.backLabel}</pk-button>`}
                    ${this.hasSlotController.test("footer-start") ? html`<slot name="footer-start"></slot>` : nothing}
                </div>
                <div class="footer-end">
                    ${this.cancelLabel ? html`<pk-button class="cancel" variant="transparent" @click=${() => this.cancel()}>${this.cancelLabel}</pk-button>` : nothing}
                    <pk-button class="next" variant="primary" ?loading=${this.loading} @click=${() => this.next()}>${primary}</pk-button>
                </div>
            </div>
        `;
	}
	renderPanel(labelledBy) {
		return html`
            <div part="panel" class="panel" role="group" tabindex="-1" aria-labelledby=${labelledBy}>
                <slot @slotchange=${this.handleSlotChange}></slot>
            </div>
        `;
	}
	render() {
		const step = this.steps[this.currentIndex];
		const headingId = `${this.baseId}-heading`;
		if (this.layout === "compact") return html`
                <div part="base" class="base">
                    <div part="header" class="header">
                        <div class="header-row">
                            ${this.renderHeading(this.heading || step?.label || "", headingId)}
                            <span class="progress-text" aria-live="polite">${this.progressText()}${this.heading && step ? html` · ${step.label}` : nothing}</span>
                        </div>
                        <div part="progress" class="progress" aria-hidden="true">
                            ${this.steps.filter((s) => !this.isSkipped(s)).map((s) => html`<i data-view=${this.view(this.steps.indexOf(s))}></i>`)}
                        </div>
                    </div>
                    ${this.renderPanel(headingId)}
                    ${this.renderFooter()}
                </div>
            `;
		if (this.layout === "rail") return html`
                <div part="base" class="base">
                    <nav class="rail">${this.renderStepList()}</nav>
                    <div class="main">
                        <div part="header" class="header">
                            <span class="progress-text">${this.progressText()}</span>
                            ${this.renderHeading(step?.label ?? "", headingId)}
                        </div>
                        ${this.renderPanel(headingId)}
                        ${this.renderFooter()}
                    </div>
                </div>
            `;
		return html`
            <div part="base" class="base">
                <nav class="stepper">${this.renderStepList()}</nav>
                <span class="sr-only" id=${headingId}>${step?.label ?? ""}, ${this.progressText()}</span>
                ${this.renderPanel(headingId)}
                ${this.renderFooter()}
            </div>
        `;
	}
};
__decorate([property({ reflect: true })], PkWizard.prototype, "layout", void 0);
__decorate([property({ reflect: true })], PkWizard.prototype, "value", void 0);
__decorate([property({ reflect: true })], PkWizard.prototype, "navigation", void 0);
__decorate([property()], PkWizard.prototype, "heading", void 0);
__decorate([property({
	type: Number,
	attribute: "heading-level"
})], PkWizard.prototype, "headingLevel", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkWizard.prototype, "submit", void 0);
__decorate([property()], PkWizard.prototype, "form", void 0);
__decorate([property({ attribute: "action-name" })], PkWizard.prototype, "actionName", void 0);
__decorate([property({
	type: Boolean,
	attribute: "hide-footer",
	reflect: true
})], PkWizard.prototype, "hideFooter", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkWizard.prototype, "loading", void 0);
__decorate([property({ attribute: "back-label" })], PkWizard.prototype, "backLabel", void 0);
__decorate([property({ attribute: "next-label" })], PkWizard.prototype, "nextLabel", void 0);
__decorate([property({ attribute: "finish-label" })], PkWizard.prototype, "finishLabel", void 0);
__decorate([property({ attribute: "cancel-label" })], PkWizard.prototype, "cancelLabel", void 0);
__decorate([property({ attribute: "progress-label" })], PkWizard.prototype, "progressLabel", void 0);
__decorate([property({ attribute: "done-label" })], PkWizard.prototype, "doneLabel", void 0);
__decorate([property({ attribute: "error-label" })], PkWizard.prototype, "errorLabel", void 0);
__decorate([property({ attribute: "skipped-label" })], PkWizard.prototype, "skippedLabel", void 0);
__decorate([state()], PkWizard.prototype, "steps", void 0);
__decorate([query(".panel")], PkWizard.prototype, "panel", void 0);
PkWizard = __decorate([customElement("pk-wizard")], PkWizard);
//#endregion
export { PkWizardFinishEvent as i, PkStepChangeEvent as n, PkWizardCancelEvent as r, PkWizard as t };

//# sourceMappingURL=pk-wizard-K9jhh1Hp.js.map