// A Svelte attachment: the image stays readable, with only a small scroll-driven offset.
// No scroll-linked layout changes, and no animation when reduced motion is requested.
export function parallax(mode: 'hero' | 'wordmark' = 'hero') {
	return (node: HTMLElement) => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		let frame = 0;
		let previous = 0;

		function render() {
			frame = 0;
			const rect = node.getBoundingClientRect();
			let offset = 0;
			if (!media.matches && rect.bottom > 0 && rect.top < window.innerHeight) {
				const mobile = window.innerWidth < 650;
				const limit = mode === 'hero' ? (mobile ? 10 : 15) : 7;
				// The whole hero moves, never cropping the text embedded in the supplied banner.
				const movement =
					mode === 'hero'
						? window.scrollY * 0.075
						: (window.innerHeight / 2 - (rect.top - previous + rect.height / 2)) * 0.035;
				offset = Math.max(-limit, Math.min(limit, movement));
			}
			previous = offset;
			node.style.setProperty('--parallax-offset', offset + 'px');
		}
		function schedule() {
			if (!frame) frame = window.requestAnimationFrame(render);
		}
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		media.addEventListener('change', schedule);
		schedule();
		return () => {
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			media.removeEventListener('change', schedule);
			if (frame) window.cancelAnimationFrame(frame);
			node.style.removeProperty('--parallax-offset');
		};
	};
}
