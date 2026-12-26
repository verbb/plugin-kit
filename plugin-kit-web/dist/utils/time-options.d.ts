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
/** A time option for an `H:i` value, labelled in the user's own time format, or null when the value isn't a time. */
export declare function createTimeOption(value: unknown): TimeOption | null;
/** Generate time options in 30-minute increments — mirrors React `generateTimeOptions`. */
export declare function generateTimeOptions(): TimeOption[];
export declare function clearTimeOptionsCache(): void;
//# sourceMappingURL=time-options.d.ts.map