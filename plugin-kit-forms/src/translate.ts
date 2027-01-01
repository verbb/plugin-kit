import { getCraftHost } from '@verbb/plugin-kit-core/host';

export type TranslateParams = Record<string, string>;

let translationCategory = 'plugin-handle';
let translateFn: ((category: string, message: string, params?: TranslateParams) => string) | undefined;

export const setTranslationCategory = (category: string): void => {
    translationCategory = category.trim() || 'plugin-handle';
};

export const setTranslateFunction = (fn?: (category: string, message: string, params?: TranslateParams) => string): void => {
    translateFn = fn;
};

export const translate = (message: string, params?: TranslateParams): string => {
    if (translateFn) {
        return translateFn(translationCategory, message, params);
    }

    return getCraftHost()?.t?.(translationCategory, message, params) ?? message;
};
