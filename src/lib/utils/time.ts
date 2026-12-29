import { writable, derived } from 'svelte/store';
import { duelDays } from '../data/events';

export type ClockSettings = {
	offsetMinutes: number;
	resetHour: number;
	resetMinute: number;
	confirmed: boolean;
};
export const defaults: ClockSettings = {
	offsetMinutes: 0,
	resetHour: 0,
	resetMinute: 0,
	confirmed: false
};
export const settings = writable<ClockSettings>(defaults);
export const now = writable<number | null>(null);
export const DAY_MS = 86_400_000;

export function getEventTime(timestamp: number, config: ClockSettings) {
	const server = timestamp + config.offsetMinutes * 60_000;
	const resetOffset = (config.resetHour * 60 + config.resetMinute) * 60_000;
	const eventTime = server - resetOffset;
	const eventStart = Math.floor(eventTime / DAY_MS) * DAY_MS;
	const weekday = new Date(eventTime).getUTCDay();
	return {
		serverDate: new Date(server),
		day: duelDays[(weekday + 6) % 7],
		remaining: eventStart + DAY_MS - eventTime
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
		typeof v.confirmed === 'boolean'
	);
}
