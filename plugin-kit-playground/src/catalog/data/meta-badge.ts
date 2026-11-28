export const badgePlaygroundMeta = {
    eyebrow: 'Components',
    title: 'Badge',
    description: 'A short tinted label with a status dot, an icon or no marker, as a capsule or with small rounded corners.',
} as const;

export const badgePlaygroundSections = {
    matrix: {
        title: 'Markers and shapes',
        description: 'Every marker in both shapes, in Craft\'s main status colours.',
    },
    reference: {
        title: 'Craft status labels',
        description: 'Uppercase dot badges beside sentence-case icon badges, as on an index list.',
    },
    colours: {
        title: 'Colours',
        description: 'Every named colour with a dot, and the semantic statuses shared with Status.',
    },
    interactive: {
        title: 'Links and buttons',
        description: 'href renders a link and button renders a button. Both have a hover tint and a focus ring.',
    },
    wrapping: {
        title: 'Long labels',
        description: 'A wrapped label keeps the marker on its first line.',
    },
} as const;
