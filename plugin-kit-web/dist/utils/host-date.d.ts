/** Locale chain aligned with React `hostGetLocale` / Craft CP. */
export declare function resolveHostLocale(): string;
/**
 * Display date in the host locale — mirrors React `hostFormatDate` → `Craft.formatDate`.
 * Falls back to numeric `Intl` when Craft is unavailable (e.g. playground).
 */
export declare function formatHostDate(date: Date, locale?: string): string;
/**
 * How a control panel date reads, matching Verbb Base's PHP `Dates` helper:
 * - `list`, for tables: the time today, “Yesterday”, the weekday within a week, then the short date, as Craft's date
 *   columns show them.
 * - `elapsed`, for activity and “last checked” lines: “24 minutes ago”, “Yesterday”, “4 days ago”, then the short date.
 * - `full`, for details and titles: the short date and time with the time zone.
 * - `day`, where the time means nothing: the short date.
 */
export type HostDateStyle = 'list' | 'elapsed' | 'full' | 'day';
export type HostDateText = {
    /** The visible text in the requested style. */
    text: string;
    /** The full date and time with its zone, for a `title`. */
    title: string;
    /** The ISO 8601 value for a `datetime` attribute. */
    datetime: string;
};
/** Converts a date, ISO string or Unix timestamp in seconds. A string without a zone is read as UTC, as Craft stores it. */
export declare function toHostDate(value: unknown): Date | null;
/** Formats a clock time with a PHP time format, such as Craft's `g:i A` or `H:i`. */
export declare function formatPhpTime(format: string, parts: {
    hour: number;
    minute: number;
    second?: number;
}, lang?: {
    AM?: string;
    PM?: string;
    am?: string;
    pm?: string;
}): string;
/**
 * Formats a control panel date the way Craft does, in Craft's time zone and the user's short date and time formats.
 * Outside Craft it falls back to the browser's language and zone. Prefer dates formatted in PHP by Verbb Base's
 * `Dates` helper, and use this for values that only exist in the browser. The time zone abbreviation comes from the
 * browser, so it can read “GMT+11” where Craft says “AEDT”.
 */
export declare function formatHostDateTime(value: unknown, style?: HostDateStyle, now?: Date): HostDateText | null;
//# sourceMappingURL=host-date.d.ts.map