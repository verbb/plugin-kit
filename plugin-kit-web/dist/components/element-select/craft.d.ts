/**
 * Craft and Garnish ship no types, and their classes are extended at runtime. Everything taken from them passes
 * through this alias, so the rest of the component can stay typed.
 */
export type Native = any;
/** Craft's control panel scripts, or null on a page that doesn't have them. */
export declare function getCraftCp(): {
    Craft: Native;
    Garnish: Native;
    $: Native;
} | null;
/** Craft's control panel scripts, for code that only runs once they're known to be there. */
export declare function requireCraftCp(): {
    Craft: Native;
    Garnish: Native;
    $: Native;
};
//# sourceMappingURL=craft.d.ts.map