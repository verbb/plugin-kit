import { createPluginKitComponent } from "../utils/create-plugin-kit-component.js";
import React from "react";
import { PkSetupChecklist } from "@verbb/plugin-kit-web/components/setup-checklist/pk-setup-checklist.js";
import { PkSetupStep } from "@verbb/plugin-kit-web/components/setup-checklist/pk-setup-step.js";
//#region src/components/SetupChecklist.tsx
/** React facade over `<pk-setup-checklist>`. Behaviour and styles live in the web component. */
var PkSetupChecklistElement = createPluginKitComponent({
	tagName: "pk-setup-checklist",
	elementClass: PkSetupChecklist,
	react: React
});
/** React facade over `<pk-setup-step>`. */
var PkSetupStepElement = createPluginKitComponent({
	tagName: "pk-setup-step",
	elementClass: PkSetupStep,
	react: React,
	events: {
		onPkCopy: "pk-copy",
		onPkCopyError: "pk-copy-error"
	}
});
var SetupChecklist = PkSetupChecklistElement;
var SetupStep = PkSetupStepElement;
//#endregion
export { PkSetupChecklistElement, PkSetupStepElement, SetupChecklist, SetupStep };

//# sourceMappingURL=SetupChecklist.js.map