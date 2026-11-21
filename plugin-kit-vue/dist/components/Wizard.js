import { createPkComponentFamily } from "../createPkComponent.js";
import "@verbb/plugin-kit-web/components/wizard.js";
//#region src/components/Wizard.ts
/** Vue facades over `<pk-wizard>` and `<pk-wizard-step>`. Behaviour and styles live in the web components. */
var family = createPkComponentFamily({
	Wizard: "pk-wizard",
	WizardStep: "pk-wizard-step"
});
var Wizard = family.Wizard;
var PkWizardElement = Wizard;
var WizardStep = family.WizardStep;
var PkWizardStepElement = WizardStep;
//#endregion
export { PkWizardElement, PkWizardStepElement, Wizard, WizardStep };

//# sourceMappingURL=Wizard.js.map