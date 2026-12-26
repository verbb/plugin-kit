import { PropertyValues } from 'lit';
import { PkFormAssociatedElement } from '../../base/pk-form-associated-element.js';
/** Shared single-line control size scale. */
export type PkColorInputSize = 'xxs' | 'xs' | 'sm' | 'default' | 'lg' | 'xl';
/**
 * Color input — swatch picker + hex text field (Craft ColorInput parity).
 * Form-associated; submits `#rrggbb` or empty string.
 *
 * @csspart swatch - Swatch container
 * @csspart input - Hex text input
 */
export declare class PkColorInput extends PkFormAssociatedElement {
    static styles: import('lit').CSSResult;
    static get validators(): import('../../index.js').PkValidator[];
    assumeInteractionOn: string[];
    size: PkColorInputSize;
    fitCell: boolean;
    readonly: boolean;
    invalid: boolean;
    value: string;
    defaultValue: string;
    ariaLabel: string | null;
    input: HTMLInputElement;
    /** The color picker comes first, so the browser would focus that, and typing would be lost. */
    focus(options?: FocusOptions): void;
    private hexValue;
    connectedCallback(): void;
    protected willUpdate(changed: PropertyValues): void;
    private syncHexFromValue;
    protected get validationTarget(): HTMLElement;
    protected syncFormValue(): void;
    protected resetToDefaultValue(): void;
    protected restoreFormState(state: string | File | FormData | null): void;
    private emitChange;
    /** Stops typing at six digits. A `maxlength` would also cut a pasted `#rrggbb` before its `#` is removed. */
    private handleHexBeforeInput;
    private handleHexInput;
    private handlePickerChange;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-color-input': PkColorInput;
    }
}
//# sourceMappingURL=pk-color-input.d.ts.map