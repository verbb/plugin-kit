//#region src/events/pk-copy.ts
/** Emitted when copy-button successfully copies text. */
var PkCopyEvent = class extends Event {
	constructor(value) {
		super("pk-copy", {
			bubbles: true,
			cancelable: false,
			composed: true
		});
		this.detail = { value };
	}
};
/** Emitted when copy-button fails to copy text. */
var PkCopyErrorEvent = class extends Event {
	constructor() {
		super("pk-copy-error", {
			bubbles: true,
			cancelable: false,
			composed: true
		});
	}
};
//#endregion
//#region src/utils/copy-to-clipboard.ts
/** Writes text to the clipboard — requires a secure context in most browsers. */
async function copyToClipboard(value) {
	await navigator.clipboard.writeText(value);
}
/** Resolves the string to copy from a `from` selector (from selector). */
function resolveCopyValue(root, from, fallbackValue) {
	if (!from) return fallbackValue || null;
	const isProperty = from.includes(".");
	const isAttribute = from.includes("[") && from.includes("]");
	let id = from;
	let field = "";
	if (isProperty) [id, field] = from.trim().split(".");
	else if (isAttribute) [id, field] = from.trim().replace(/\]$/, "").split("[");
	const target = "getElementById" in root ? root.getElementById(id) : null;
	if (!target) return null;
	if (isAttribute) return target.getAttribute(field) ?? "";
	if (isProperty) {
		const propertyValue = target[field];
		return propertyValue == null ? "" : String(propertyValue);
	}
	return target.textContent ?? "";
}
//#endregion
export { PkCopyEvent as i, resolveCopyValue as n, PkCopyErrorEvent as r, copyToClipboard as t };

//# sourceMappingURL=copy-to-clipboard-DcfZMZb-.js.map