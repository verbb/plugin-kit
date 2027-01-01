//#region src/host/craftHost.ts
var HOST_KEY = Symbol.for("verbb.plugin-kit.craft-host");
/**
* Supply Craft's control panel to every copy of Plugin Kit on the page, for a page where `window.Craft` has no functions.
*
* A plugin's interface can use components that another plugin registered first, so this can't be kept in one plugin's own
* bundle. Later calls only add what earlier ones left out.
*/
var setCraftHost = (host) => {
	const shared = globalThis[HOST_KEY] ??= {};
	for (const [name, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(host))) if (!(name in shared)) Object.defineProperty(shared, name, descriptor);
};
/** The host from `setCraftHost()`, or `window.Craft` when there isn't one. */
var getCraftHost = () => {
	const scope = globalThis;
	return scope[HOST_KEY] ?? scope.Craft;
};
//#endregion
export { getCraftHost, setCraftHost };

//# sourceMappingURL=craftHost.js.map