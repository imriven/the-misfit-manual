<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { tick } from 'svelte';
	import SearchBar from './SearchBar.svelte';
	import { isGuidePublished } from '#lib/data/navigation.js';
	import { clock } from '#lib/utils/time.js';

	let searchOpen = $state(false);
	let searchTrigger = $state<HTMLButtonElement>();
	let searchPanel = $state<HTMLDivElement>();
	let keyboardInset = $state(0);
	let visibleHeight = $state<number | null>(null);

	async function toggleSearch() {
		if (searchOpen) {
			closeSearch();
			return;
		}
		searchOpen = true;
		await tick();
		searchPanel?.querySelector('input')?.focus({ preventScroll: true });
	}
	function closeSearch(returnFocus = true) {
		searchOpen = false;
		if (returnFocus) searchTrigger?.focus({ preventScroll: true });
	}
	afterNavigate(() => closeSearch(false));

	// Mobile keyboards sometimes resize only the visual viewport, not the layout viewport.
	$effect(() => {
		if (!searchOpen) {
			keyboardInset = 0;
			visibleHeight = null;
			return;
		}
		const viewport = window.visualViewport;
		const measure = () => {
			visibleHeight = viewport?.height ?? window.innerHeight;
			keyboardInset = viewport
				? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
				: 0;
		};
		measure();
		viewport?.addEventListener('resize', measure);
		viewport?.addEventListener('scroll', measure);
		window.addEventListener('resize', measure);
		return () => {
			viewport?.removeEventListener('resize', measure);
			viewport?.removeEventListener('scroll', measure);
			window.removeEventListener('resize', measure);
		};
	});

	let todayHref = $derived(
		isGuidePublished('events') && $clock ? '/events#day-' + $clock.day.day : '/events#today'
	);
	let active = $derived(
		page.url.pathname === '/glossary'
			? 'glossary'
			: page.url.pathname === '/events'
				? page.url.hash === '#today' || page.url.hash === '#day-' + $clock?.day.day
					? 'today'
					: 'events'
				: page.url.pathname === '/'
					? 'home'
					: ''
	);
</script>

<svelte:window
	onkeydown={(event) => {
		if (searchOpen && event.key === 'Escape') {
			event.preventDefault();
			closeSearch();
		}
	}}
/>
<div
	class="bottom-nav"
	style:--keyboard-inset={keyboardInset + 'px'}
	style:--search-viewport-height={visibleHeight === null ? '100dvh' : visibleHeight + 'px'}
>
	{#if searchOpen}
		<div
			class="floating-search"
			id="floating-search"
			role="region"
			aria-label="Field guide search"
			bind:this={searchPanel}
		>
			<SearchBar onClose={() => closeSearch()} onResult={() => closeSearch(false)} />
		</div>
	{/if}
	<nav class="bottom-nav-inner" aria-label="Quick navigation">
		<a
			href="/"
			onclick={() => closeSearch(false)}
			class={{ selected: active === 'home' }}
			aria-current={active === 'home' ? 'page' : undefined}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
			</svg>
			<span>Home</span>
		</a>
		<button
			type="button"
			bind:this={searchTrigger}
			class={{ selected: searchOpen }}
			aria-expanded={searchOpen}
			aria-controls={searchOpen ? 'floating-search' : undefined}
			onclick={toggleSearch}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" />
			</svg>
			<span>Search</span>
		</button>
		<a
			href={todayHref}
			onclick={() => closeSearch(false)}
			class={['today-tab', { selected: active === 'today' }]}
			aria-current={active === 'today' ? 'location' : undefined}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path
					d="m3 3 5 .8L20 16l-4 4L3.8 8 3 3ZM14.5 8.5 19 4l2-1-1 5-4.5 4.5M8.5 14.5 4 19m-1-4 6 6m6-6 6 6"
				/>
			</svg>
			<span>Today's VS</span>
		</a>
		<a
			href="/events"
			onclick={() => closeSearch(false)}
			class={{ selected: active === 'events' }}
			aria-current={active === 'events' ? 'page' : undefined}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<rect x="3" y="5" width="18" height="16" rx="2" /><path
					d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 4h2m4 0h2"
				/>
			</svg>
			<span>Events</span>
		</a>
		<a
			href="/glossary"
			onclick={() => closeSearch(false)}
			class={{ selected: active === 'glossary' }}
			aria-current={active === 'glossary' ? 'page' : undefined}
		>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path
					d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1zm0 0v15M6 8h3m-3 4h3m6-4h3m-3 4h3"
				/>
			</svg>
			<span>Glossary</span>
		</a>
	</nav>
</div>
