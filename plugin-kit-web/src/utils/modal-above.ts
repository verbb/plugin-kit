/** The next node out from this one as it's displayed, through slots and shadow roots. */
const displayParent = (node: Node): Node | null => {
    return (node instanceof Element && node.assignedSlot) || node.parentNode || (node instanceof ShadowRoot ? node.host : null);
};

const displayPath = (start: Node | null): Node[] => {
    const path: Node[] = [];

    for (let node = start; node; node = displayParent(node)) {
        path.push(node);
    }

    return path;
};

/** The topmost element in the page's top corner, which a modal's backdrop covers. */
const cornerElement = (): Element | null => {
    let element = document.elementFromPoint(0, 0);

    while (element?.shadowRoot) {
        const inner = element.shadowRoot.elementFromPoint(0, 0);

        if (!inner || inner === element) {
            break;
        }

        element = inner;
    }

    return element;
};

/**
 * Whether an event belongs to a modal `<dialog>` above `host`, such as Craft 6's element picker.
 *
 * Everything below the top modal is inert, so a modal that an event comes from is above `host`, unless `host` is in it.
 */
export const isFromModalAbove = (event: Event, host: Node): boolean => {
    const path = event.composedPath() as Node[];
    // A key goes to the body when nothing has focus, such as after a click on a modal's blank space.
    const nodes = path[0] === document.body ? displayPath(cornerElement()) : path;
    const around = new Set(displayPath(host));
    const hostIndex = nodes.indexOf(host);

    return (hostIndex === -1 ? nodes : nodes.slice(0, hostIndex)).some((node) => {
        return node instanceof HTMLDialogElement && node.matches(':modal') && !around.has(node)
            // `host` can be a dialog element's component
            && node.getRootNode() !== (host as Element).shadowRoot;
    });
};
