/** The parts of Craft's shared control panel modules used here. Craft supplies both modules to the page itself. */
declare module '@craftcms/cp' {
    export const actionClient: { request: (config: Record<string, unknown>) => Promise<unknown> };
    export const asciiString: (value: string) => string;
    export const cpConfig: () => { get: (name: string) => unknown };
    export const createElementSelectorModal: (elementType: string, settings: object) => Promise<unknown>;
    export const escapeHtml: (value: string) => string;
    export const formattingLocale: () => string;
    export const t: (message: string, params?: Record<string, unknown>, category?: string) => string;
}

declare module '@craftcms/garnish' {
    export const Garnish: unknown;
}
