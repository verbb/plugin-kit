/**
 * The avatar's colours and sizes. Verbb Base generates its server-rendered avatar from the published copy of this
 * design (`avatars/avatar.json`), so a person looks the same in a data table as in a Twig template.
 */
/** Sizes in pixels, with the text and icon size each one uses. */
export declare const avatarSizes: {
    readonly 20: {
        readonly fontSize: 9;
        readonly iconSize: 12;
    };
    readonly 24: {
        readonly fontSize: 10;
        readonly iconSize: 14;
    };
    readonly 32: {
        readonly fontSize: 12;
        readonly iconSize: 16;
    };
    readonly 48: {
        readonly fontSize: 17;
        readonly iconSize: 24;
    };
};
export type PkAvatarSize = keyof typeof avatarSizes;
export declare const defaultAvatarSize: PkAvatarSize;
/**
 * Colours for people with an account, picked by user ID. White text needs a contrast of 4.5:1 on each. Changing
 * their order or number changes everyone's colour.
 */
export declare const avatarColors: readonly ["#3b6ea5", "#8a5a2b", "#2f7d4f", "#8a3f7d", "#b0532a", "#237a7a", "#5a4fa3", "#6b7a2a"];
/** Colours for the styles that don't depend on who the person is. */
export declare const avatarStyles: {
    readonly filled: {
        readonly color: "#fff";
    };
    readonly outlined: {
        readonly color: "hsl(209, 14%, 37%)";
        readonly background: "#fff";
        readonly border: "hsl(211, 13%, 65%)";
    };
    readonly icon: {
        readonly color: "hsl(209, 14%, 37%)";
        readonly background: "hsl(212, 30%, 85%)";
    };
};
/** Which of `avatarColors` a user has, or null when it isn't a user ID. */
export declare function avatarColorIndex(userId: number | null | undefined): number | null;
/** The first letters of a name's first two words, in uppercase, or “?” when there's no name. */
export declare function avatarInitials(name: string | null | undefined): string;
//# sourceMappingURL=avatar-design.d.ts.map