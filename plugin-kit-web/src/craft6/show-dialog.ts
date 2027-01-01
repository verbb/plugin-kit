import { deepActiveElement } from '../utils/focus-memory.js';

/**
 * Add a `pk-dialog` made in a script to the page, and return a function that takes it away again.
 *
 * Taking an open dialog out of the page doesn't move focus back to the control that opened it, so that happens here.
 */
export const showDialog = (dialog: HTMLElement): (() => void) => {
    let opener: HTMLElement | null = null;

    // A menu moves focus back to its button straight after the action that opened this dialog.
    queueMicrotask(() => {
        opener = deepActiveElement();
    });

    document.body.append(dialog);

    return () => {
        dialog.remove();

        if (opener?.isConnected) {
            opener.focus({ preventScroll: true });
        }
    };
};
