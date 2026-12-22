import { createPluginKitComponent } from "../utils/create-plugin-kit-component.js";
import React from "react";
import { PkAvatar } from "@verbb/plugin-kit-web/components/avatar/pk-avatar.js";
//#region src/components/Avatar.tsx
/** React facade over `<pk-avatar>`. Behavior and styles live in the web component. */
var PkAvatarElement = createPluginKitComponent({
	tagName: "pk-avatar",
	elementClass: PkAvatar,
	react: React
});
var Avatar = PkAvatarElement;
//#endregion
export { Avatar, PkAvatarElement };

//# sourceMappingURL=Avatar.js.map