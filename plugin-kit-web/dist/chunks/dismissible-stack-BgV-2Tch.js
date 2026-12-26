//#region src/a11y/dismissible-stack.ts
/**
* Dismissible stack — adapted from  internal/dismissible-stack.ts.
* Ensures only the topmost overlay handles Escape.
*
* Several plugins on a page each bring their own copy of this module, and a dialog from one can hold a menu
* from another. `globalThis` gives every copy the same stack.
*/
var STACK_KEY = "__PK_DISMISSIBLE_STACK__";
var dismissibleStack = globalThis[STACK_KEY] ??= [];
/** Drops elements that were removed from the page as they opened, which would block everything below them. */
function dropRemovedElements() {
	for (let index = dismissibleStack.length - 1; index >= 0; index -= 1) {
		const key = dismissibleStack[index];
		if (key instanceof Node && !key.isConnected) dismissibleStack.splice(index, 1);
	}
}
function registerDismissible(key) {
	unregisterDismissible(key);
	dismissibleStack.push(key);
}
function unregisterDismissible(key) {
	for (let index = dismissibleStack.length - 1; index >= 0; index -= 1) if (dismissibleStack[index] === key) {
		dismissibleStack.splice(index, 1);
		break;
	}
}
function isTopDismissible(key) {
	return getTopDismissible() === key;
}
/** The topmost open overlay. */
function getTopDismissible() {
	dropRemovedElements();
	return dismissibleStack[dismissibleStack.length - 1];
}
/** Overlays registered after `key`, bottom → top. Empty when `key` is not on the stack. */
function getDismissiblesAbove(key) {
	const index = dismissibleStack.lastIndexOf(key);
	return index === -1 ? [] : dismissibleStack.slice(index + 1);
}
/** Dev/diagnostic — ordered stack of dismissible overlay hosts (bottom → top). */
function getDismissibleStackSnapshot() {
	return dismissibleStack.map((key) => {
		if (key instanceof HTMLElement) {
			const id = key.id ? `#${key.id}` : "";
			return `<${key.localName}${id}>`;
		}
		return key.constructor?.name ?? "object";
	});
}
//#endregion
export { registerDismissible as a, isTopDismissible as i, getDismissiblesAbove as n, unregisterDismissible as o, getTopDismissible as r, getDismissibleStackSnapshot as t };

//# sourceMappingURL=dismissible-stack-BgV-2Tch.js.map