import { getCraftHost } from "@verbb/plugin-kit-core";
//#region src/utils/craftHostBridge.ts
var getCraft = () => {
	const craft = getCraftHost();
	if (!craft) throw new Error("Craft host bridge is unavailable because window.Craft is not defined.");
	return craft;
};
/** Wire package host utilities to Craft in the control panel. */
var createCraftHostBridge = () => {
	return {
		request: (method, action, requestConfig = {}) => {
			return getCraft().sendActionRequest(method, action, requestConfig);
		},
		openElementSelector: (elementType, options) => {
			return getCraft().createElementSelectorModal(elementType, options);
		},
		formatDate: (date) => {
			return getCraft().formatDate(date);
		},
		getTimepickerOptions: () => {
			return getCraft().timepickerOptions || {};
		},
		getLocale: () => {
			return getCraft().locale || "en-US";
		}
	};
};
//#endregion
export { createCraftHostBridge };

//# sourceMappingURL=craftHostBridge.js.map