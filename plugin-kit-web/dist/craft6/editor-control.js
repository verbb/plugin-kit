import { defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from "vue";
//#region src/craft6/editor-control.ts
/** The name a form would post for a path, such as `fields[specs]`. */
var inputName = ([first, ...rest]) => `${first}${rest.map((segment) => `[${segment}]`).join("")}`;
var HOST_TAG = "pk-editor-control";
var MOVED_EVENT = "pk-editor-control-moved";
/** Vue doesn't say when it moves an element, and only an element of its own is told. */
var ControlHost = class extends HTMLElement {
	constructor(..._args) {
		super(..._args);
		this.wasConnected = false;
	}
	connectedCallback() {
		if (this.wasConnected) this.dispatchEvent(new CustomEvent(MOVED_EVENT));
		this.wasConnected = true;
	}
};
/**
* Turn an editor that isn't made with Vue into a Craft field control.
*
* Craft sends each save's own version of the value back while someone may still be typing. Replacing it then would
* undo or interrupt them, so it waits until they've left the editor, and is forgotten if they make another change.
*/
var defineEditorControl = (mount) => defineComponent({
	props: {
		control: {
			type: Object,
			required: true
		},
		value: {
			type: null,
			default: null
		},
		label: {
			type: String,
			default: null
		},
		editable: {
			type: Boolean,
			default: true
		},
		invalid: {
			type: Boolean,
			default: false
		},
		required: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:value"],
	setup(props, { emit }) {
		if (!customElements.get(HOST_TAG)) customElements.define(HOST_TAG, ControlHost);
		const host = ref(null);
		const error = ref("");
		const isEditable = () => props.editable && props.control.mode === "editable";
		let editor = null;
		let unmounted = false;
		/** The last value this control sent or showed, so it can ignore its own edits coming back. */
		let current = props.value;
		let waiting = false;
		const isBusy = () => Boolean(host.value?.contains(document.activeElement) || editor?.isBusy?.());
		const show = () => {
			if (!editor || props.value === current) {
				waiting = false;
				return;
			}
			waiting = isBusy();
			if (!waiting) {
				current = props.value;
				editor.setValue(current);
			}
		};
		const showIfWaiting = () => {
			if (waiting) setTimeout(show);
		};
		onMounted(async () => {
			const element = document.createElement("div");
			host.value.append(element);
			host.value.addEventListener(MOVED_EVENT, () => editor?.moved?.());
			try {
				const mounted = await mount(element, {
					value: props.value,
					props: props.control.props,
					label: props.label ?? "",
					editable: isEditable(),
					change: (value, kind = "typing") => {
						current = value;
						waiting = false;
						emit("update:value", value, kind);
					}
				});
				if (unmounted) {
					mounted.destroy();
					return;
				}
				editor = mounted;
				editor.setEditable(isEditable());
				show();
				document.addEventListener("focusin", showIfWaiting);
			} catch (exception) {
				console.error(exception);
				error.value = exception instanceof Error ? exception.message : String(exception);
			}
		});
		watch(() => props.value, show);
		watch(isEditable, (editable) => editor?.setEditable(editable));
		onBeforeUnmount(() => {
			unmounted = true;
			document.removeEventListener("focusin", showIfWaiting);
			editor?.destroy();
			editor = null;
		});
		return () => h("div", {
			role: "group",
			"aria-label": props.label ?? void 0,
			"aria-invalid": props.invalid || void 0
		}, [
			h("input", {
				type: "hidden",
				name: inputName(props.control.path),
				value: typeof props.value === "string" ? props.value : JSON.stringify(props.value ?? ""),
				disabled: !isEditable()
			}),
			h(HOST_TAG, {
				ref: host,
				onFocusout: showIfWaiting,
				style: "display: block"
			}),
			error.value ? h("p", { class: "error" }, error.value) : null
		]);
	}
});
//#endregion
export { defineEditorControl };

//# sourceMappingURL=editor-control.js.map