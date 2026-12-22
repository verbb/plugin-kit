import { avatarPlaygroundMeta, avatarPlaygroundSections } from '../data/meta-avatar.js';
import type { PlaygroundSpec } from '../types.js';

export type AvatarSectionId = keyof typeof avatarPlaygroundSections;

/** Single source of truth for Avatar playground section order and copy. */
export const avatarPlaygroundSpec: PlaygroundSpec = {
    meta: avatarPlaygroundMeta,
    sections: [
        { id: 'styles', ...avatarPlaygroundSections.styles },
        { id: 'sizes', ...avatarPlaygroundSections.sizes },
        { id: 'colours', ...avatarPlaygroundSections.colours },
        { id: 'names', ...avatarPlaygroundSections.names },
    ],
};

export const avatarSectionIds = avatarPlaygroundSpec.sections.map((section) => section.id);
