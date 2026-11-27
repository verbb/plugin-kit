import { createPkComponentFamily } from '../createPkComponent.js';
import '@verbb/plugin-kit-web/components/choice-cards.js';

/** Vue facades over `<pk-choice-cards>` and `<pk-choice-card>`. Behaviour and styles live in the web components. */
const family = createPkComponentFamily({
    ChoiceCards: 'pk-choice-cards',
    ChoiceCard: 'pk-choice-card',
});

export const ChoiceCards = family.ChoiceCards;
export const PkChoiceCardsElement = ChoiceCards;
export const ChoiceCard = family.ChoiceCard;
export const PkChoiceCardElement = ChoiceCard;

export type ChoiceCardsProps = Record<string, unknown>;
export type ChoiceCardProps = Record<string, unknown>;
