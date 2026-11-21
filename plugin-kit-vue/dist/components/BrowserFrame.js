import { createPkComponent } from "../createPkComponent.js";
import "@verbb/plugin-kit-web/components/browser-frame.js";
//#region src/components/BrowserFrame.ts
/** Vue facade over `<pk-browser-frame>`. Behaviour and styles live in the web component. */
var BrowserFrame = createPkComponent({
	name: "PkBrowserFrame",
	tagName: "pk-browser-frame"
});
var PkBrowserFrameElement = BrowserFrame;
//#endregion
export { BrowserFrame, PkBrowserFrameElement };

//# sourceMappingURL=BrowserFrame.js.map