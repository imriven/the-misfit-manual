<script lang="ts">
	import ServerClock from './ServerClock.svelte';
</script>

<header class="site-header">
	<div class="header-inner">
		<a class="brand" href="/" aria-label="The Misfit Manual home">
			<img src="/images/branding/mfs-emblem.webp" alt="" width="64" height="64" />
			<span><strong>THE MISFIT MANUAL</strong><small>MISFITS OF CHAOS · SERVER 86</small></span>
		</a>
		<ServerClock />
	</div>
</header>
