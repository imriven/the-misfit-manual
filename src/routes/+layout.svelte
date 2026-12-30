<script lang="ts">
	import './layout.css';
	import { parallax } from '#lib/utils/parallax.js';
	import Header from '#lib/components/Header.svelte';
	import BottomNav from '#lib/components/BottomNav.svelte';
	import type { LayoutProps } from './$types';
	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/webp" href="/images/branding/mfs-emblem.webp" /><meta
		name="theme-color"
		content="#100b20"
	/>
</svelte:head>
<a class="skip-link" href="#main">Skip to content</a>
<Header />
<main id="main" class="shell">{@render children()}</main>
<footer class="site-footer">
	<a href="/">
		<img
			{@attach parallax('wordmark')}
			src="/images/branding/wordmark.webp"
			width="300"
			height="100"
			alt="The Misfit Manual"
		/>
	</a>
	<p>
		<strong>Built by players. For players.</strong><br /><span class="gold">
			Learn. Strategize. Grow Together.
		</span>
	</p>
	<p class="creator-credit">
		Vibecoded by <strong>Rockagoth</strong> -
		<a href="https://rockagoth.com/" target="_blank" rel="noopener noreferrer">Check me out</a>
	</p>
	<small>
		[MFS] Misfits of Chaos · Server 86 · Unofficial community guide. Not affiliated with Top Force's
		developer.
	</small>
</footer>

<BottomNav />
