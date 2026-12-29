<script lang="ts">
	import ServerClock from './ServerClock.svelte';
	let menu = $state(false);
</script>

<header class="site-header">
	<div class="header-inner">
		<a class="brand" href="/" aria-label="The Misfit Manual home">
			<img src="/images/branding/mfs-emblem.webp" alt="" width="48" height="48" />
			<span><strong>THE MISFIT MANUAL</strong><small>MISFITS OF CHAOS · SERVER 86</small></span>
		</a>
		<button
			class="menu-button"
			aria-label="Navigation menu"
			aria-expanded={menu}
			onclick={() => (menu = !menu)}
		>
			☰
		</button>
		<nav class={{ open: menu }} aria-label="Main navigation">
			<a href="/" onclick={() => (menu = false)}>Home</a>
			<a href="/events" onclick={() => (menu = false)}>Event Center</a>
			<a href="/glossary" onclick={() => (menu = false)}>Glossary</a>
			<a href="/#shortcut" onclick={() => (menu = false)}>Shortcut</a>
		</nav>
		<ServerClock />
	</div>
</header>
