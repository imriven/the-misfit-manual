<script lang="ts">
	import { onMount } from 'svelte';
	import {
		now,
		settings,
		clock,
		defaults,
		countdown,
		offsetLabel,
		validSettings
	} from '#lib/utils/time.js';
	let expanded = $state(false);
	let offset = $state(0);
	let reset = $state('00:00');
	let twelveHour = $state(false);
	const key = 'misfit-clock-v1';

	onMount(() => {
		try {
			const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
			if (validSettings(saved)) settings.set(saved);
			twelveHour = localStorage.getItem('misfit-12-hour') === 'true';
		} catch {
			/* The defaults are safe if local storage is unavailable. */
		}
		updateFields();
		now.set(Date.now());
		const timer = setInterval(() => now.set(Date.now()), 1000);
		return () => clearInterval(timer);
	});

	function updateFields() {
		offset = $settings.offsetMinutes;
		reset = [$settings.resetHour, $settings.resetMinute]
			.map((n) => String(n).padStart(2, '0'))
			.join(':');
	}
	function save() {
		const [resetHour, resetMinute] = reset.split(':').map(Number);
		const value = { offsetMinutes: offset, resetHour, resetMinute, confirmed: true };
		if (!validSettings(value)) return;
		settings.set(value);
		try {
			localStorage.setItem(key, JSON.stringify(value));
			localStorage.setItem('misfit-12-hour', String(twelveHour));
		} catch {
			/* session-only setting */
		}
		expanded = false;
	}
	function restore() {
		settings.set(defaults);
		updateFields();
		twelveHour = false;
		try {
			localStorage.removeItem(key);
			localStorage.removeItem('misfit-12-hour');
		} catch {
			/* session-only setting */
		}
		expanded = false;
	}
	const time = (date: Date, server = false) =>
		new Intl.DateTimeFormat(undefined, {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			hour12: twelveHour,
			...(server ? { timeZone: 'UTC' } : {})
		}).format(date);
</script>

<div class="clock-wrap">
	<div class="clock-grid">
		<div class="clock-cell">
			<span>SERVER <small>{offsetLabel($settings.offsetMinutes)}</small></span><strong>
				{$clock ? time($clock.serverDate, true) : '––:––:––'}
			</strong>
		</div>
		<div class="clock-cell">
			<span>LOCAL TIME</span><strong>{$now !== null ? time(new Date($now)) : '––:––:––'}</strong>
		</div>
		<div class="clock-cell">
			<span>DAILY RESET</span><strong class="gold">
				{$clock ? countdown($clock.remaining) : '––:––:––'}
			</strong>
		</div>
		<button
			class="clock-settings"
			aria-expanded={expanded}
			aria-label="Clock settings"
			onclick={() => {
				updateFields();
				expanded = !expanded;
			}}
		>
			⚙
		</button>
	</div>
	{#if !$settings.confirmed}<button
			class="clock-note"
			onclick={() => {
				updateFields();
				expanded = !expanded;
			}}
		>
			Preview timing · UTC / 00:00 reset · tap to configure
		</button>{/if}
	{#if expanded}
		<form
			class="settings-panel"
			onsubmit={(event) => {
				event.preventDefault();
				save();
			}}
		>
			<strong>Server clock settings</strong>
			<p>
				Set these to match the clock and reset time in your game. No live game connection is used.
			</p>
			<label>
				Server time zone <select bind:value={offset}>
					{#each Array.from({ length: 105 }, (_, i) => -720 + i * 15) as minutes}<option
							value={minutes}
						>
							{offsetLabel(minutes)}
						</option>{/each}
				</select>
			</label>
			<label>Daily reset (server time) <input type="time" bind:value={reset} required /></label>
			<label class="inline-label">
				<input type="checkbox" bind:checked={twelveHour} /> 12-hour clock
			</label>
			<div class="button-row">
				<button class="primary" type="submit">Save settings</button><button
					class="secondary"
					type="button"
					onclick={restore}
				>
					Restore preview
				</button>
			</div>
		</form>
	{/if}
</div>
