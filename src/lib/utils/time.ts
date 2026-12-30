import { writable, derived } from 'svelte/store';
import { duelDays } from '../data/events';

// Observed game clock: 22:26 when Pacific standard time was 16:26.
// This is an inferred fixed offset, not a verified physical server timezone.
export const SERVER_OFFSET_MINUTES = -120;
export const now = writable<number | null>(null);
export const DAY_MS = 86_400_000;

export function getEventTime(timestamp: number) {
	// Shift the UTC instant into server time; use UTC accessors to avoid the visitor's timezone.
	const server = timestamp + SERVER_OFFSET_MINUTES * 60_000;
	const serverDate = new Date(server);
	const nextMidnight = (Math.floor(server / DAY_MS) + 1) * DAY_MS;
	const remaining = nextMidnight - server;
	return {
		serverDate,
		day: duelDays[(serverDate.getUTCDay() + 6) % 7],
		remaining,
		nextReset: timestamp + remaining
	};
}

export const clock = derived(now, ($now) => ($now === null ? null : getEventTime($now)));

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
