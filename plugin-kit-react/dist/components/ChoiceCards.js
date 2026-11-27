import { createPluginKitComponent } from "../utils/create-plugin-kit-component.js";
import { trueBooleanProps } from "../utils/lit-react-booleans.js";
import React, { forwardRef } from "react";
import { jsx } from "react/jsx-runtime";
import { PkChoiceCard } from "@verbb/plugin-kit-web/components/choice-cards/pk-choice-card.js";
import { PkChoiceCards } from "@verbb/plugin-kit-web/components/choice-cards/pk-choice-cards.js";
//#region src/components/ChoiceCards.tsx
var PkChoiceCardsElement = createPluginKitComponent({
	tagName: "pk-choice-cards",
	elementClass: PkChoiceCards,
	react: React,
	events: {
		onPkChange: "pk-change",
		onInput: "input",
		onChange: "change"
	}
});
var PkChoiceCardElement = createPluginKitComponent({
	tagName: "pk-choice-card",
	elementClass: PkChoiceCard,
	react: React
});
/** React facade over `<pk-choice-cards>`. Behaviour and styles live in the web component. */
var ChoiceCards = forwardRef(function ChoiceCards(props, ref) {
	const { disabled, invalid, required, ...rest } = props;
	return /* @__PURE__ */ jsx(PkChoiceCardsElement, {
		ref,
		...rest,
		...trueBooleanProps([
			"disabled",
			"invalid",
			"required"
		], {
			disabled,
			invalid,
			required
		})
	});
});
ChoiceCards.displayName = "ChoiceCards";
/** React facade over `<pk-choice-card>`, used inside `ChoiceCards`. */
var ChoiceCard = forwardRef(function ChoiceCard(props, ref) {
	const { disabled, ...rest } = props;
	return /* @__PURE__ */ jsx(PkChoiceCardElement, {
		ref,
		...rest,
		...trueBooleanProps(["disabled"], { disabled })
	});
});
ChoiceCard.displayName = "ChoiceCard";
//#endregion
export { ChoiceCard, ChoiceCards, PkChoiceCardElement, PkChoiceCardsElement };

//# sourceMappingURL=ChoiceCards.js.map