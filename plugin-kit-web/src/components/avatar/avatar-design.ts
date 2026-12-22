/**
 * The avatar's colours and sizes. Verbb Base generates its server-rendered avatar from the published copy of this
 * design (`avatars/avatar.json`), so a person looks the same in a data table as in a Twig template.
 */

/** Sizes in pixels, with the text and icon size each one uses. */
export const avatarSizes = {
    20: { fontSize: 9, iconSize: 12 },
    24: { fontSize: 10, iconSize: 14 },
    32: { fontSize: 12, iconSize: 16 },
    48: { fontSize: 17, iconSize: 24 },
} as const;

export type PkAvatarSize = keyof typeof avatarSizes;

export const defaultAvatarSize: PkAvatarSize = 32;

/**
 * Colours for people with an account, picked by user ID. White text needs a contrast of 4.5:1 on each. Changing
 * their order or number changes everyone's colour.
 */
export const avatarColors = [
    '#3b6ea5',
    '#8a5a2b',
    '#2f7d4f',
    '#8a3f7d',
    '#b0532a',
    '#237a7a',
    '#5a4fa3',
    '#6b7a2a',
] as const;

/** Colours for the styles that don't depend on who the person is. */
export const avatarStyles = {
    filled: { color: '#fff' },
    outlined: { color: 'hsl(209, 14%, 37%)', background: '#fff', border: 'hsl(211, 13%, 65%)' },
    // A step darker than Craft's page background, so the circle shows there as well as on a white pane.
    icon: { color: 'hsl(209, 14%, 37%)', background: 'hsl(212, 30%, 85%)' },
} as const;

/** Which of `avatarColors` a user has, or null when it isn't a user ID. */
export function avatarColorIndex(userId: number | null | undefined): number | null {
    return typeof userId === 'number' && Number.isInteger(userId) && userId > 0 ? userId % avatarColors.length : null;
}

/** The first letters of a name's first two words, in uppercase, or “?” when there's no name. */
export function avatarInitials(name: string | null | undefined): string {
    const words = (name ?? '').trim().split(/\s+/).filter(Boolean).slice(0, 2);

    // Spread by code point, so a letter outside the basic plane isn't cut in half.
    return words.map((word) => ([...word][0] ?? '').toUpperCase()).join('') || '?';
}
