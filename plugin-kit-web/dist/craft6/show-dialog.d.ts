/**
 * Add a `pk-dialog` made in a script to the page, and return a function that takes it away again.
 *
 * Taking an open dialog out of the page doesn't move focus back to the control that opened it, so that happens here.
 */
export declare const showDialog: (dialog: HTMLElement) => (() => void);
//# sourceMappingURL=show-dialog.d.ts.map