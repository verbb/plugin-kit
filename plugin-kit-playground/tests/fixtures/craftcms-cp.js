/** Stands in for Craft 6's `@craftcms/cp`, which only its control panel supplies. */
const settings = {
    timezone: 'Australia/Melbourne',
    language: 'de',
    csrfTokenName: '_token',
    datepickerOptions: { dateFormat: 'd/m/yy', dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] },
    timepickerOptions: { timeFormat: 'H:i' },
};

window.craftCalls = [];

export const cpConfig = () => ({ get: (name) => settings[name] });
export const formattingLocale = () => 'en-AU';
export const t = (message, params, category) => `${category}:${message}${params ? JSON.stringify(params) : ''}`;
export const asciiString = (value) => value.normalize('NFD').replace(/[^\x20-\x7e]/g, '');
export const escapeHtml = (value) => value.replaceAll('<', '&lt;');
export const actionClient = { request: async (config) => { window.craftCalls.push(config); return { data: { success: true } }; } };
export const createElementSelectorModal = async (...call) => { window.craftCalls.push(call); };
