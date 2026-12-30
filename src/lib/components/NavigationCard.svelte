<script lang="ts">
	import { isGuidePublished, type Category } from '#lib/data/navigation.js';
	let { category }: { category: Category } = $props();
</script>

<a href={'/' + category.slug} class="nav-card" style:--accent={category.color}>
	<div class="card-art">
		<img
			src={'/images/navigation/' + category.image + '.webp'}
			alt=""
			width="800"
			height="533"
			loading="lazy"
		/>
	</div>
	<div class="card-copy">
		<h3>{category.title}</h3>
		<p>{category.description}</p>
		{#if !isGuidePublished(category.slug)}<p class="card-status">Coming soon</p>{/if}
		<span aria-hidden="true">›</span>
	</div>
</a>
