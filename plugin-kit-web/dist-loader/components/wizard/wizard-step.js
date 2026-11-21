import { _ as i, g as b, l as n, u as customElement } from "../../chunks/lit-VNWk8W1D.js";
import { c as __decorate, l as PkElement } from "../../chunks/pk-base-BZ-cbOC_.js";
//#region src/components/wizard/pk-wizard-step.ts
var pkWizardStepStyles = i`
    @layer pk-component {
        :host {
            display: block;
        }

        :host(:not([active])) {
            display: none;
        }
    }
`;
var PkWizardStep = class PkWizardStep extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.value = "";
		this.label = "";
		this.summary = "";
		this.state = "";
		this.nextLabel = "";
		this.disabled = false;
		this.active = false;
	}
	static {
		this.styles = pkWizardStepStyles;
	}
	updated(changed) {
		if (changed.has("label") || changed.has("summary") || changed.has("state") || changed.has("nextLabel") || changed.has("disabled")) this.dispatchEvent(new Event("pk-wizard-step-update", {
			bubbles: true,
			composed: false
		}));
	}
	render() {
		return b`<slot></slot>`;
	}
};
__decorate([n({ reflect: true })], PkWizardStep.prototype, "value", void 0);
__decorate([n()], PkWizardStep.prototype, "label", void 0);
__decorate([n()], PkWizardStep.prototype, "summary", void 0);
__decorate([n({ reflect: true })], PkWizardStep.prototype, "state", void 0);
__decorate([n({ attribute: "next-label" })], PkWizardStep.prototype, "nextLabel", void 0);
__decorate([n({
	type: Boolean,
	reflect: true
})], PkWizardStep.prototype, "disabled", void 0);
__decorate([n({
	type: Boolean,
	reflect: true
})], PkWizardStep.prototype, "active", void 0);
PkWizardStep = __decorate([customElement("pk-wizard-step")], PkWizardStep);
//#endregion
export { PkWizardStep };
