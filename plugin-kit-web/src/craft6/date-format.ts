/**
 * Formats a date with Craft's numeric date picker format, such as `m/d/yy`, so dates read the same as the ones Craft's
 * PHP prints. Returns null for a format with month or day names, which needs a translated name.
 */
export const formatPickerDate = (date: Date, format: string): string | null => {
    const values: Record<string, string> = {
        d: String(date.getDate()),
        dd: String(date.getDate()).padStart(2, '0'),
        m: String(date.getMonth() + 1),
        mm: String(date.getMonth() + 1).padStart(2, '0'),
        y: String(date.getFullYear()).slice(-2),
        yy: String(date.getFullYear()),
    };
    let isNumeric = true;

    // Quotes hold literal text, and two together are a quote.
    const formatted = format.replace(/'([^']*)'|dd?|mm?|yy?|[a-z@!]/gi, (token, literal: string | undefined) => {
        if (literal !== undefined) {
            return literal || '\'';
        }

        isNumeric &&= token in values;

        return values[token] ?? '';
    });

    return isNumeric ? formatted : null;
};
