<script lang="ts">
	import { parallax } from '#lib/utils/parallax.js';
	import { categories, isGuidePublished } from '#lib/data/navigation.js';
	import NavigationCard from '#lib/components/NavigationCard.svelte';
	import DailyBriefing from '#lib/components/DailyBriefing.svelte';
	import WebsiteShortcut from '#lib/components/WebsiteShortcut.svelte';
</script>

<svelte:head>
	<title>The Misfit Manual | Top Force Survival Guide</title><meta
		name="description"
		content="The unofficial Top Force survival guide by Misfits of Chaos, Server 86. Daily VS strategy, event planning and player references."
	/>
</svelte:head>
<h1 class="sr-only">The Misfit Manual: Your unofficial Top Force survival guide</h1>
<div class="hero-banner">
	<img
		class="hero-background"
		src="/images/branding/hero-banner.webp"
		width="1672"
		height="941"
		alt="The Misfit Manual. Misfits of Chaos, Server 86. Your unofficial Top Force survival guide. Built by players. For players. Learn. Strategize. Grow Together."
		fetchpriority="high"
	/>
	<div class="hero-emblem hero-layer" {@attach parallax('emblem')} aria-hidden="true">
		<img src="/images/branding/mfs-emblem.webp" width="128" height="128" alt="" />
	</div>
	<div class="hero-wordmark hero-layer" {@attach parallax('wordmark')} aria-hidden="true">
		<img src="/images/branding/wordmark.webp" width="720" height="240" alt="" />
	</div>
</div>
<DailyBriefing />
<section aria-labelledby="category-heading" class="categories-section">
	<div class="section-heading">
		<h2 id="category-heading">Survival guides</h2>
		<a href="/events">Weekly VS schedule{isGuidePublished('events') ? ' ›' : ' · Coming soon'}</a>
	</div>
	<div class="navigation-grid">
		{#each categories as category (category.slug)}<NavigationCard {category} />{/each}
	</div>
</section>
<WebsiteShortcut />
