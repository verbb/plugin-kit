import { createPkComponent } from "../createPkComponent.js";
import "@verbb/plugin-kit-web/components/badge.js";
//#region src/components/Badge.ts
/** Vue facade over `<pk-badge>`. Behavior and styles live in the web component. */
var Badge = createPkComponent({
	name: "PkBadge",
	tagName: "pk-badge"
});
var PkBadgeElement = Badge;
//#endregion
export { Badge, PkBadgeElement };

//# sourceMappingURL=Badge.js.map