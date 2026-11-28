import { createPkComponent } from "../createPkComponent.js";
import "@verbb/plugin-kit-web/components/code-block.js";
//#region src/components/CodeBlock.ts
/** Vue facade over `<pk-code-block>`. Behavior and styles live in the web component. */
var CodeBlock = createPkComponent({
	name: "PkCodeBlock",
	tagName: "pk-code-block"
});
var PkCodeBlockElement = CodeBlock;
//#endregion
export { CodeBlock, PkCodeBlockElement };

//# sourceMappingURL=CodeBlock.js.map