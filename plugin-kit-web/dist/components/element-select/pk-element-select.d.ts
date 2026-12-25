import { PropertyValues } from 'lit';
import { PkElement } from '../../base/pk-element.js';
import { PkElementSelectItem, PkElementSelectType } from './types.js';
export type { PkElementSelectItem, PkElementSelectType };
/**
 * Craft's element select, for elements of one or several types. The chosen elements are Craft's own chips, with
 * their edit, replace and remove actions, and the button opens Craft's element selector with a menu for switching
 * type.
 *
 * It needs Craft's control panel scripts, and renders into the page rather than a shadow root so that Craft's
 * styles reach it.
 *
 * @fires pk-change - The chosen elements changed. `{ value: PkElementSelectItem[] }`
 */
export declare class PkElementSelect extends PkElement {
    /** The element types to pick from, in menu order. As an attribute, a JSON array. */
    elementTypes: PkElementSelectType[];
    /** The chosen elements, in order. As an attribute, a JSON array. */
    value: PkElementSelectItem[];
    /** Submits the chosen element IDs with the surrounding form, as `name[]`. */
    name: string;
    /** The most elements that can be chosen. */
    limit: number | null;
    /** The button's text. Craft's “Choose” is used without one. */
    selectionLabel: string;
    /** Let the chosen elements be dragged into order. */
    sortable: boolean;
    /** Show the chosen elements without letting them be changed. */
    disabled: boolean;
    /** Elements that can't be picked, besides the ones already chosen. */
    disabledElementIds: number[];
    /** Remembers the last element type and source in the browser, under this name. */
    storageKey: string;
    /** Further settings for Craft's element selector modal. */
    modalSettings: Record<string, unknown>;
    private input;
    /** The value on screen, or being loaded onto it. */
    private shown;
    /** Chosen elements Craft has no chip for. They stay in the value, so that showing it can't lose them. */
    private missing;
    private loads;
    createRenderRoot(): HTMLElement;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected updated(changed: PropertyValues<this>): void;
    focus(): void;
    render(): import('lit-html').TemplateResult<1>;
    private get content();
    private show;
    private createInput;
    private handleInputChange;
    private clear;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-element-select': PkElementSelect;
    }
}
//# sourceMappingURL=pk-element-select.d.ts.map