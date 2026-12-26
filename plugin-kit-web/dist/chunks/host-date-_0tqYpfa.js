import { n as translatePluginKit } from "./translate-DrB3jtbL.js";
//#region src/utils/host-date-labels.ts
/**
* English defaults for the words `formatHostDateTime()` adds to dates. Each value is also the string's key in the shared
* `plugin-kit` Craft translation category, which Verbb Base's PHP date helper uses too, so a site translates them once.
* This module has no imports so the translation generator can read it directly.
*/
var hostDateLabels = {
	justNow: "Just now",
	minuteAgo: "1 minute ago",
	minutesAgo: "{count} minutes ago",
	hourAgo: "1 hour ago",
	hoursAgo: "{count} hours ago",
	yesterday: "Yesterday",
	daysAgo: "{count} days ago"
};
//#endregion
//#region src/utils/host-date.ts
function getCraft() {
	return globalThis.Craft;
}
/** Locale chain aligned with React `hostGetLocale` / Craft CP. */
function resolveHostLocale() {
	return getCraft()?.locale || document.documentElement.lang || "en-US";
}
/**
* Display date in the host locale — mirrors React `hostFormatDate` → `Craft.formatDate`.
* Falls back to numeric `Intl` when Craft is unavailable (e.g. playground).
*/
function formatHostDate(date, locale) {
	const craftFormat = getCraft()?.formatDate;
	if (typeof craftFormat === "function") try {
		return craftFormat(date);
	} catch {}
	const resolved = locale || resolveHostLocale();
	return new Intl.DateTimeFormat(resolved, {
		year: "numeric",
		month: "numeric",
		day: "numeric"
	}).format(date);
}
var DAY = 864e5;
function getCraftDateHost() {
	return globalThis.Craft;
}
/** Reads a moment's wall-clock fields in a time zone, which `Date` can only do for the browser's own zone. */
function zonedParts(date, timeZone) {
	const parts = new Intl.DateTimeFormat("en-US", {
		timeZone,
		hourCycle: "h23",
		year: "numeric",
		month: "numeric",
		day: "numeric",
		hour: "numeric",
		minute: "numeric",
		second: "numeric"
	}).formatToParts(date);
	const get = (type) => Number(parts.find((part) => part.type === type)?.value ?? 0);
	const year = get("year");
	const month = get("month");
	const day = get("day");
	return {
		year,
		month,
		day,
		hour: get("hour") % 24,
		minute: get("minute"),
		second: get("second"),
		weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay()
	};
}
/** A calendar day number in the zone, so day differences ignore daylight saving changes. */
function dayNumber(parts) {
	return Date.UTC(parts.year, parts.month - 1, parts.day) / DAY;
}
/** Converts a date, ISO string or Unix timestamp in seconds. A string without a zone is read as UTC, as Craft stores it. */
function toHostDate(value) {
	if (value === null || value === void 0 || value === "") return null;
	let date;
	if (value instanceof Date) date = value;
	else if (typeof value === "number") date = /* @__PURE__ */ new Date(value * 1e3);
	else {
		const text = String(value).trim();
		const zoneless = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(text);
		date = new Date(zoneless ? `${text.replace(" ", "T")}Z` : text);
	}
	return Number.isFinite(date.getTime()) ? date : null;
}
/** Formats a time with Craft's PHP time format, such as `g:i A` or `H:i`. */
function formatHostTime(parts, craft, locale) {
	const format = craft?.timepickerOptions?.timeFormat;
	if (!format) return new Intl.DateTimeFormat(locale, {
		hour: "numeric",
		minute: "2-digit",
		timeZone: "UTC"
	}).format(new Date(Date.UTC(2e3, 0, 1, parts.hour, parts.minute)));
	return formatPhpTime(format, parts, craft?.timepickerOptions?.lang);
}
/** Formats a clock time with a PHP time format, such as Craft's `g:i A` or `H:i`. */
function formatPhpTime(format, parts, lang = {}) {
	const pad = (value) => String(value).padStart(2, "0");
	const hour12 = parts.hour % 12 || 12;
	const pm = parts.hour >= 12;
	let output = "";
	for (let i = 0; i < format.length; i++) {
		const char = format[i];
		switch (char) {
			case "g":
				output += hour12;
				break;
			case "h":
				output += pad(hour12);
				break;
			case "G":
				output += parts.hour;
				break;
			case "H":
				output += pad(parts.hour);
				break;
			case "i":
				output += pad(parts.minute);
				break;
			case "s":
				output += pad(parts.second ?? 0);
				break;
			case "A":
				output += pm ? lang.PM ?? "PM" : lang.AM ?? "AM";
				break;
			case "a":
				output += pm ? lang.pm ?? "pm" : lang.am ?? "am";
				break;
			case "\\":
				output += format[++i] ?? "";
				break;
			default: output += char;
		}
	}
	return output;
}
/** Formats a short date with Craft's own date format, from the zone's calendar day. */
function formatHostShortDate(parts, craft, locale) {
	const local = new Date(parts.year, parts.month - 1, parts.day, 12);
	if (typeof craft?.formatDate === "function") try {
		return craft.formatDate(local);
	} catch {}
	return new Intl.DateTimeFormat(locale, {
		calendar: "gregory",
		year: "numeric",
		month: "numeric",
		day: "numeric"
	}).format(local);
}
function timeZoneName(date, timeZone, locale) {
	return new Intl.DateTimeFormat(locale, {
		timeZone,
		timeZoneName: "short"
	}).formatToParts(date).find((part) => part.type === "timeZoneName")?.value ?? "";
}
function label(key, values = {}) {
	return translatePluginKit(hostDateLabels[key]).replace(/\{(\w+)\}/g, (match, name) => String(values[name] ?? match));
}
/**
* Formats a control panel date the way Craft does, in Craft's time zone and the user's short date and time formats.
* Outside Craft it falls back to the browser's language and zone. Prefer dates formatted in PHP by Verbb Base's
* `Dates` helper, and use this for values that only exist in the browser. The time zone abbreviation comes from the
* browser, so it can read “GMT+11” where Craft says “AEDT”.
*/
function formatHostDateTime(value, style = "list", now = /* @__PURE__ */ new Date()) {
	const date = toHostDate(value);
	if (!date) return null;
	const craft = getCraftDateHost();
	const timeZone = craft?.timezone || void 0;
	const locale = craft?.language || resolveHostLocale();
	const parts = zonedParts(date, timeZone);
	const today = zonedParts(now, timeZone);
	const shortDate = formatHostShortDate(parts, craft, locale);
	const time = formatHostTime(parts, craft, locale);
	const zone = timeZoneName(date, timeZone, locale);
	const full = `${shortDate}, ${time}${zone ? ` ${zone}` : ""}`;
	const days = dayNumber(today) - dayNumber(parts);
	const elapsed = now.getTime() - date.getTime();
	const weekday = () => craft?.datepickerOptions?.dayNames?.[parts.weekday] ?? new Intl.DateTimeFormat(locale, {
		weekday: "long",
		timeZone: "UTC"
	}).format(new Date(Date.UTC(parts.year, parts.month - 1, parts.day)));
	let text;
	if (style === "full") text = full;
	else if (style === "day") text = shortDate;
	else if (style === "elapsed" && elapsed >= 0) {
		const minutes = Math.floor(elapsed / 6e4);
		if (minutes < 1) text = label("justNow");
		else if (minutes === 1) text = label("minuteAgo");
		else if (minutes < 60) text = label("minutesAgo", { count: minutes });
		else if (days === 0 && minutes < 120) text = label("hourAgo");
		else if (days === 0) text = label("hoursAgo", { count: Math.floor(minutes / 60) });
		else if (days === 1) text = label("yesterday");
		else if (days < 7) text = label("daysAgo", { count: days });
		else text = shortDate;
	} else if (days === 0) text = time;
	else if (days === 1) text = label("yesterday");
	else if (elapsed >= 0 && elapsed <= 7 * DAY) text = weekday();
	else text = shortDate;
	return {
		text,
		title: full,
		datetime: date.toISOString()
	};
}
//#endregion
export { toHostDate as a, resolveHostLocale as i, formatHostDateTime as n, hostDateLabels as o, formatPhpTime as r, formatHostDate as t };

//# sourceMappingURL=host-date-_0tqYpfa.js.map