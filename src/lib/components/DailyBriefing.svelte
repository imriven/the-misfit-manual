<script lang="ts">
	import { isGuidePublished } from '#lib/data/navigation.js';
	import { clock } from '#lib/utils/time.js';
</script>

<section
	class="briefing"
	aria-labelledby="briefing-title"
	style:--accent={$clock?.day.color ?? '#f8c55f'}
>
	<div class="briefing-head">
		<div>
			<p class="eyebrow">ALLIANCE DUEL · DAILY BRIEFING</p>
			<h2 id="briefing-title">{$clock ? $clock.day.name : 'Loading daily briefing…'}</h2>
			{#if $clock}<p class="subtle">
					{$clock.day.weekday} · Day {$clock.day.day}
				</p>{/if}
		</div>
		<a
			class="primary"
			href={isGuidePublished('events') && $clock ? '/events#day-' + $clock.day.day : '/events'}
		>
			{isGuidePublished('events') ? "Today's guide" : 'Full guide coming soon'}
			<span aria-hidden="true">›</span>
		</a>
	</div>
	{#if $clock}
		<div class="briefing-columns">
			<div class="focus">
				<h3>✓ Focus today</h3>
				<ul>
					{#each $clock.day.focus as item}<li>{item}</li>{/each}
				</ul>
			</div>
			<div class="save">
				<h3>× Don't spend it yet!</h3>
				<ul>
					{#each $clock.day.save as item}<li>{item}</li>{/each}
				</ul>
			</div>
		</div>
		<p class="briefing-tip"><strong>Misfit tip:</strong> {$clock.day.strategy}</p>
	{/if}
</section>
