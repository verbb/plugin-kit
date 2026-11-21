import { createPluginKitComponent } from "../utils/create-plugin-kit-component.js";
import React from "react";
import { PkBrowserFrame } from "@verbb/plugin-kit-web/components/browser-frame/pk-browser-frame.js";
//#region src/components/BrowserFrame.tsx
/** React facade over `<pk-browser-frame>`. Behaviour and styles live in the web component. */
var PkBrowserFrameElement = createPluginKitComponent({
	tagName: "pk-browser-frame",
	elementClass: PkBrowserFrame,
	react: React,
	events: {
		onPkChange: "pk-change",
		onPkRefresh: "pk-refresh",
		onLoad: "load"
	}
});
var BrowserFrame = PkBrowserFrameElement;
//#endregion
export { BrowserFrame, PkBrowserFrameElement };

//# sourceMappingURL=BrowserFrame.js.map