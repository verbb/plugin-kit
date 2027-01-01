import { getCraftHost } from '@verbb/plugin-kit-core';
import type {
    HostElementSelectorOptions,
    HostRequestConfig,
    HostRequestMethod,
    PluginKitHostBridge,
} from '@verbb/plugin-kit-core';

type CraftApi = {
    sendActionRequest: <T = unknown>(
        method: HostRequestMethod,
        action: string,
        requestConfig?: HostRequestConfig,
    ) => Promise<T>;
    createElementSelectorModal: (elementType: string, options: HostElementSelectorOptions) => void;
    formatDate: (date: Date) => string;
    timepickerOptions?: Record<string, unknown>;
    locale?: string;
};

declare global {
    interface Window {
        Craft?: CraftApi;
    }
}

const getCraft = (): CraftApi => {
    const craft = getCraftHost();

    if (!craft) {
        throw new Error('Craft host bridge is unavailable because window.Craft is not defined.');
    }

    return craft as CraftApi;
};

/** Wire package host utilities to Craft in the control panel. */
export const createCraftHostBridge = (): Partial<PluginKitHostBridge> => {
    return {
        request: (method, action, requestConfig = {}) => {
            return getCraft().sendActionRequest(method, action, requestConfig);
        },
        openElementSelector: (elementType, options) => {
            return getCraft().createElementSelectorModal(elementType, options);
        },
        formatDate: (date) => {
            return getCraft().formatDate(date);
        },
        getTimepickerOptions: () => {
            return getCraft().timepickerOptions || {};
        },
        getLocale: () => {
            return getCraft().locale || 'en-US';
        },
    };
};
