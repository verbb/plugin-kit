import { t as deepActiveElement } from "../chunks/focus-memory-C80BQczn.js";
import { setCraftHost, setHostBridge } from "@verbb/plugin-kit-core/host";
import { actionClient, asciiString, cpConfig, createElementSelectorModal, escapeHtml, formattingLocale, t } from "@craftcms/cp";
import { Garnish } from "@craftcms/garnish";
//#region src/craft6/date-format.ts
/**
* Formats a date with Craft's numeric date picker format, such as `m/d/yy`, so dates read the same as the ones Craft's
* PHP prints. Returns null for a format with month or day names, which needs a translated name.
*/
var formatPickerDate = (date, format) => {
	const values = {
		d: String(date.getDate()),
		dd: String(date.getDate()).padStart(2, "0"),
		m: String(date.getMonth() + 1),
		mm: String(date.getMonth() + 1).padStart(2, "0"),
		y: String(date.getFullYear()).slice(-2),
		yy: String(date.getFullYear())
	};
	let isNumeric = true;
	const formatted = format.replace(/'([^']*)'|dd?|mm?|yy?|[a-z@!]/gi, (token, literal) => {
		if (literal !== void 0) return literal || "'";
		isNumeric &&= token in values;
		return values[token] ?? "";
	});
	return isNumeric ? formatted : null;
};
//#endregion
//#region src/craft6/host.ts
/** Craft's Yii adapter loads a second Garnish with its own layers, and a slideout can be on either one. */
var layerManagers = () => {
	const adapterGarnish = window.Garnish;
	const managers = [Garnish.uiLayerManager, adapterGarnish?.uiLayerManager];
	return [...new Set(managers)].filter((manager) => Boolean(manager));
};
var setting = (name) => cpConfig().get(name);
var craftHost = {
	t: (category, message, params) => t(message, params, category),
	sendActionRequest: (method, action, config = {}) => {
		return actionClient.request({
			method,
			url: action,
			...config
		});
	},
	createElementSelectorModal,
	formatDate: (date) => {
		const format = setting("datepickerOptions")?.dateFormat;
		return format && formatPickerDate(date, format) || new Intl.DateTimeFormat(formattingLocale(), {
			year: "numeric",
			month: "numeric",
			day: "numeric"
		}).format(date);
	},
	asciiString,
	escapeHtml,
	addDialogLayer: (dialog) => {
		const managers = layerManagers();
		managers.forEach((manager) => manager.addLayer(dialog));
		return () => {
			for (const manager of managers) if (manager.getLayerIndex(dialog)) manager.removeLayer(dialog);
			else if (manager.layer > 0) manager.removeLayer();
		};
	},
	get csrfTokenName() {
		return setting("csrfTokenName");
	},
	get locale() {
		return formattingLocale();
	},
	get timezone() {
		return setting("timezone");
	},
	get language() {
		return setting("language");
	},
	get datepickerOptions() {
		return setting("datepickerOptions");
	},
	get timepickerOptions() {
		return setting("timepickerOptions");
	}
};
/**
* Connect Plugin Kit to Craft 6's control panel, which has no functions on `window.Craft`.
*
* Call this before rendering anything, in every script that uses Plugin Kit.
*/
var installCraftHost = () => {
	setCraftHost(craftHost);
	setHostBridge({
		request: craftHost.sendActionRequest,
		openElementSelector: (elementType, options) => void createElementSelectorModal(elementType, options),
		formatDate: craftHost.formatDate,
		getLocale: () => craftHost.locale,
		getTimepickerOptions: () => craftHost.timepickerOptions ?? {}
	});
};
//#endregion
//#region src/craft6/show-dialog.ts
/**
* Add a `pk-dialog` made in a script to the page, and return a function that takes it away again.
*
* Taking an open dialog out of the page doesn't move focus back to the control that opened it, so that happens here.
*/
var showDialog = (dialog) => {
	let opener = null;
	queueMicrotask(() => {
		opener = deepActiveElement();
	});
	document.body.append(dialog);
	return () => {
		dialog.remove();
		if (opener?.isConnected) opener.focus({ preventScroll: true });
	};
};
//#endregion
export { installCraftHost, showDialog };

//# sourceMappingURL=index.js.map