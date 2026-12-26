<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import { domainLayers, domainPath, domains, readinessDefinitions } from '$lib/data/domains';
</script>

<SEO
	title="Platform domains"
	description="Built-in assistant (smrt-chat), background harness (smrt-harness), role-bound agent permissions, and seven platform domains with explicit readiness badges."
	url={siteUrl('/domains')}
/>

<article class="domains-page">
	<header class="hero">
		<p class="kicker">Domains</p>
		<h1>Built-in assistant, agent permissions, and seven platform domains</h1>
		<p class="lede">
			Start with core models, tracked AI, a built-in in-app assistant (<code>smrt-chat</code>),
			background worker orchestration (<code>smrt-harness</code>), and role-bound agent
			permissions—then turn on only the capability and operations modules your app needs, each
			badged by readiness.
		</p>
	</header>

	{#each domainLayers as layer (layer.id)}
		<section class="layer-section" aria-labelledby="layer-{layer.id}">
			<div class="section-head">
				<h2 id="layer-{layer.id}">{layer.label}</h2>
				<p>{layer.summary}</p>
			</div>

			<div class="domain-grid">
				{#each domains.filter((item) => item.layer === layer.id) as domain (domain.slug)}
					<a class="domain-card" href={domainPath(domain.slug)}>
						<div class="card-top">
							<span class="layer-tag">{domain.layerLabel}</span>
							<div class="badge-row">
								{#each domain.readiness as group (group.status)}
									<span class="badge" data-readiness={group.status}>{group.status}</span>
								{/each}
							</div>
						</div>
						<h3>{domain.navTitle}</h3>
						<p class="card-lede">{domain.lede}</p>
						<div class="card-footer">
							<span class="pkg-count">{domain.packageInventory.length} tracked surfaces</span>
							<span class="arrow" aria-hidden="true">Explore →</span>
						</div>
					</a>
				{/each}
			</div>
		</section>
	{/each}

	<section class="readiness-section" aria-labelledby="readiness-contract">
		<div class="section-head">
			<h2 id="readiness-contract">Readiness contract</h2>
			<p>
				Every domain overview and package table uses the same five maturity labels so experimental
				and external capabilities stay clearly distinguished from stable surfaces.
			</p>
		</div>
		<dl class="readiness-grid">
			{#each readinessDefinitions as item (item.status)}
				<div class="readiness-card">
					<dt>
						<span class="badge" data-readiness={item.status}>{item.status}</span>
					</dt>
					<dd>{item.summary}</dd>
				</div>
			{/each}
		</dl>
	</section>
</article>

<style>
	.domains-page {
		width: min(1120px, 100% - 32px);
		margin-inline: auto;
		padding-bottom: 88px;
		color: var(--site-ink);
		font-family: var(--site-font-sans);
	}

	.hero {
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding-block: 56px 40px;
		border-bottom: 1px solid var(--site-line);
	}

	.kicker,
	.layer-tag {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2.1rem, 5vw, 3.3rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.05;
	}

	.lede {
		max-width: 62ch;
		color: var(--site-muted);
		font-size: 1.05rem;
		line-height: 1.65;
	}

	.layer-section,
	.readiness-section {
		padding-top: 48px;
	}

	.section-head {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-bottom: 22px;
	}

	h2 {
		font-family: var(--site-font-display);
		font-size: clamp(1.4rem, 2.8vw, 1.9rem);
		font-weight: 700;
		letter-spacing: -0.025em;
	}

	.section-head p {
		max-width: 64ch;
		color: var(--site-muted);
		line-height: 1.6;
	}

	.domain-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
		gap: 16px;
	}

	.domain-card {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 22px;
		border: 1px solid var(--site-line);
		border-radius: var(--site-radius-md);
		background: var(--site-surface);
		color: inherit;
		text-decoration: none;
		transition:
			border-color 0.15s ease,
			transform 0.15s ease;
	}

	.domain-card:hover {
		border-color: var(--site-accent);
		transform: translateY(-2px);
	}

	.card-top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}

	.badge-row {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.domain-card h3 {
		font-family: var(--site-font-display);
		font-size: 1.24rem;
		font-weight: 700;
		letter-spacing: -0.02em;
	}

	.card-lede {
		color: var(--site-muted);
		font-size: 0.92rem;
		line-height: 1.6;
	}

	.card-footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		margin-top: auto;
		padding-top: 10px;
		border-top: 1px solid var(--site-line);
		font-family: var(--site-font-mono);
		font-size: 0.76rem;
	}

	.pkg-count {
		color: var(--site-muted);
	}

	.arrow {
		color: var(--site-accent);
		font-weight: 700;
	}

	.readiness-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
		gap: 14px;
	}

	.readiness-card {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 16px;
		border: 1px solid var(--site-line);
		border-radius: var(--site-radius-md);
		background: var(--site-surface);
	}

	.readiness-card dd {
		margin: 0;
		color: var(--site-muted);
		font-size: 0.88rem;
		line-height: 1.55;
	}

	.badge {
		display: inline-flex;
		align-items: center;
		padding: 2px 8px;
		border-radius: 999px;
		font-family: var(--site-font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.03em;
		text-transform: uppercase;
		background: var(--site-neutral-soft);
		color: var(--site-neutral);
	}

	.badge[data-readiness='Stable'] {
		background: var(--site-ok-soft);
		color: var(--site-ok);
	}

	.badge[data-readiness='Preview'] {
		background: var(--site-accent-soft);
		color: var(--site-accent-strong);
	}

	.badge[data-readiness='Experimental'] {
		background: var(--site-warn-soft);
		color: var(--site-warn);
	}

	.badge[data-readiness='Deprecated'] {
		background: var(--site-neutral-soft);
		color: var(--site-neutral);
	}

	.badge[data-readiness='Roadmap / External'] {
		background: var(--site-danger-soft);
		color: var(--site-danger);
	}

	@media (max-width: 720px) {
		.hero {
			padding-block: 36px 28px;
		}
		.domain-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
