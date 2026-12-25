import { Native } from './craft.js';
import { PkElementSelectType } from './types.js';
/**
 * Settings for the picker. These and any other setting of `Craft.BaseElementSelectorModal` are passed on to Craft.
 * `sources`, `criteria` and `condition` belong to each element type instead.
 */
export type ElementSelectorSettings = {
    multiSelect?: boolean;
    /** Remembers the last element type, and each type's last source, in the browser. */
    storageKey?: string | null;
    disabledElementIds?: number[];
    /** Craft's element info for each pick, with its `elementType` added. */
    onSelect?: (elements: Native[]) => void;
    [setting: string]: unknown;
};
/** Craft's name for an element type, such as “Entries”. */
export declare function elementTypeLabel({ type, label }: PkElementSelectType, Craft: Native): string;
/**
 * Open Craft's element selector with a menu for switching between element types. Picks last while someone moves
 * between types, and are handed over together. With one type, this is Craft's own modal.
 *
 * Returns the modal, which stays in the page once hidden so it can be shown again. Call `destroy()` when it's no
 * longer needed.
 */
export declare function createElementSelectorModal(elementTypes: PkElementSelectType[], settings?: ElementSelectorSettings): Native;
//# sourceMappingURL=element-selector-modal.d.ts.map