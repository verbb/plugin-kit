import { createPluginKitComponent } from "../utils/create-plugin-kit-component.js";
import React from "react";
import { PkCodeBlock } from "@verbb/plugin-kit-web/components/code-block/pk-code-block.js";
//#region src/components/CodeBlock.tsx
/** React facade over `<pk-code-block>`. Behavior and styles live in the web component. */
var PkCodeBlockElement = createPluginKitComponent({
	tagName: "pk-code-block",
	elementClass: PkCodeBlock,
	react: React,
	events: {
		onPkCopy: "pk-copy",
		onPkCopyError: "pk-copy-error"
	}
});
var CodeBlock = PkCodeBlockElement;
//#endregion
export { CodeBlock, PkCodeBlockElement };

//# sourceMappingURL=CodeBlock.js.map