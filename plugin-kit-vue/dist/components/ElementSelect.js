import { createPkComponent } from "../createPkComponent.js";
import { createElementSelectorModal } from "@verbb/plugin-kit-web/components/element-select.js";
//#region src/components/ElementSelect.ts
/** Vue facade over `<pk-element-select>`. Behaviour and styles live in the web component. */
var ElementSelect = createPkComponent({
	name: "PkElementSelect",
	tagName: "pk-element-select"
});
var PkElementSelectElement = ElementSelect;
//#endregion
export { ElementSelect, PkElementSelectElement, createElementSelectorModal };

//# sourceMappingURL=ElementSelect.js.map