<script lang="ts">
	import { onMount } from 'svelte';
	import { now, clock, countdown, offsetLabel, SERVER_OFFSET_MINUTES } from '#lib/utils/time.js';
	let expanded = $state(false);
	let twelveHour = $state(false);
	let selectedFormat = $state(false);

	onMount(() => {
		try {
			twelveHour = localStorage.getItem('misfit-12-hour') === 'true';
		} catch {
			/* The default is safe if local storage is unavailable. */
		}
		now.set(Date.now());
		const timer = setInterval(() => now.set(Date.now()), 1000);
		return () => clearInterval(timer);
	});

	function save() {
		twelveHour = selectedFormat;
		try {
			localStorage.setItem('misfit-12-hour', String(twelveHour));
		} catch {
			/* session-only setting */
		}
		expanded = false;
	}
	function restore() {
		twelveHour = false;
		selectedFormat = false;
		try {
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
			<span>SERVER <small>{offsetLabel(SERVER_OFFSET_MINUTES)}</small></span><strong>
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
				selectedFormat = twelveHour;
				expanded = !expanded;
			}}
		>
			⚙
		</button>
	</div>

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
				Server time uses the observed {offsetLabel(SERVER_OFFSET_MINUTES)} offset. The daily reset and
				VS briefing change at midnight server time for everyone. No live game connection is used.
			</p>
			<label class="inline-label">
				<input type="checkbox" bind:checked={selectedFormat} /> 12-hour clock
			</label>
			<div class="button-row">
				<button class="primary" type="submit">Save settings</button><button
					class="secondary"
					type="button"
					onclick={restore}
				>
					Restore default
				</button>
			</div>
		</form>
	{/if}
</div>
