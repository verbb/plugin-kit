/**
 * English defaults for the words `formatHostDateTime()` adds to dates. Each value is also the string's key in the shared
 * `plugin-kit` Craft translation category, which Verbb Base's PHP date helper uses too, so a site translates them once.
 * This module has no imports so the translation generator can read it directly.
 */
export const hostDateLabels = {
    justNow: 'Just now',
    minuteAgo: '1 minute ago',
    minutesAgo: '{count} minutes ago',
    hourAgo: '1 hour ago',
    hoursAgo: '{count} hours ago',
    yesterday: 'Yesterday',
    daysAgo: '{count} days ago',
};

export type HostDateLabels = typeof hostDateLabels;
