import { createPkComponentFamily } from "../createPkComponent.js";
import "@verbb/plugin-kit-web/components/choice-cards.js";
//#region src/components/ChoiceCards.ts
/** Vue facades over `<pk-choice-cards>` and `<pk-choice-card>`. Behaviour and styles live in the web components. */
var family = createPkComponentFamily({
	ChoiceCards: "pk-choice-cards",
	ChoiceCard: "pk-choice-card"
});
var ChoiceCards = family.ChoiceCards;
var PkChoiceCardsElement = ChoiceCards;
var ChoiceCard = family.ChoiceCard;
var PkChoiceCardElement = ChoiceCard;
//#endregion
export { ChoiceCard, ChoiceCards, PkChoiceCardElement, PkChoiceCardsElement };

//# sourceMappingURL=ChoiceCards.js.map