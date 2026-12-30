import { writable, derived } from 'svelte/store';
import { duelDays } from '../data/events';

export type ClockSettings = {
	offsetMinutes: number;
	resetHour: number;
	resetMinute: number;
	confirmed: boolean;
	resetMode?: 'pacific-seasonal' | 'fixed';
};
export const defaults: ClockSettings = {
	offsetMinutes: 0,
	resetHour: 2,
	resetMinute: 0,
	confirmed: false,
	resetMode: 'pacific-seasonal'
};
export const settings = writable<ClockSettings>(defaults);
export const now = writable<number | null>(null);
export const DAY_MS = 86_400_000;

// Pacific date keys are UTC-midnight numbers, used only for calendar arithmetic.
const pacificDateFormatter = new Intl.DateTimeFormat('en-US', {
	timeZone: 'America/Los_Angeles',
	year: 'numeric',
	month: 'numeric',
	day: 'numeric'
});
const pacificHourFormatter = new Intl.DateTimeFormat('en-US', {
	timeZone: 'America/Los_Angeles',
	hour: 'numeric',
	hourCycle: 'h23'
});

function pacificDateKey(timestamp: number) {
	const parts = pacificDateFormatter.formatToParts(new Date(timestamp));
	const get = (type: string) => Number(parts.find((part) => part.type === type)?.value);
	return Date.UTC(get('year'), get('month') - 1, get('day'));
}

/** Community-confirmed rule: 6 PM PST, 5 PM PDT.
 * At 20:00 UTC on the Pacific calendar date, local time is 12 PST or 13 PDT.
 * Its reset is therefore 02:00 UTC next day in winter, or 00:00 UTC in summer.
 */
export function pacificResetForDate(dateKey: number) {
	const daylight = Number(pacificHourFormatter.format(new Date(dateKey + 20 * 3_600_000))) === 13;
	return dateKey + (daylight ? 24 : 26) * 3_600_000;
}

export function getEventTime(timestamp: number, config: ClockSettings) {
	const server = timestamp + config.offsetMinutes * 60_000;
	if (config.resetMode === 'pacific-seasonal') {
		const today = pacificDateKey(timestamp);
		const todayReset = pacificResetForDate(today);
		const resetPassed = timestamp >= todayReset;
		// A Sunday evening reset starts Monday's VS theme; a Monday evening reset starts Tuesday's.
		const eventDate = today + (resetPassed ? DAY_MS : 0);
		const nextReset = resetPassed ? pacificResetForDate(today + DAY_MS) : todayReset;
		return {
			serverDate: new Date(server),
			day: duelDays[(new Date(eventDate).getUTCDay() + 6) % 7],
			remaining: nextReset - timestamp,
			nextReset
		};
	}
	const resetOffset = (config.resetHour * 60 + config.resetMinute) * 60_000;
	const eventTime = server - resetOffset;
	const eventStart = Math.floor(eventTime / DAY_MS) * DAY_MS;
	const weekday = new Date(eventTime).getUTCDay();
	return {
		serverDate: new Date(server),
		day: duelDays[(weekday + 6) % 7],
		remaining: eventStart + DAY_MS - eventTime,
		nextReset: timestamp + eventStart + DAY_MS - eventTime
	};
}

export const clock = derived([now, settings], ([$now, $settings]) =>
	$now === null ? null : getEventTime($now, $settings)
);

export function countdown(ms: number) {
	const seconds = Math.max(0, Math.ceil(ms / 1000));
	return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
		.map((part) => String(part).padStart(2, '0'))
		.join(':');
}

export function offsetLabel(minutes: number) {
	const abs = Math.abs(minutes);
	return `UTC${minutes >= 0 ? '+' : '−'}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`;
}

export function validSettings(value: unknown): value is ClockSettings {
	if (!value || typeof value !== 'object') return false;
	const v = value as ClockSettings;
	return (
		Number.isInteger(v.offsetMinutes) &&
		v.offsetMinutes >= -720 &&
		v.offsetMinutes <= 840 &&
		Number.isInteger(v.resetHour) &&
		v.resetHour >= 0 &&
		v.resetHour < 24 &&
		Number.isInteger(v.resetMinute) &&
		v.resetMinute >= 0 &&
		v.resetMinute < 60 &&
		typeof v.confirmed === 'boolean' &&
		(v.resetMode === undefined || v.resetMode === 'pacific-seasonal' || v.resetMode === 'fixed')
	);
}
