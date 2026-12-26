import { hostDateLabels, type HostDateLabels } from './host-date-labels.js';
import { translatePluginKit } from './translate.js';

type CraftDateApi = {
    formatDate?: (date: Date) => string;
    locale?: string;
};

function getCraft(): CraftDateApi | undefined {
    return (globalThis as typeof globalThis & { Craft?: CraftDateApi }).Craft;
}

/** Locale chain aligned with React `hostGetLocale` / Craft CP. */
export function resolveHostLocale(): string {
    return getCraft()?.locale || document.documentElement.lang || 'en-US';
}

/**
 * Display date in the host locale — mirrors React `hostFormatDate` → `Craft.formatDate`.
 * Falls back to numeric `Intl` when Craft is unavailable (e.g. playground).
 */
export function formatHostDate(date: Date, locale?: string): string {
    const craftFormat = getCraft()?.formatDate;

    if (typeof craftFormat === 'function') {
        try {
            return craftFormat(date);
        } catch {
            // fall through to Intl
        }
    }

    const resolved = locale || resolveHostLocale();

    return new Intl.DateTimeFormat(resolved, {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
    }).format(date);
}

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

type CraftDateHost = CraftDateApi & {
    timezone?: string;
    language?: string;
    datepickerOptions?: { dayNames?: string[] };
    timepickerOptions?: { timeFormat?: string; lang?: { AM?: string; PM?: string; am?: string; pm?: string } };
};

type ZonedParts = { year: number; month: number; day: number; hour: number; minute: number; second: number; weekday: number };

const DAY = 86_400_000;

function getCraftDateHost(): CraftDateHost | undefined {
    return (globalThis as typeof globalThis & { Craft?: CraftDateHost }).Craft;
}

/** Reads a moment's wall-clock fields in a time zone, which `Date` can only do for the browser's own zone. */
function zonedParts(date: Date, timeZone: string | undefined): ZonedParts {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        hourCycle: 'h23',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
    }).formatToParts(date);
    const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((part) => part.type === type)?.value ?? 0);
    const year = get('year');
    const month = get('month');
    const day = get('day');

    return {
        year,
        month,
        day,
        hour: get('hour') % 24,
        minute: get('minute'),
        second: get('second'),
        weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay(),
    };
}

/** A calendar day number in the zone, so day differences ignore daylight saving changes. */
function dayNumber(parts: ZonedParts): number {
    return Date.UTC(parts.year, parts.month - 1, parts.day) / DAY;
}

/** Converts a date, ISO string or Unix timestamp in seconds. A string without a zone is read as UTC, as Craft stores it. */
export function toHostDate(value: unknown): Date | null {
    if (value === null || value === undefined || value === '') return null;
    let date: Date;
    if (value instanceof Date) date = value;
    else if (typeof value === 'number') date = new Date(value * 1000);
    else {
        const text = String(value).trim();
        const zoneless = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(text);
        date = new Date(zoneless ? `${text.replace(' ', 'T')}Z` : text);
    }
    return Number.isFinite(date.getTime()) ? date : null;
}

/** Formats a time with Craft's PHP time format, such as `g:i A` or `H:i`. */
function formatHostTime(parts: ZonedParts, craft: CraftDateHost | undefined, locale: string): string {
    const format = craft?.timepickerOptions?.timeFormat;
    if (!format) {
        return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(
            new Date(Date.UTC(2000, 0, 1, parts.hour, parts.minute)),
        );
    }
    return formatPhpTime(format, parts, craft?.timepickerOptions?.lang);
}

/** Formats a clock time with a PHP time format, such as Craft's `g:i A` or `H:i`. */
export function formatPhpTime(
    format: string,
    parts: { hour: number; minute: number; second?: number },
    lang: { AM?: string; PM?: string; am?: string; pm?: string } = {},
): string {
    const pad = (value: number) => String(value).padStart(2, '0');
    const hour12 = parts.hour % 12 || 12;
    const pm = parts.hour >= 12;
    let output = '';
    for (let i = 0; i < format.length; i++) {
        const char = format[i];
        switch (char) {
            case 'g': output += hour12; break;
            case 'h': output += pad(hour12); break;
            case 'G': output += parts.hour; break;
            case 'H': output += pad(parts.hour); break;
            case 'i': output += pad(parts.minute); break;
            case 's': output += pad(parts.second ?? 0); break;
            case 'A': output += pm ? lang.PM ?? 'PM' : lang.AM ?? 'AM'; break;
            case 'a': output += pm ? lang.pm ?? 'pm' : lang.am ?? 'am'; break;
            case '\\': output += format[++i] ?? ''; break;
            default: output += char;
        }
    }
    return output;
}

/** Formats a short date with Craft's own date format, from the zone's calendar day. */
function formatHostShortDate(parts: ZonedParts, craft: CraftDateHost | undefined, locale: string): string {
    // Noon avoids a browser daylight saving change moving the date Craft.formatDate() reads.
    const local = new Date(parts.year, parts.month - 1, parts.day, 12);
    if (typeof craft?.formatDate === 'function') {
        try {
            return craft.formatDate(local);
        } catch {
            // fall through to Intl
        }
    }
    return new Intl.DateTimeFormat(locale, { calendar: 'gregory', year: 'numeric', month: 'numeric', day: 'numeric' }).format(local);
}

function timeZoneName(date: Date, timeZone: string | undefined, locale: string): string {
    return (
        new Intl.DateTimeFormat(locale, { timeZone, timeZoneName: 'short' })
            .formatToParts(date)
            .find((part) => part.type === 'timeZoneName')?.value ?? ''
    );
}

function label(key: keyof HostDateLabels, values: Record<string, number> = {}): string {
    return translatePluginKit(hostDateLabels[key]).replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match));
}

/**
 * Formats a control panel date the way Craft does, in Craft's time zone and the user's short date and time formats.
 * Outside Craft it falls back to the browser's language and zone. Prefer dates formatted in PHP by Verbb Base's
 * `Dates` helper, and use this for values that only exist in the browser. The time zone abbreviation comes from the
 * browser, so it can read “GMT+11” where Craft says “AEDT”.
 */
export function formatHostDateTime(value: unknown, style: HostDateStyle = 'list', now: Date = new Date()): HostDateText | null {
    const date = toHostDate(value);
    if (!date) return null;

    const craft = getCraftDateHost();
    const timeZone = craft?.timezone || undefined;
    const locale = craft?.language || resolveHostLocale();
    const parts = zonedParts(date, timeZone);
    const today = zonedParts(now, timeZone);
    const shortDate = formatHostShortDate(parts, craft, locale);
    const time = formatHostTime(parts, craft, locale);
    const zone = timeZoneName(date, timeZone, locale);
    const full = `${shortDate}, ${time}${zone ? ` ${zone}` : ''}`;
    const days = dayNumber(today) - dayNumber(parts);
    const elapsed = now.getTime() - date.getTime();
    const weekday = () =>
        craft?.datepickerOptions?.dayNames?.[parts.weekday] ??
        new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(parts.year, parts.month - 1, parts.day)));

    let text: string;
    if (style === 'full') text = full;
    else if (style === 'day') text = shortDate;
    else if (style === 'elapsed' && elapsed >= 0) {
        const minutes = Math.floor(elapsed / 60_000);
        if (minutes < 1) text = label('justNow');
        else if (minutes === 1) text = label('minuteAgo');
        else if (minutes < 60) text = label('minutesAgo', { count: minutes });
        else if (days === 0 && minutes < 120) text = label('hourAgo');
        else if (days === 0) text = label('hoursAgo', { count: Math.floor(minutes / 60) });
        else if (days === 1) text = label('yesterday');
        else if (days < 7) text = label('daysAgo', { count: days });
        else text = shortDate;
    }
    // The list style, and a future elapsed date, follow Craft's asTimestamp().
    else if (days === 0) text = time;
    else if (days === 1) text = label('yesterday');
    else if (elapsed >= 0 && elapsed <= 7 * DAY) text = weekday();
    else text = shortDate;

    return { text, title: full, datetime: date.toISOString() };
}
