<script lang="ts">
	let open = $state(false);
	let copied = $state(false);
	let url = $state('');
	function reveal() {
		open = !open;
		if (open) url = new URL('/', window.location.href).href;
	}
	function download() {
		const file = new Blob(['[InternetShortcut]\r\nURL=' + url + '\r\n'], {
			type: 'application/internet-shortcut'
		});
		const objectUrl = URL.createObjectURL(file);
		const a = document.createElement('a');
		a.href = objectUrl;
		a.download = 'The Misfit Manual.url';
		a.click();
		setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
	}
	async function copy() {
		try {
			await navigator.clipboard.writeText(url);
			copied = true;
		} catch {
			copied = false;
		}
	}
</script>

<section class="shortcut-panel" id="shortcut">
	<div>
		<h2>Keep the Misfits close</h2>
		<p>Open the guide directly from your desktop or phone. No app installation.</p>
	</div>
	<button class="secondary" aria-expanded={open} onclick={reveal}>Create Website Shortcut</button>
	{#if open}
		<div class="shortcut-options">
			<p>
				Choose the shortcut method for your device. Browsers don't allow a site to place files on
				your desktop automatically.
			</p>
			{#if url.includes('localhost') || url.includes('127.0.0.1')}<p class="gold">
					You're on a local preview. This shortcut works only while your local server is running.
					Create a new one after publishing.
				</p>{/if}
			<div class="button-row">
				<button class="primary" onclick={download}>Download Windows .url</button><button
					class="secondary"
					onclick={copy}
				>
					{copied ? 'Copied!' : 'Copy homepage link'}
				</button>
			</div>
			<label>Website address <input readonly value={url} /></label>
			<ul>
				<li><strong>Windows:</strong> move the downloaded .url file to your desktop.</li>
				<li><strong>Mac:</strong> drag the website address from your browser to the desktop.</li>
				<li>
					<strong>iPhone:</strong> Safari → Share → Add to Home Screen; disable Open as Web App if offered.
				</li>
				<li>
					<strong>Android:</strong> use your browser's Add to Home Screen / Create shortcut option if
					available. Choose shortcut rather than Install.
				</li>
			</ul>
		</div>
	{/if}
</section>
