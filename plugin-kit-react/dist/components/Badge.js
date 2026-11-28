import { createPluginKitComponent } from "../utils/create-plugin-kit-component.js";
import React from "react";
import { PkBadge } from "@verbb/plugin-kit-web/components/badge/pk-badge.js";
//#region src/components/Badge.tsx
/** React facade over `<pk-badge>`. Behavior and styles live in the web component. */
var PkBadgeElement = createPluginKitComponent({
	tagName: "pk-badge",
	elementClass: PkBadge,
	react: React
});
var Badge = PkBadgeElement;
//#endregion
export { Badge, PkBadgeElement };

//# sourceMappingURL=Badge.js.map