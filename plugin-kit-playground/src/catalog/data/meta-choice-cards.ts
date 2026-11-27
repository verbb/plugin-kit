export const choiceCardsPlaygroundMeta = {
    eyebrow: 'Components',
    title: 'ChoiceCards',
    description: 'Selectable cards with a title, description, media and badge, for one choice or several.',
} as const;

export const choiceCardsPlaygroundSections = {
    stacked: {
        title: 'Stacked',
        description: 'One column with a radio at the start. Arrow keys move the selection.',
    },
    row: {
        title: 'Row of three',
        description: 'Fixed columns drop to one column when the cards would be narrower than the minimum width.',
    },
    joined: {
        title: 'Joined',
        description: 'Shared borders for one column, or one row with as many columns as cards.',
    },
    mediaAndBadges: {
        title: 'Media, badges and no indicator',
        description: 'An auto-filling grid. Without the radio, the ring is the only sign of the selection. The last card is disabled with a reason.',
    },
    compact: {
        title: 'Compact presets',
        description: 'size="sm" for short labels with a hint, many to a row.',
    },
    multiple: {
        title: 'Multiple, media on top',
        description: 'Each card shows a checkbox, here in the corner. Tab moves between cards and Space toggles them.',
    },
    states: {
        title: 'States',
        description: 'Invalid and disabled groups.',
    },
} as const;
