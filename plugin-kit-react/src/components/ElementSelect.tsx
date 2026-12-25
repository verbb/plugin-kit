import React, { forwardRef, useCallback } from 'react';
import {
    PkElementSelect,
    type PkElementSelectItem,
    type PkElementSelectType,
} from '@verbb/plugin-kit-web/components/element-select/pk-element-select.js';

import { createPluginKitComponent } from '../utils/create-plugin-kit-component.js';
import { trueBooleanProps } from '../utils/lit-react-booleans.js';

const PkElementSelectElement = createPluginKitComponent({
    tagName: 'pk-element-select',
    elementClass: PkElementSelect,
    react: React,
    events: {
        onPkChange: 'pk-change',
        onNativeChange: 'change',
    },
});

type PkElementSelectElementProps = React.ComponentProps<typeof PkElementSelectElement>;

export type ElementSelectProps = Omit<PkElementSelectElementProps, 'onChange'> & {
    /** Called with the chosen elements when they change. */
    onChange?: (value: PkElementSelectItem[]) => void;
};

/** React facade over `<pk-element-select>`. Behaviour and styles live in the web component. */
export const ElementSelect = forwardRef<PkElementSelect, ElementSelectProps>(
    function ElementSelect({ disabled, sortable, onChange, onPkChange, ...rest }, ref) {
        const handlePkChange = useCallback(
            (event: Event) => {
                onPkChange?.(event as Parameters<NonNullable<PkElementSelectElementProps['onPkChange']>>[0]);
                onChange?.((event as CustomEvent<{ value: PkElementSelectItem[] }>).detail.value);
            },
            [onChange, onPkChange],
        );

        return (
            <PkElementSelectElement
                ref={ref}
                {...rest}
                {...trueBooleanProps(['disabled', 'sortable'], { disabled, sortable })}
                {...(onChange || onPkChange ? { onPkChange: handlePkChange } : {})}
            />
        );
    },
);

ElementSelect.displayName = 'ElementSelect';

export { PkElementSelectElement };
export { createElementSelectorModal, type ElementSelectorSettings } from '@verbb/plugin-kit-web/components/element-select.js';
export type { PkElementSelectItem, PkElementSelectType };
