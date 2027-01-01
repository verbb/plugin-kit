import type { HostElementSelectorOptions, HostRequestConfig, HostRequestMethod } from './hostBridge';

/** The parts of Craft's control panel that Plugin Kit uses. */
export type CraftHost = {
    t?: (category: string, message: string, params?: Record<string, unknown>) => string;
    sendActionRequest?: <T = unknown>(method: HostRequestMethod, action: string, config?: HostRequestConfig) => Promise<T>;
    createElementSelectorModal?: (elementType: string, options: HostElementSelectorOptions) => unknown;
    formatDate?: (date: Date) => string;
    asciiString?: (value: string) => string;
    escapeHtml?: (value: string) => string;
    /**
     * Put an open dialog on top of Craft's keyboard layers, and return a function that takes it off again. Only a
     * host from `setCraftHost()` has this.
     */
    addDialogLayer?: (dialog: HTMLElement) => () => void;
    csrfTokenName?: string;
    locale?: string;
    timezone?: string;
    language?: string;
    datepickerOptions?: { dateFormat?: string; dayNames?: string[] };
    timepickerOptions?: {
        timeFormat?: string;
        lang?: { AM?: string; PM?: string; am?: string; pm?: string };
        [key: string]: unknown;
    };
};

const HOST_KEY = Symbol.for('verbb.plugin-kit.craft-host');

type CraftHostGlobal = typeof globalThis & { [HOST_KEY]?: CraftHost; Craft?: CraftHost };

/**
 * Supply Craft's control panel to every copy of Plugin Kit on the page, for a page where `window.Craft` has no functions.
 *
 * A plugin's interface can use components that another plugin registered first, so this can't be kept in one plugin's own
 * bundle. Later calls only add what earlier ones left out.
 */
export const setCraftHost = (host: CraftHost): void => {
    const shared = ((globalThis as CraftHostGlobal)[HOST_KEY] ??= {});

    // Descriptors keep a getter as a getter, so Craft's settings are read when they're needed.
    for (const [name, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(host))) {
        if (!(name in shared)) {
            Object.defineProperty(shared, name, descriptor);
        }
    }
};

/** The host from `setCraftHost()`, or `window.Craft` when there isn't one. */
export const getCraftHost = (): CraftHost | undefined => {
    const scope = globalThis as CraftHostGlobal;

    return scope[HOST_KEY] ?? scope.Craft;
};
