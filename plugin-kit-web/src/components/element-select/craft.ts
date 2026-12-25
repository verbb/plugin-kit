/**
 * Craft and Garnish ship no types, and their classes are extended at runtime. Everything taken from them passes
 * through this alias, so the rest of the component can stay typed.
 */
export type Native = any;

type CraftWindow = Window & { Craft?: Native; Garnish?: Native; jQuery?: Native };

/** Craft's control panel scripts, or null on a page that doesn't have them. */
export function getCraftCp(): { Craft: Native; Garnish: Native; $: Native } | null {
    const { Craft, Garnish, jQuery } = window as CraftWindow;

    return Craft?.BaseElementSelectorModal && Garnish && jQuery ? { Craft, Garnish, $: jQuery } : null;
}

/** Craft's control panel scripts, for code that only runs once they're known to be there. */
export function requireCraftCp(): { Craft: Native; Garnish: Native; $: Native } {
    const cp = getCraftCp();

    if (!cp) {
        throw new Error('Element selection needs Craft’s control panel scripts, which aren’t on this page.');
    }

    return cp;
}
