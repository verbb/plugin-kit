import {
    actionClient,
    asciiString,
    cpConfig,
    createElementSelectorModal,
    escapeHtml,
    formattingLocale,
    t,
} from '@craftcms/cp';
import { Garnish } from '@craftcms/garnish';
import { setCraftHost, setHostBridge, type CraftHost } from '@verbb/plugin-kit-core/host';

import { formatPickerDate } from './date-format.js';

type LayerManager = {
    layer: number;
    addLayer: (container: HTMLElement) => void;
    getLayerIndex: (container: HTMLElement) => number | undefined;
    removeLayer: (container?: HTMLElement) => void;
};

type GarnishWithLayers = { uiLayerManager?: LayerManager };

/** Craft's Yii adapter loads a second Garnish with its own layers, and a slideout can be on either one. */
const layerManagers = (): LayerManager[] => {
    const adapterGarnish = (window as { Garnish?: GarnishWithLayers }).Garnish;
    const managers = [(Garnish as GarnishWithLayers).uiLayerManager, adapterGarnish?.uiLayerManager];

    return [...new Set(managers)].filter((manager): manager is LayerManager => Boolean(manager));
};

const setting = <T>(name: string): T => cpConfig().get(name) as T;

const craftHost = {
    // Craft takes the category last.
    t: (category, message, params) => t(message, params, category),
    sendActionRequest: <T = unknown>(method: string, action: string, config: object = {}) => {
        return actionClient.request({ method, url: action, ...config }) as Promise<T>;
    },
    createElementSelectorModal,
    formatDate: (date) => {
        const format = setting<CraftHost['datepickerOptions']>('datepickerOptions')?.dateFormat;

        return (format && formatPickerDate(date, format))
            || new Intl.DateTimeFormat(formattingLocale(), { year: 'numeric', month: 'numeric', day: 'numeric' }).format(date);
    },
    asciiString,
    escapeHtml,
    addDialogLayer: (dialog) => {
        const managers = layerManagers();
        managers.forEach((manager) => manager.addLayer(dialog));

        return () => {
            for (const manager of managers) {
                // Slideouts and modals remove whichever layer is on top when they close. If that was this one, theirs is left.
                if (manager.getLayerIndex(dialog)) {
                    manager.removeLayer(dialog);
                } else if (manager.layer > 0) {
                    manager.removeLayer();
                }
            }
        };
    },
    get csrfTokenName() {
        return setting<string>('csrfTokenName');
    },
    get locale() {
        return formattingLocale();
    },
    get timezone() {
        return setting<string>('timezone');
    },
    get language() {
        return setting<string>('language');
    },
    get datepickerOptions() {
        return setting<CraftHost['datepickerOptions']>('datepickerOptions');
    },
    get timepickerOptions() {
        return setting<CraftHost['timepickerOptions']>('timepickerOptions');
    },
} satisfies CraftHost;

/**
 * Connect Plugin Kit to Craft 6's control panel, which has no functions on `window.Craft`.
 *
 * Call this before rendering anything, in every script that uses Plugin Kit.
 */
export const installCraftHost = (): void => {
    setCraftHost(craftHost);
    setHostBridge({
        request: craftHost.sendActionRequest,
        openElementSelector: (elementType, options) => void createElementSelectorModal(elementType, options),
        formatDate: craftHost.formatDate,
        getLocale: () => craftHost.locale,
        getTimepickerOptions: () => craftHost.timepickerOptions ?? {},
    });
};
