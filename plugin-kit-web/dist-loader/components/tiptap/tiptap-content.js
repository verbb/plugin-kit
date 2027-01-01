import { _ as i, g as b, l as n, s as e, u as customElement } from "../../chunks/lit-CF2z8Mxl.js";
import { c as __decorate, l as PkElement } from "../../chunks/pk-base-BcA0-_NA.js";
import { A as Editor } from "../../chunks/tiptap-8eb-VekZ.js";
import { a as refreshVariableTagPresentation, i as createVariableTagDomNodeView, s as createTiptapExtensions, t as tiptapContentProseMirrorStyles } from "../../chunks/tiptap.styles-Bc72ruRZ.js";
import { r as valueToContent } from "../../chunks/editor-CS16rBkM.js";
//#region src/components/tiptap/pk-tiptap-content.styles.ts
var pkTiptapContentStyles = i`
    @layer pk-component {
        :host {
            display: block;
            width: 100%;
            /* Inherit light-DOM color/size (warning banners, badges). Tokens override when set. */
            color: var(--pk-tiptap-content-color, inherit);
            font-family: var(--pk-font-family);
            font-size: var(--pk-tiptap-content-font-size, inherit);
            line-height: var(--pk-tiptap-content-line-height, 1.4);
        }
    }
`;
//#endregion
//#region src/components/tiptap/pk-tiptap-content.ts
function serializeContent(doc) {
	if (!doc) return "[]";
	if (Array.isArray(doc.content)) return JSON.stringify(doc.content);
	return JSON.stringify(doc);
}
var PkTiptapContent = class PkTiptapContent extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.editor = null;
		this.value = "";
		this.variableTransformerRegistry = {};
		this.variableTransformerLabel = null;
	}
	static {
		this.styles = [pkTiptapContentStyles, tiptapContentProseMirrorStyles];
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.hasUpdated) this.mountEditor();
	}
	disconnectedCallback() {
		this.editor?.destroy();
		this.editor = null;
		super.disconnectedCallback();
	}
	updated(changed) {
		if (changed.has("variableTransformerRegistry") || changed.has("variableTransformerLabel")) refreshVariableTagPresentation(this);
		if (changed.has("value") && this.editor) this.syncContent();
		super.updated(changed);
	}
	firstUpdated() {
		this.mountEditor();
	}
	mountEditor() {
		this.editor = new Editor({
			element: this.editorMount,
			extensions: createTiptapExtensions({
				variableTagNodeView: createVariableTagDomNodeView(),
				surface: "content"
			}),
			content: valueToContent(this.value),
			editable: false
		});
	}
	syncContent() {
		if (!this.editor) return;
		const doc = valueToContent(this.value) ?? {
			type: "doc",
			content: []
		};
		if (serializeContent(valueToContent(this.value)) === serializeContent(this.editor.getJSON())) return;
		this.editor.commands.setContent(doc);
	}
	render() {
		return b`<div class="editor-mount" part="content"></div>`;
	}
};
__decorate([e(".editor-mount")], PkTiptapContent.prototype, "editorMount", void 0);
__decorate([n({ attribute: "value" })], PkTiptapContent.prototype, "value", void 0);
__decorate([n({ attribute: false })], PkTiptapContent.prototype, "variableTransformerRegistry", void 0);
__decorate([n({ attribute: false })], PkTiptapContent.prototype, "variableTransformerLabel", void 0);
PkTiptapContent = __decorate([customElement("pk-tiptap-content")], PkTiptapContent);
//#endregion
export { PkTiptapContent };
