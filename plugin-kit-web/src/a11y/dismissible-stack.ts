/**
 * Dismissible stack — adapted from  internal/dismissible-stack.ts.
 * Ensures only the topmost overlay handles Escape.
 *
 * Several plugins on a page each bring their own copy of this module, and a dialog from one can hold a menu
 * from another. `globalThis` gives every copy the same stack.
 */
const STACK_KEY = '__PK_DISMISSIBLE_STACK__';

type DismissibleStackGlobal = typeof globalThis & { [STACK_KEY]?: object[] };

const dismissibleStack: object[] = ((globalThis as DismissibleStackGlobal)[STACK_KEY] ??= []);

/** Drops elements that were removed from the page as they opened, which would block everything below them. */
function dropRemovedElements(): void {
    for (let index = dismissibleStack.length - 1; index >= 0; index -= 1) {
        const key = dismissibleStack[index];

        if (key instanceof Node && !key.isConnected) {
            dismissibleStack.splice(index, 1);
        }
    }
}

export function registerDismissible(key: object): void {
    // A menu that was kept open by cancelling `pk-hide` registers again.
    unregisterDismissible(key);
    dismissibleStack.push(key);
}

export function unregisterDismissible(key: object): void {
    for (let index = dismissibleStack.length - 1; index >= 0; index -= 1) {
        if (dismissibleStack[index] === key) {
            dismissibleStack.splice(index, 1);
            break;
        }
    }
}

export function isTopDismissible(key: object): boolean {
    return getTopDismissible() === key;
}

/** The topmost open overlay. */
export function getTopDismissible(): object | undefined {
    dropRemovedElements();

    return dismissibleStack[dismissibleStack.length - 1];
}

/** Overlays registered after `key`, bottom → top. Empty when `key` is not on the stack. */
export function getDismissiblesAbove(key: object): object[] {
    const index = dismissibleStack.lastIndexOf(key);

    return index === -1 ? [] : dismissibleStack.slice(index + 1);
}

/** Dev/diagnostic — ordered stack of dismissible overlay hosts (bottom → top). */
export function getDismissibleStackSnapshot(): string[] {
    return dismissibleStack.map((key) => {
        if (key instanceof HTMLElement) {
            const id = key.id ? `#${key.id}` : '';
            return `<${key.localName}${id}>`;
        }

        return key.constructor?.name ?? 'object';
    });
}
