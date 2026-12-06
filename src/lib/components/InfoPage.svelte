<script lang="ts">
	import type { Snippet } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { siteUrl } from '$lib/site';

	interface Props {
		path: string;
		title: string;
		description: string;
		children: Snippet;
	}

	let { path, title, description, children }: Props = $props();
</script>

<SEO {title} {description} url={siteUrl(path)} />

<article class="info">
	<h1>{title}</h1>
	{@render children()}
</article>

<style>
	.info {
		width: min(760px, 100% - 32px);
		margin: 0 auto;
		padding: 56px 0 64px;
		color: var(--site-ink);
		line-height: 1.6;
	}
	.info :global(h1) {
		margin: 0 0 20px;
		font-size: clamp(2rem, 5vw, 3.25rem);
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 1;
	}
	.info :global(h2) {
		margin: 36px 0 8px;
		font-size: 1.25rem;
	}
	.info :global(a) {
		color: var(--site-accent);
	}
	.info :global(img) {
		max-width: 100%;
		height: auto;
	}
</style>
