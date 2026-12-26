/** The deepest focused element, following focus into each component. */
export declare const deepActiveElement: () => HTMLElement | null;
export type FocusMemory = {
    control: HTMLElement;
    /** False once the control's content has changed, which moves its caret too. */
    isCurrent: () => boolean;
    /** Focus the control again with its caret where it was. False when it can't take focus. */
    restore: () => boolean;
};
/** Remember a focused control and its caret, for something that moves focus away and has to give it back. */
export declare const rememberFocus: (control: HTMLElement) => FocusMemory;
//# sourceMappingURL=focus-memory.d.ts.map