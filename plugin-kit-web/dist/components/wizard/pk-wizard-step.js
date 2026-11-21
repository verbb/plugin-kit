import { i as customElement, n as PkElement, t as __decorate } from "../../chunks/decorate-Br_PE9pq.js";
import { t as property } from "../../chunks/decorators-BkErmuYK.js";
import { css, html } from "lit";
//#region src/components/wizard/pk-wizard-step.ts
var pkWizardStepStyles = css`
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
		return html`<slot></slot>`;
	}
};
__decorate([property({ reflect: true })], PkWizardStep.prototype, "value", void 0);
__decorate([property()], PkWizardStep.prototype, "label", void 0);
__decorate([property()], PkWizardStep.prototype, "summary", void 0);
__decorate([property({ reflect: true })], PkWizardStep.prototype, "state", void 0);
__decorate([property({ attribute: "next-label" })], PkWizardStep.prototype, "nextLabel", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkWizardStep.prototype, "disabled", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkWizardStep.prototype, "active", void 0);
PkWizardStep = __decorate([customElement("pk-wizard-step")], PkWizardStep);
//#endregion
export { PkWizardStep };

//# sourceMappingURL=pk-wizard-step.js.map