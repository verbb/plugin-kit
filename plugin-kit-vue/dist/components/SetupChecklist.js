import { createPkComponentFamily } from "../createPkComponent.js";
import "@verbb/plugin-kit-web/components/setup-checklist.js";
//#region src/components/SetupChecklist.ts
/** Vue facades over `<pk-setup-checklist>` and `<pk-setup-step>`. Behaviour and styles live in the web components. */
var family = createPkComponentFamily({
	SetupChecklist: "pk-setup-checklist",
	SetupStep: "pk-setup-step"
});
var SetupChecklist = family.SetupChecklist;
var PkSetupChecklistElement = SetupChecklist;
var SetupStep = family.SetupStep;
var PkSetupStepElement = SetupStep;
//#endregion
export { PkSetupChecklistElement, PkSetupStepElement, SetupChecklist, SetupStep };

//# sourceMappingURL=SetupChecklist.js.map