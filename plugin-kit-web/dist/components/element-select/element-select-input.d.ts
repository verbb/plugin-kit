import { Native } from './craft.js';
import { PkElementSelectItem } from './types.js';
type RenderedChips = {
    /** In the order asked for. Elements that no longer exist are left out. */
    chips: Native[];
    /** Set up the chips' action menus, once they're in the document. */
    activate: () => Promise<void>;
};
/** Have Craft render chips for elements of any type. */
export declare function renderElementChips(items: PkElementSelectItem[]): Promise<RenderedChips>;
/**
 * Name the element type of the chip in a list item. The name is a style on the list item, because Craft replaces
 * what's in the chip after an edit.
 */
export declare function nameChipType($item: Native, Craft: Native): void;
/** Set up Craft's element select on a container that has its markup. */
export declare function createElementSelectInput(settings: Record<string, unknown>): Native;
export {};
//# sourceMappingURL=element-select-input.d.ts.map