import { createPluginKitComponent } from "../utils/create-plugin-kit-component.js";
import React from "react";
import { PkWizardStep } from "@verbb/plugin-kit-web/components/wizard/pk-wizard-step.js";
import { PkWizard } from "@verbb/plugin-kit-web/components/wizard/pk-wizard.js";
//#region src/components/Wizard.tsx
/** React facade over `<pk-wizard>`. Behaviour and styles live in the web component. */
var PkWizardElement = createPluginKitComponent({
	tagName: "pk-wizard",
	elementClass: PkWizard,
	react: React,
	events: {
		onPkStepChange: "pk-step-change",
		onPkWizardFinish: "pk-wizard-finish",
		onPkWizardCancel: "pk-wizard-cancel"
	}
});
/** React facade over `<pk-wizard-step>`. */
var PkWizardStepElement = createPluginKitComponent({
	tagName: "pk-wizard-step",
	elementClass: PkWizardStep,
	react: React
});
var Wizard = PkWizardElement;
var WizardStep = PkWizardStepElement;
//#endregion
export { PkWizardElement, PkWizardStepElement, Wizard, WizardStep };

//# sourceMappingURL=Wizard.js.map