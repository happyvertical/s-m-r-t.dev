<script lang="ts">
	import InfoPage from '$lib/components/InfoPage.svelte';
</script>

<InfoPage
	path="/brand"
	title="Brand kit"
	description="smrt logos in light, dark and single-color versions, free to use when referring to the project."
>
	<p>
		The icon, wordmark and full lockup, each in light, dark and mono. Use the light files on light
		backgrounds and the dark files on dark ones. Keep clear space around the mark and do not recolor
		or stretch it. The software is MIT licensed; the name and logo identify the project.
	</p>
	<ul class="grid">
		<li>
			<img src="/brand/smrt-icon-dark.svg" alt="smrt-icon-dark" width="160" /><br /><a
				href="/brand/smrt-icon-dark.svg">SVG</a
			>
			· <a href="/brand/smrt-icon-dark.png">PNG</a>
		</li>
		<li>
			<img src="/brand/smrt-icon-light.svg" alt="smrt-icon-light" width="160" /><br /><a
				href="/brand/smrt-icon-light.svg">SVG</a
			>
			· <a href="/brand/smrt-icon-light.png">PNG</a>
		</li>
		<li>
			<img src="/brand/smrt-icon-mono.svg" alt="smrt-icon-mono" width="160" /><br /><a
				href="/brand/smrt-icon-mono.svg">SVG</a
			>
			· <a href="/brand/smrt-icon-mono.png">PNG</a>
		</li>
		<li>
			<img src="/brand/smrt-logo-full-dark.svg" alt="smrt-logo-full-dark" width="160" /><br /><a
				href="/brand/smrt-logo-full-dark.svg">SVG</a
			>
			· <a href="/brand/smrt-logo-full-dark.png">PNG</a>
		</li>
		<li>
			<img src="/brand/smrt-logo-full-light.svg" alt="smrt-logo-full-light" width="160" /><br /><a
				href="/brand/smrt-logo-full-light.svg">SVG</a
			>
			· <a href="/brand/smrt-logo-full-light.png">PNG</a>
		</li>
		<li>
			<img src="/brand/smrt-logo-full-mono.svg" alt="smrt-logo-full-mono" width="160" /><br /><a
				href="/brand/smrt-logo-full-mono.svg">SVG</a
			>
			· <a href="/brand/smrt-logo-full-mono.png">PNG</a>
		</li>
		<li>
			<img src="/brand/smrt-wordmark-dark.svg" alt="smrt-wordmark-dark" width="160" /><br /><a
				href="/brand/smrt-wordmark-dark.svg">SVG</a
			>
			· <a href="/brand/smrt-wordmark-dark.png">PNG</a>
		</li>
		<li>
			<img src="/brand/smrt-wordmark-light.svg" alt="smrt-wordmark-light" width="160" /><br /><a
				href="/brand/smrt-wordmark-light.svg">SVG</a
			>
			· <a href="/brand/smrt-wordmark-light.png">PNG</a>
		</li>
		<li>
			<img src="/brand/smrt-wordmark-mono.svg" alt="smrt-wordmark-mono" width="160" /><br /><a
				href="/brand/smrt-wordmark-mono.svg">SVG</a
			>
			· <a href="/brand/smrt-wordmark-mono.png">PNG</a>
		</li>
	</ul>
</InfoPage>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
		gap: 16px;
		padding: 0;
		list-style: none;
	}
	.grid li {
		padding: 12px;
		border: 1px solid var(--site-line);
		border-radius: 8px;
		text-align: center;
	}
</style>
