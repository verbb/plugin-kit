import { createPluginKitComponent } from "../utils/create-plugin-kit-component.js";
import { trueBooleanProps } from "../utils/lit-react-booleans.js";
import React, { forwardRef, useCallback } from "react";
import { jsx } from "react/jsx-runtime";
import { PkElementSelect } from "@verbb/plugin-kit-web/components/element-select/pk-element-select.js";
import { createElementSelectorModal } from "@verbb/plugin-kit-web/components/element-select.js";
//#region src/components/ElementSelect.tsx
var PkElementSelectElement = createPluginKitComponent({
	tagName: "pk-element-select",
	elementClass: PkElementSelect,
	react: React,
	events: {
		onPkChange: "pk-change",
		onNativeChange: "change"
	}
});
/** React facade over `<pk-element-select>`. Behaviour and styles live in the web component. */
var ElementSelect = forwardRef(function ElementSelect({ disabled, sortable, onChange, onPkChange, ...rest }, ref) {
	const handlePkChange = useCallback((event) => {
		onPkChange?.(event);
		onChange?.(event.detail.value);
	}, [onChange, onPkChange]);
	return /* @__PURE__ */ jsx(PkElementSelectElement, {
		ref,
		...rest,
		...trueBooleanProps(["disabled", "sortable"], {
			disabled,
			sortable
		}),
		...onChange || onPkChange ? { onPkChange: handlePkChange } : {}
	});
});
ElementSelect.displayName = "ElementSelect";
//#endregion
export { ElementSelect, PkElementSelectElement, createElementSelectorModal };

//# sourceMappingURL=ElementSelect.js.map