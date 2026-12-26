import { formatPhpTime } from './host-date.js';

export type TimeOption = {
    value: string;
    label: string;
};

export type TimepickerFormatOptions = {
    timeFormat?: string;
    lang?: {
        AM?: string;
        PM?: string;
        am?: string;
        pm?: string;
    };
};

let timeOptionsCache: TimeOption[] | null = null;

/** A time option for an `H:i` value, labelled in the user's own time format, or null when the value isn't a time. */
export function createTimeOption(value: unknown): TimeOption | null {
    if (typeof value !== 'string') {
        return null;
    }

    const [, hour, minute] = value.match(/^([01]\d|2[0-3]):([0-5]\d)$/) ?? [];

    if (hour === undefined || minute === undefined) {
        return null;
    }

    const craft = (globalThis as typeof globalThis & {
        Craft?: { timepickerOptions?: TimepickerFormatOptions };
    }).Craft?.timepickerOptions;

    return {
        value,
        label: formatPhpTime(craft?.timeFormat || 'g:i A', { hour: Number(hour), minute: Number(minute) }, craft?.lang),
    };
}

/** Generate time options in 30-minute increments — mirrors React `generateTimeOptions`. */
export function generateTimeOptions(): TimeOption[] {
    if (timeOptionsCache) {
        return timeOptionsCache;
    }

    const options: TimeOption[] = [];

    for (let hour = 0; hour < 24; hour += 1) {
        for (const minute of ['00', '30']) {
            options.push(createTimeOption(`${hour.toString().padStart(2, '0')}:${minute}`)!);
        }
    }

    timeOptionsCache = options;

    return options;
}

export function clearTimeOptionsCache(): void {
    timeOptionsCache = null;
}
