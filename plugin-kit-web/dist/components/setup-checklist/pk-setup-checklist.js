import { i as customElement, n as PkElement, t as __decorate } from "../../chunks/decorate-Br_PE9pq.js";
import { r as state, t as property } from "../../chunks/decorators-BkErmuYK.js";
import { i as uniqueId } from "../../chunks/focus-DcVUPVqn.js";
import { t as HasSlotController } from "../../chunks/has-slot-DJv86HKx.js";
import { n as pkSetupChecklistStyles, t as PkSetupStep } from "../../chunks/pk-setup-step-Cih8G3u9.js";
import { html, nothing } from "lit";
//#region src/components/setup-checklist/pk-setup-checklist.ts
/** Marks a button the checklist made primary, so it only ever undoes its own change. */
var PRIMARY_MARK = "data-pk-setup-primary";
/** The button inside a step's `action` slot: the slotted element itself, or the first button within it, such as in a form. */
function findActionButton(action) {
	const selector = "pk-button, .btn, button";
	return action.matches(selector) ? action : action.querySelector(selector);
}
var PkSetupChecklist = class PkSetupChecklist extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.hasSlotController = new HasSlotController(this, "intro", "aside");
		this.headingId = uniqueId("pk-setup-checklist-heading");
		this.heading = "";
		this.headingLevel = 2;
		this.countLabel = "{done} of {total} done";
		this.doneLabel = "(done)";
		this.copyLabel = "Copy";
		this.copiedLabel = "Copied";
		this.primaryAction = "current";
		this.primaryClass = "submit";
		this.appearance = "card";
		this.steps = [];
		this.handleStepUpdate = () => {
			this.requestUpdate();
		};
	}
	static {
		this.styles = pkSetupChecklistStyles;
	}
	/** How many steps are done. */
	get doneCount() {
		return this.steps.filter((step) => step.done).length;
	}
	/** Position of the current step, starting at 1, or 0 once every step is done. */
	get currentPosition() {
		return this.steps.findIndex((step) => !step.done) + 1;
	}
	connectedCallback() {
		super.connectedCallback();
		this.addEventListener("pk-setup-step-update", this.handleStepUpdate);
		this.collectSteps();
	}
	disconnectedCallback() {
		this.removeEventListener("pk-setup-step-update", this.handleStepUpdate);
		super.disconnectedCallback();
	}
	collectSteps() {
		this.steps = [...this.children].filter((el) => el instanceof PkSetupStep);
	}
	willUpdate() {
		const current = this.currentPosition;
		const stepHeadingLevel = Math.min(this.headingLevel + 1, 6);
		this.steps.forEach((step, index) => {
			step.position = index + 1;
			step.current = index + 1 === current;
			step.headingLevel = stepHeadingLevel;
			step.doneLabel = this.doneLabel;
			step.copyLabel = this.copyLabel;
			step.copiedLabel = this.copiedLabel;
		});
	}
	updated() {
		this.syncPrimaryAction();
	}
	/**
	* Gives the current step's action the primary treatment and takes it from every other step. Only changes the
	* checklist made itself are undone, so a class or variant the page set stays put.
	*/
	syncPrimaryAction() {
		this.steps.forEach((step) => {
			const primary = this.primaryAction === "current" && step.current && !step.done;
			for (const action of step.querySelectorAll(":scope > [slot=\"action\"]")) {
				const button = findActionButton(action);
				if (!button) continue;
				const marked = button.hasAttribute(PRIMARY_MARK);
				if (primary && !marked) {
					if (button.localName === "pk-button") {
						button.setAttribute(PRIMARY_MARK, button.getAttribute("variant") ?? "");
						button.setAttribute("variant", "primary");
					} else if (!button.classList.contains(this.primaryClass)) {
						button.setAttribute(PRIMARY_MARK, "");
						button.classList.add(this.primaryClass);
					}
				} else if (!primary && marked) {
					if (button.localName === "pk-button") {
						const original = button.getAttribute(PRIMARY_MARK);
						if (original) button.setAttribute("variant", original);
						else button.removeAttribute("variant");
					} else button.classList.remove(this.primaryClass);
					button.removeAttribute(PRIMARY_MARK);
				}
			}
		});
	}
	renderCount() {
		if (!this.steps.length) return nothing;
		const text = this.countLabel.replaceAll("{done}", String(this.doneCount)).replaceAll("{total}", String(this.steps.length));
		return html`<span part="count" class="count">${text}</span>`;
	}
	render() {
		const hasAside = this.hasSlotController.test("aside");
		return html`
            <div part="base" class="base" ?data-aside=${hasAside}>
                <section part="card" class="card checklist" aria-labelledby=${this.headingId}>
                    <div part="header" class="header">
                        <div class="header-text">
                            <div part="heading" class="heading" id=${this.headingId} role="heading" aria-level=${this.headingLevel}>${this.heading}</div>
                            ${this.hasSlotController.test("intro") ? html`<div part="intro" class="intro"><slot name="intro"></slot></div>` : nothing}
                        </div>
                        ${this.renderCount()}
                    </div>
                    <div part="steps" class="steps" role="list" aria-labelledby=${this.headingId}>
                        <slot @slotchange=${this.collectSteps}></slot>
                    </div>
                </section>
                ${hasAside ? html`<div part="aside" class="card aside"><slot name="aside"></slot></div>` : nothing}
            </div>
        `;
	}
};
__decorate([property()], PkSetupChecklist.prototype, "heading", void 0);
__decorate([property({
	type: Number,
	attribute: "heading-level"
})], PkSetupChecklist.prototype, "headingLevel", void 0);
__decorate([property({ attribute: "count-label" })], PkSetupChecklist.prototype, "countLabel", void 0);
__decorate([property({ attribute: "done-label" })], PkSetupChecklist.prototype, "doneLabel", void 0);
__decorate([property({ attribute: "copy-label" })], PkSetupChecklist.prototype, "copyLabel", void 0);
__decorate([property({ attribute: "copied-label" })], PkSetupChecklist.prototype, "copiedLabel", void 0);
__decorate([property({
	attribute: "primary-action",
	reflect: true
})], PkSetupChecklist.prototype, "primaryAction", void 0);
__decorate([property({ attribute: "primary-class" })], PkSetupChecklist.prototype, "primaryClass", void 0);
__decorate([property({ reflect: true })], PkSetupChecklist.prototype, "appearance", void 0);
__decorate([state()], PkSetupChecklist.prototype, "steps", void 0);
PkSetupChecklist = __decorate([customElement("pk-setup-checklist")], PkSetupChecklist);
//#endregion
export { PkSetupChecklist };

//# sourceMappingURL=pk-setup-checklist.js.map