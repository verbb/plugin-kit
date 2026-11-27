import { choiceCardsPlaygroundMeta, choiceCardsPlaygroundSections } from '../data/meta-choice-cards.js';
import type { PlaygroundSpec } from '../types.js';

export type ChoiceCardsSectionId = keyof typeof choiceCardsPlaygroundSections;

/** Single source of truth for ChoiceCards playground section order and copy. */
export const choiceCardsPlaygroundSpec: PlaygroundSpec = {
    meta: choiceCardsPlaygroundMeta,
    sections: [
        { id: 'stacked', ...choiceCardsPlaygroundSections.stacked },
        { id: 'row', ...choiceCardsPlaygroundSections.row },
        { id: 'joined', ...choiceCardsPlaygroundSections.joined },
        { id: 'mediaAndBadges', ...choiceCardsPlaygroundSections.mediaAndBadges },
        { id: 'compact', ...choiceCardsPlaygroundSections.compact },
        { id: 'multiple', ...choiceCardsPlaygroundSections.multiple },
        { id: 'states', ...choiceCardsPlaygroundSections.states },
    ],
};

export const choiceCardsSectionIds = choiceCardsPlaygroundSpec.sections.map((section) => section.id);
