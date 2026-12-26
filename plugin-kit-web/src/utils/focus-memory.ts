/** The deepest focused element, following focus into each component. */
export const deepActiveElement = (): HTMLElement | null => {
    let active = document.activeElement;

    while (active?.shadowRoot?.activeElement) {
        active = active.shadowRoot.activeElement;
    }

    return active instanceof HTMLElement ? active : null;
};

export type FocusMemory = {
    control: HTMLElement;
    /** False once the control's content has changed, which moves its caret too. */
    isCurrent: () => boolean;
    /** Focus the control again with its caret where it was. False when it can't take focus. */
    restore: () => boolean;
};

const contentOf = (control: HTMLElement): string => {
    return control.isContentEditable
        ? `${control.querySelectorAll('*').length}:${control.textContent}`
        : String((control as HTMLInputElement).value ?? '');
};

/** Chrome selects all of a field's text when its component is focused, and Safari moves the caret of editable content to its start. */
const rememberCaret = (control: HTMLElement): (() => void) | null => {
    if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
        const { selectionStart, selectionEnd, selectionDirection } = control;

        // Number, date and other inputs without a caret give null.
        return selectionStart === null
            ? null
            : () => control.setSelectionRange(selectionStart, selectionEnd, selectionDirection ?? undefined);
    }

    const selection = document.getSelection();

    if (!control.isContentEditable || !selection?.anchorNode || !selection.focusNode) {
        return null;
    }

    const { anchorNode, anchorOffset, focusNode, focusOffset } = selection;

    return () => {
        if (control.contains(anchorNode) && control.contains(focusNode)) {
            document.getSelection()?.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
        }
    };
};

/** Remember a focused control and its caret, for something that moves focus away and has to give it back. */
export const rememberFocus = (control: HTMLElement): FocusMemory => {
    const content = contentOf(control);
    const restoreCaret = rememberCaret(control);
    const isCurrent = () => contentOf(control) === content;

    return {
        control,
        isCurrent,
        restore: () => {
            if (!control.isConnected || control === document.body) {
                return false;
            }

            control.focus({ preventScroll: true });

            if (deepActiveElement() !== control) {
                return false;
            }

            if (isCurrent()) {
                restoreCaret?.();
            }

            return true;
        },
    };
};
