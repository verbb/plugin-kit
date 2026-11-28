import { badgePlaygroundMeta, badgePlaygroundSections } from '../data/meta-badge.js';
import type { PlaygroundSpec } from '../types.js';

export type BadgeSectionId = keyof typeof badgePlaygroundSections;

/** Single source of truth for Badge playground section order and copy. */
export const badgePlaygroundSpec: PlaygroundSpec = {
    meta: badgePlaygroundMeta,
    sections: [
        { id: 'matrix', ...badgePlaygroundSections.matrix },
        { id: 'reference', ...badgePlaygroundSections.reference },
        { id: 'colours', ...badgePlaygroundSections.colours },
        { id: 'interactive', ...badgePlaygroundSections.interactive },
        { id: 'wrapping', ...badgePlaygroundSections.wrapping },
    ],
};

export const badgeSectionIds = badgePlaygroundSpec.sections.map((section) => section.id);
