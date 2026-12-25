import { PkElementSelectItem, PkElementSelectType } from '@verbb/plugin-kit-web/components/element-select.js';
/** Vue facade over `<pk-element-select>`. Behaviour and styles live in the web component. */
export declare const ElementSelect: import('vue').DefineComponent<{}, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
export declare const PkElementSelectElement: import('vue').DefineComponent<{}, () => import('vue').VNode<import('vue').RendererNode, import('vue').RendererElement, {
    [key: string]: any;
}>, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<{}> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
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
//# sourceMappingURL=ElementSelect.d.ts.map