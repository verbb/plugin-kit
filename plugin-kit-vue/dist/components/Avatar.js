import { createPkComponent } from "../createPkComponent.js";
import "@verbb/plugin-kit-web/components/avatar.js";
//#region src/components/Avatar.ts
/** Vue facade over `<pk-avatar>`. Behavior and styles live in the web component. */
var Avatar = createPkComponent({
	name: "PkAvatar",
	tagName: "pk-avatar"
});
var PkAvatarElement = Avatar;
//#endregion
export { Avatar, PkAvatarElement };

//# sourceMappingURL=Avatar.js.map