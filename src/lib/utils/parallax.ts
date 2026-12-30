// Animate only transparent artwork inside the banner, not the banner itself.
export function parallax(layer: 'emblem' | 'wordmark') {
	return (node: HTMLElement) => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		let frame = 0;

		function render() {
			frame = 0;
			// The parent is stationary relative to the page and defines the clipping area.
			const bannerHeight = node.parentElement?.clientHeight ?? 0;
			const distance = Math.max(0, window.scrollY);
			const progress = Math.min(1, distance / Math.max(1, bannerHeight * 0.6));
			const depth = layer === 'emblem' ? 0.105 : 0.04;
			const offset = media.matches ? 0 : progress * bannerHeight * depth;
			node.style.setProperty('--parallax-offset', offset + 'px');
		}

		function schedule() {
			if (!frame) frame = window.requestAnimationFrame(render);
		}

		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		media.addEventListener('change', schedule);
		const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
		if (node.parentElement) observer?.observe(node.parentElement);
		schedule();

		return () => {
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			media.removeEventListener('change', schedule);
			observer?.disconnect();
			if (frame) window.cancelAnimationFrame(frame);
			node.style.removeProperty('--parallax-offset');
		};
	};
}
