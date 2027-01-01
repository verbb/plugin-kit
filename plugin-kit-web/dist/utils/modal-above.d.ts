/**
 * Whether an event belongs to a modal `<dialog>` above `host`, such as Craft 6's element picker.
 *
 * Everything below the top modal is inert, so a modal that an event comes from is above `host`, unless `host` is in it.
 */
export declare const isFromModalAbove: (event: Event, host: Node) => boolean;
//# sourceMappingURL=modal-above.d.ts.map