<script lang="ts">
	import { categories } from '#lib/data/navigation.js';
	import { duelDays } from '#lib/data/events.js';
	let query = $state('');
	let entries = [
		...categories.map((c) => ({
			title: c.title,
			detail: c.description,
			href: '/' + c.slug,
			keywords: c.topics.join(' '),
			color: c.color
		})),
		...duelDays.map((d) => ({
			title: d.weekday + ' · ' + d.name,
			detail: 'Daily VS strategy',
			href: '/events#day-' + d.day,
			keywords: [...d.focus, ...d.save, d.strategy].join(' '),
			color: d.color
		}))
	];
	let results = $derived(
		query.trim()
			? entries.filter((entry) =>
					query
						.toLowerCase()
						.trim()
						.split(/\s+/)
						.every((word) =>
							[entry.title, entry.detail, entry.keywords].join(' ').toLowerCase().includes(word)
						)
				)
			: []
	);
</script>

<section class="search-section" aria-label="Search">
	<label for="manual-search" class="search-label">Find your next move</label>
	<div class="search-field">
		<span aria-hidden="true">⌕</span><input
			id="manual-search"
			type="search"
			placeholder="Search HQ, VS, shards, speed-ups..."
			bind:value={query}
		/>
	</div>
	{#if query.trim()}
		<div class="search-results">
			<p class="subtle">{results.length} matching categories or VS days</p>
			{#each results as result}
				<a href={result.href} style:--accent={result.color}>
					<strong>{result.title}</strong><small>{result.detail}</small>
				</a>
			{:else}<p>No results. Try a shorter term such as “troops” or “radar”.</p>{/each}
		</div>
	{/if}
</section>
