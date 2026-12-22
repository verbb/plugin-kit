export const avatarPlaygroundMeta = {
    eyebrow: 'Components',
    title: 'Avatar',
    description: 'A person as a photo, filled initials for an account or outlined initials for a guest.',
} as const;

export const avatarPlaygroundSections = {
    styles: {
        title: 'Styles',
        description: 'Photo, filled, outlined, and an icon for something that isn\'t a person.',
    },
    sizes: {
        title: 'Sizes',
        description: 'Every style at 20, 24, 32 and 48px.',
    },
    colours: {
        title: 'Colours',
        description: 'The eight colours, by user ID.',
    },
    names: {
        title: 'Names',
        description: 'Initials from one, two and three words, an email address, other scripts and no name, and a photo that doesn\'t load.',
    },
} as const;
