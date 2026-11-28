import { codeBlockPlaygroundMeta, codeBlockPlaygroundSections } from '../data/meta-code-block.js';
import type { PlaygroundSpec } from '../types.js';

export type CodeBlockSectionId = keyof typeof codeBlockPlaygroundSections;

/** Single source of truth for CodeBlock playground section order and copy. */
export const codeBlockPlaygroundSpec: PlaygroundSpec = {
    meta: codeBlockPlaygroundMeta,
    sections: [
        { id: 'dark', ...codeBlockPlaygroundSections.dark },
        { id: 'light', ...codeBlockPlaygroundSections.light },
        { id: 'narrow', ...codeBlockPlaygroundSections.narrow },
        { id: 'header', ...codeBlockPlaygroundSections.header },
        { id: 'oneLine', ...codeBlockPlaygroundSections.oneLine },
    ],
};

export const codeBlockSectionIds = codeBlockPlaygroundSpec.sections.map((section) => section.id);
