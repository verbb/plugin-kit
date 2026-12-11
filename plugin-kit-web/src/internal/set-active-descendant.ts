const supportsElementReflection: boolean = typeof Element !== 'undefined'
    && 'ariaActiveDescendantElement' in Element.prototype;

/**
 * Point a focused control (a combobox input) at its highlighted option.
 *
 * `aria-activedescendant` ID references can't cross shadow boundaries, so an input
 * inside a component's shadow root can't name a slotted `pk-option` by ID. Element
 * reflection can reference any element in the control's own tree or an enclosing
 * one, which covers both slotted options and rows rendered beside the input.
 */
export function setActiveDescendant(control: HTMLElement | null | undefined, target: HTMLElement | null): void {
    if (!control) {
        return;
    }

    if (supportsElementReflection) {
        if (control.ariaActiveDescendantElement !== target) {
            control.ariaActiveDescendantElement = target;
        }

        return;
    }

    // Engines without element reflection can only resolve an ID in the same tree.
    if (target?.id && target.getRootNode() === control.getRootNode()) {
        control.setAttribute('aria-activedescendant', target.id);
    } else {
        control.removeAttribute('aria-activedescendant');
    }
}
