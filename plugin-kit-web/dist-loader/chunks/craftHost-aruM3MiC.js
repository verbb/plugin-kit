//#region ../plugin-kit-core/dist/host/craftHost.js
var HOST_KEY = Symbol.for("verbb.plugin-kit.craft-host");
/** The host from `setCraftHost()`, or `window.Craft` when there isn't one. */
var getCraftHost = () => {
	const scope = globalThis;
	return scope[HOST_KEY] ?? scope.Craft;
};
//#endregion
export { getCraftHost as t };
