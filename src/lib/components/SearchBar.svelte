<script lang="ts">
	import { categories, isGuidePublished } from '#lib/data/navigation.js';
	import { duelDays } from '#lib/data/events.js';
	let { onClose, onResult }: { onClose: () => void; onResult: () => void } = $props();
	let query = $state('');
	let entries = [
		...categories.map((c) => ({
			title: c.title,
			detail: isGuidePublished(c.slug) ? c.description : 'Coming soon',
			searchText: c.description,
			href: '/' + c.slug,
			content: c.topics,
			color: c.color
		})),
		...(isGuidePublished('events') ? duelDays : []).map((d) => ({
			title: d.weekday + ' · ' + d.name,
			detail: 'Daily VS strategy',
			searchText: 'Daily VS strategy',
			href: '/events#day-' + d.day,
			content: [...d.focus, ...d.save, d.strategy, d.prepare],
			color: d.color
		}))
	];
	let words = $derived(query.toLowerCase().trim().split(/\s+/).filter(Boolean));
	// One result per guide or VS day. All words must occur somewhere in that entry.
	let results = $derived(
		words.length
			? entries
					.filter((entry) => {
						const searchable = [entry.title, entry.detail, entry.searchText, ...entry.content]
							.join(' ')
							.toLowerCase();
						return words.every((word) => searchable.includes(word));
					})
					.map((entry) => ({
						...entry,
						// Show the actual activity or topic that caused the result to match.
						matches: entry.content
							.filter((line) => words.some((word) => line.toLowerCase().includes(word)))
							.slice(0, 2),
						score: words.reduce(
							(total, word) =>
								total +
								(entry.title.toLowerCase().includes(word) ? 10 : 0) +
								(entry.content.some((line) => line.toLowerCase().includes(word)) ? 2 : 0),
							0
						)
					}))
					.sort((a, b) => b.score - a.score)
			: []
	);
</script>

<section class="search-section" aria-label="Search">
	<div class="search-heading">
		<label for="manual-search" class="search-label">Search the field guide</label>
		<button class="search-close" type="button" aria-label="Close search" onclick={onClose}>
			<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
		</button>
	</div>
	<div class="search-field">
		<span aria-hidden="true">⌕</span><input
			id="manual-search"
			type="search"
			placeholder="Try HQ, shards, radar, speed-ups..."
			bind:value={query}
			aria-describedby="search-scope"
		/>
	</div>
	<p class="subtle search-scope" id="search-scope">
		Search guide topics. Unpublished guides are marked coming soon.
	</p>
	{#if query.trim()}
		<div class="search-results" aria-live="polite">
			<p class="subtle">{results.length} matching guides</p>
			{#each results as result}
				<a href={result.href} style:--accent={result.color} onclick={onResult}>
					<strong>{result.title}</strong><small>{result.detail}</small>
					{#if result.matches.length}<span class="search-match">
							{result.matches.join(' · ')}
						</span>{/if}
				</a>
			{:else}<p>No results. Try a shorter term such as “troops” or “radar”.</p>{/each}
		</div>
	{/if}
</section>
