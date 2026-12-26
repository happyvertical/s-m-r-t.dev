<script lang="ts">
	import { siteUrl } from '$lib/site';
	import Callout from '$lib/components/Callout.svelte';
	import CodeBlock from '$lib/components/CodeBlock.svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { toAnchorId } from '$lib/data/anchors';
	import { domainPath } from '$lib/data/domains';

	let { data } = $props();
</script>

<SEO
	title={data.domain.seoTitle}
	description={data.domain.lede}
	url={siteUrl(domainPath(data.domain.slug))}
/>

<article class="domain-page">
	<header class="hero">
		<a class="back-link" href="/domains">← All platform domains</a>
		<p class="kicker">{data.domain.layerLabel}</p>
		<h1>{data.domain.heroHeading}</h1>
		<p class="lede">{data.domain.lede}</p>

		<ul class="readiness-banner" aria-label="Domain readiness summary">
			{#each data.domain.readiness as group (group.status)}
				<li>
					<span class="badge" data-readiness={group.status}>{group.status}</span>
					<span>{group.summary}</span>
				</li>
			{/each}
		</ul>
	</header>

	<section class="block" aria-labelledby="problems-eliminated">
		<h2 id="problems-eliminated">Problems this domain eliminates</h2>
		<div class="table-wrap">
			<table>
				<thead>
					<tr>
						<th scope="col">Without smrt</th>
						<th scope="col">With smrt</th>
					</tr>
				</thead>
				<tbody>
					{#each data.domain.problems as row (row.problem)}
						<tr>
							<td>{row.problem}</td>
							<td>{row.solution}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	{#if data.domain.boundaryPlanes?.length}
		<section class="block" aria-labelledby="boundary-planes">
			<h2 id="boundary-planes">Three-plane trust and safety boundary</h2>
			<div class="plane-grid">
				{#each data.domain.boundaryPlanes as item (item.plane)}
					<div class="plane-card">
						<h3>{item.plane}</h3>
						<p class="plane-audience">{item.audience}</p>
						<p class="plane-trust">{item.trustBoundary}</p>
						<div class="chip-row">
							{#each item.packages as pkg (pkg)}
								<code class="pkg-chip">{`@happyvertical/${pkg}`}</code>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</section>
	{/if}

	<section class="block" aria-labelledby="architecture-surfaces">
		<h2 id="architecture-surfaces">Architecture & key surfaces</h2>
		<div class="section-stack">
			{#each data.domain.sections as section (section.title)}
				<section class="surface-card" id={toAnchorId(section.title)}>
					<div class="surface-head">
						<h3>{section.title}</h3>
						{#if section.status}
							<span class="badge" data-readiness={section.status}>{section.status}</span>
						{/if}
					</div>
					<p class="surface-summary">{section.summary}</p>
					<ul>
						{#each section.points as point (point)}
							<li>{point}</li>
						{/each}
					</ul>
					<div class="chip-row">
						{#each section.packages as pkg (pkg)}
							<code class="pkg-chip">{`@happyvertical/${pkg}`}</code>
						{/each}
					</div>
				</section>
			{/each}
		</div>
	</section>

	<section class="block" aria-labelledby="verified-example">
		<h2 id="verified-example">Verified example</h2>
		<p class="section-copy">{data.domain.example.summary}</p>
		<CodeBlock
			code={data.domain.example.code}
			filename={data.domain.example.filename}
			lang={data.domain.example.lang}
		/>
	</section>

	<section class="block" aria-labelledby="boundaries-caveats">
		<h2 id="boundaries-caveats">Boundaries & caveats</h2>
		{#each data.domain.caveats as callout (callout.body)}
			<Callout variant={callout.variant} title={callout.title} body={callout.body} />
		{/each}

		{#if data.domain.exclusions?.length}
			<div class="exclusions">
				<h3>Excluded from active showcase</h3>
				<ul>
					{#each data.domain.exclusions as item (item.name)}
						<li>
							<code>{item.name}</code>
							<span class="badge" data-readiness={item.status}>{item.status}</span>
							<span>{item.note}</span>
						</li>
					{/each}
				</ul>
			</div>
		{/if}
	</section>

	<section class="block" aria-labelledby="package-index">
		<h2 id="package-index">Package & readiness inventory</h2>
		<div class="table-wrap">
			<table>
				<thead>
					<tr>
						<th scope="col">Package / Surface</th>
						<th scope="col">Provenance</th>
						<th scope="col">Readiness</th>
						<th scope="col">Role</th>
					</tr>
				</thead>
				<tbody>
					{#each data.domain.packageInventory as pkg (pkg.name)}
						<tr>
							<td>
								{#if pkg.href}
									<a class="pkg-link" href={pkg.href}><code>{pkg.name}</code></a>
								{:else}
									<code>{pkg.name}</code>
								{/if}
							</td>
							<td class="provenance-cell">{pkg.provenance}</td>
							<td><span class="badge" data-readiness={pkg.status}>{pkg.status}</span></td>
							<td>{pkg.role}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>

	<section class="block" aria-labelledby="next-steps">
		<h2 id="next-steps">Next steps</h2>
		<div class="related-grid">
			{#each data.domain.relatedDocs as doc (doc.href)}
				<a class="related-card" href={doc.href}>
					<strong>{doc.label}</strong>
					<span>{doc.description}</span>
				</a>
			{/each}
		</div>
	</section>
</article>

<style>
	.domain-page {
		width: min(1040px, 100% - 32px);
		margin-inline: auto;
		padding-bottom: 88px;
		color: var(--site-ink);
		font-family: var(--site-font-sans);
	}

	.hero {
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding-block: 48px 36px;
		border-bottom: 1px solid var(--site-line);
	}

	.back-link {
		align-self: flex-start;
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		text-decoration: none;
	}

	.back-link:hover {
		color: var(--site-accent);
	}

	.kicker {
		margin-top: 8px;
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.76rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2rem, 4.6vw, 3.1rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.06;
	}

	.lede {
		max-width: 66ch;
		color: var(--site-muted);
		font-size: 1.04rem;
		line-height: 1.65;
	}

	.readiness-banner {
		display: grid;
		gap: 10px;
		margin: 8px 0 0;
		padding: 16px;
		list-style: none;
		border: 1px solid var(--site-line);
		border-radius: var(--site-radius-md);
		background: var(--site-surface);
	}

	.readiness-banner li {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 10px;
		font-size: 0.9rem;
		line-height: 1.55;
	}

	.block {
		padding-top: 48px;
	}

	h2 {
		margin-bottom: 16px;
		font-family: var(--site-font-display);
		font-size: clamp(1.38rem, 2.6vw, 1.82rem);
		font-weight: 700;
		letter-spacing: -0.025em;
	}

	.section-copy {
		margin-bottom: 12px;
		color: var(--site-muted);
		line-height: 1.6;
	}

	.table-wrap {
		overflow-x: auto;
		border: 1px solid var(--site-line);
		border-radius: var(--site-radius-md);
		background: var(--site-surface);
	}

	table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
		font-size: 0.9rem;
	}

	th,
	td {
		padding: 12px 16px;
		border-bottom: 1px solid var(--site-line);
		vertical-align: top;
		line-height: 1.55;
	}

	tr:last-child td {
		border-bottom: 0;
	}

	th {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.provenance-cell {
		color: var(--site-muted);
		font-size: 0.84rem;
		white-space: nowrap;
	}

	.plane-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
	}

	.plane-card,
	.surface-card,
	.exclusions,
	.related-card {
		border: 1px solid var(--site-line);
		border-radius: var(--site-radius-md);
		background: var(--site-surface);
	}

	.plane-card {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 20px;
	}

	.plane-card h3,
	.surface-head h3,
	.exclusions h3 {
		font-family: var(--site-font-display);
		font-size: 1.08rem;
		font-weight: 700;
	}

	.plane-audience {
		color: var(--site-muted);
		font-size: 0.86rem;
		line-height: 1.5;
	}

	.plane-trust {
		font-size: 0.9rem;
		line-height: 1.55;
	}

	.section-stack {
		display: grid;
		gap: 16px;
	}

	.surface-card {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 22px;
	}

	.surface-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 10px;
	}

	.surface-summary {
		color: var(--site-muted);
		line-height: 1.6;
	}

	.surface-card ul,
	.exclusions ul {
		margin: 0;
		padding-left: 1.25rem;
		display: grid;
		gap: 8px;
		line-height: 1.6;
	}

	.chip-row {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-top: 4px;
	}

	.pkg-chip {
		padding: 3px 8px;
		border: 1px solid var(--site-line);
		border-radius: 6px;
		background: var(--site-sunken);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
		color: var(--site-ink);
	}

	.exclusions {
		margin-top: 16px;
		padding: 18px 20px;
	}

	.exclusions h3 {
		margin-bottom: 10px;
	}

	.exclusions li {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 8px;
		list-style: none;
	}

	.exclusions ul {
		padding-left: 0;
	}

	.pkg-link {
		color: var(--site-accent);
		text-decoration: none;
	}

	.pkg-link:hover {
		text-decoration: underline;
	}

	.related-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
		gap: 14px;
	}

	.related-card {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 18px;
		color: inherit;
		text-decoration: none;
		transition: border-color 0.15s ease;
	}

	.related-card:hover {
		border-color: var(--site-accent);
	}

	.related-card strong {
		color: var(--site-accent);
		font-size: 0.96rem;
	}

	.related-card span {
		color: var(--site-muted);
		font-size: 0.86rem;
		line-height: 1.5;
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
		white-space: nowrap;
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

	@media (max-width: 860px) {
		.plane-grid {
			grid-template-columns: 1fr;
		}
		.provenance-cell {
			white-space: normal;
		}
	}
</style>
