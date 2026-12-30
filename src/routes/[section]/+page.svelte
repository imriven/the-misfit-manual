<script lang="ts">
	import type { PageProps } from './$types';
	import { isGuidePublished } from '#lib/data/navigation.js';
	import { duelDays, speedupRows } from '#lib/data/events.js';
	import { clock } from '#lib/utils/time.js';
	import DailyBriefing from '#lib/components/DailyBriefing.svelte';
	let { data }: PageProps = $props();
	let category = $derived(data.category);
</script>

<svelte:head><title>{category.title} | The Misfit Manual</title></svelte:head>
<a class="back-link" href="/">‹ All survival guides</a>
<section class="category-hero" style:--accent={category.color}>
	<img src={'/images/navigation/' + category.image + '.webp'} alt="" width="800" height="533" />
	<div>
		<p class="eyebrow">THE MISFIT MANUAL</p>
		<h1>{category.title}</h1>
		<p>{category.description}</p>
	</div>
</section>
{#if !isGuidePublished(category.slug)}
	<section class="panel coming-soon-panel" id={category.slug === 'events' ? 'today' : undefined}>
		<h2>Coming soon</h2>
		<p>We're building this guide. Check back for updates!</p>
		<a class="primary" href="/">Back to the survival guide</a>
	</section>
{:else if category.slug === 'events'}
	<div id="today"><DailyBriefing /></div>
	<section class="panel">
		<h2>Alliance Duel · Weekly overview</h2>
		<p class="subtle">
			Community strategy based on supplied in-game scoring references. Verify your own event
			schedule and bonuses.
		</p>
		<div class="week-nav">
			{#each duelDays as day}<a
					href={'#day-' + day.day}
					class={{ current: $clock?.day.day === day.day }}
					style:--accent={day.color}
				>
					{day.weekday.slice(0, 3)}<strong>{day.day}</strong>
				</a>{/each}
		</div>
	</section>
	{#each duelDays as day}
		<section class="day-panel" id={'day-' + day.day} style:--accent={day.color}>
			<p class="eyebrow">{day.weekday} · Day {day.day}</p>
			<h2>{day.name}</h2>
			<div class="briefing-columns">
				<div class="focus">
					<h3>✓ Focus today</h3>
					<ul>
						{#each day.focus as action}<li>{action}</li>{/each}
					</ul>
				</div>
				<div class="save">
					<h3>× Don't spend it yet!</h3>
					<ul>
						{#each day.save as action}<li>{action}</li>{/each}
					</ul>
				</div>
			</div>
			<p><strong>Misfit strategy:</strong> {day.strategy}</p>
			<p><strong>Prepare for tomorrow:</strong> {day.prepare}</p>
		</section>
	{/each}
	<section class="panel" id="speedups">
		<h2>Speed-up cheat sheet</h2>
		<div class="table-scroll">
			<table>
				<thead>
					<tr>
						<th>Type</th>{#each duelDays as day}<th scope="col">
								{day.weekday.slice(0, 2)}
							</th>{/each}
					</tr>
				</thead><tbody>
					{#each speedupRows as row}<tr>
							<th scope="row">{row.name}</th>{#each duelDays as day}<td
									class={{ use: row.days.includes(day.day) }}
								>
									{row.days.includes(day.day) ? 'Use' : 'Save'}
								</td>{/each}
						</tr>{/each}
				</tbody>
			</table>
		</div>
		<p class="subtle">
			*Apply universal speed-ups only to an activity that scores that day. Emergency healing and
			essential upgrades take priority.
		</p>
	</section>
	<section class="panel">
		<h2>Arms Race</h2>
		<p>
			Double dip by matching a VS activity with the live Arms Race category in your game before
			spending. Exact rotation windows are not yet verified, so this preview does not claim a live
			active rotation.
		</p>
	</section>
{:else}
	<section class="panel">
		<h2>Guide topics</h2>
		<p class="subtle">
			This section is ready for its full reference content in the next development phase.
		</p>
		<ul class="topic-list">
			{#each category.topics as topic}<li>{topic}</li>{/each}
		</ul>
		<a class="primary" href="/events">Explore the daily VS guide ›</a>
	</section>
{/if}
