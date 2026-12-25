import { createPkComponent } from '../createPkComponent.js';
import '@verbb/plugin-kit-web/components/element-select.js';
import type { PkElementSelectItem, PkElementSelectType } from '@verbb/plugin-kit-web/components/element-select.js';

/** Vue facade over `<pk-element-select>`. Behaviour and styles live in the web component. */
export const ElementSelect = createPkComponent({
    name: 'PkElementSelect',
    tagName: 'pk-element-select',
});

export const PkElementSelectElement = ElementSelect;

export type ElementSelectProps = {
    elementTypes?: PkElementSelectType[];
    value?: PkElementSelectItem[];
    name?: string;
    limit?: number | null;
    selectionLabel?: string;
    sortable?: boolean;
    disabled?: boolean;
    disabledElementIds?: number[];
    storageKey?: string;
    modalSettings?: Record<string, unknown>;
} & Record<string, unknown>;

export { createElementSelectorModal, type ElementSelectorSettings } from '@verbb/plugin-kit-web/components/element-select.js';
export type { PkElementSelectItem, PkElementSelectType };
