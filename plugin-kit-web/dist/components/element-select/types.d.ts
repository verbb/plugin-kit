/** An element type that can be picked from, and what to limit it to. */
export type PkElementSelectType = {
    /** The element class, such as `craft\elements\Entry`. */
    type: string;
    /** Shown in the picker's type menu. Craft's own plural name for the type is used without one. */
    label?: string;
    /** Source keys to offer, such as `section:…`. Every source the user can see is offered without them. */
    sources?: string[] | null;
    /** Element query criteria, applied to every source. */
    criteria?: Record<string, unknown> | null;
    /** Element condition config, applied to every source. */
    condition?: Record<string, unknown> | null;
};
/** A chosen element. The type is needed to show it, since an ID alone doesn't say what it is. */
export type PkElementSelectItem = {
    id: number;
    type: string;
    siteId?: number | null;
};
//# sourceMappingURL=types.d.ts.map