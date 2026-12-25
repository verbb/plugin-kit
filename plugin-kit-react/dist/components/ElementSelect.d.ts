import { default as React } from 'react';
import { PkElementSelect, PkElementSelectItem, PkElementSelectType } from '@verbb/plugin-kit-web/components/element-select/pk-element-select.js';
declare const PkElementSelectElement: import('@lit/react').ReactWebComponent<PkElementSelect, {
    onPkChange: string;
    onNativeChange: string;
}>;
type PkElementSelectElementProps = React.ComponentProps<typeof PkElementSelectElement>;
export type ElementSelectProps = Omit<PkElementSelectElementProps, 'onChange'> & {
    /** Called with the chosen elements when they change. */
    onChange?: (value: PkElementSelectItem[]) => void;
};
/** React facade over `<pk-element-select>`. Behaviour and styles live in the web component. */
export declare const ElementSelect: React.ForwardRefExoticComponent<Omit<ElementSelectProps, "ref"> & React.RefAttributes<PkElementSelect>>;
export { PkElementSelectElement };
export { createElementSelectorModal, type ElementSelectorSettings } from '@verbb/plugin-kit-web/components/element-select.js';
export type { PkElementSelectItem, PkElementSelectType };
//# sourceMappingURL=ElementSelect.d.ts.map