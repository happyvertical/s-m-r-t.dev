<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import {
		packageCategories,
		packageStatusLabels,
		packages,
		packagesInCategory,
		type PackageCategory
	} from '$lib/data/packages';
	import { getPlaygroundEntries } from '$lib/data/playgrounds';
	import type { CanonicalReadiness } from '$lib/data/readiness';
	import { SMRT_VERSION } from '$lib/version';

	type SurfaceFilter = 'components' | 'playground' | 'rest' | 'mcp' | 'webmcp' | 'cli';

	const readinessOptions: readonly CanonicalReadiness[] = [
		'Stable',
		'Preview',
		'Experimental',
		'Deprecated',
		'Internal'
	];

	const surfaceOptions: { id: SurfaceFilter; label: string }[] = [
		{ id: 'components', label: 'Has components' },
		{ id: 'playground', label: 'Has playground' },
		{ id: 'rest', label: 'REST' },
		{ id: 'mcp', label: 'MCP' },
		{ id: 'webmcp', label: 'WebMCP' },
		{ id: 'cli', label: 'CLI' }
	];

	let query = $state('');
	let activeCategory = $state<'All' | PackageCategory>('All');
	let activeReadiness = $state<'All' | CanonicalReadiness>('All');
	let activeSurface = $state<'All' | SurfaceFilter>('All');
	const normalizedQuery = $derived(query.trim().toLowerCase());

	function matchesSurfaceFilter(pkg: (typeof packages)[number], surface: SurfaceFilter): boolean {
		const hasGenerated = Boolean(pkg.exampleResource);
		switch (surface) {
			case 'components':
				return pkg.components.length > 0;
			case 'playground':
				return getPlaygroundEntries(pkg.slug).length > 0;
			case 'rest':
			case 'mcp':
			case 'cli':
				return hasGenerated;
			case 'webmcp':
				return hasGenerated || pkg.slug === 'smrt-web' || pkg.slug === 'smrt-core';
		}
	}

	const visiblePackages = $derived(
		packages.filter((pkg) => {
			const matchesCategory = activeCategory === 'All' || pkg.category === activeCategory;
			const matchesReadiness = activeReadiness === 'All' || pkg.readiness === activeReadiness;
			const matchesSurface = activeSurface === 'All' || matchesSurfaceFilter(pkg, activeSurface);
			const matchesQuery =
				!normalizedQuery ||
				pkg.name.toLowerCase().includes(normalizedQuery) ||
				pkg.summary.toLowerCase().includes(normalizedQuery) ||
				pkg.components.some((component) => component.toLowerCase().includes(normalizedQuery)) ||
				getPlaygroundEntries(pkg.slug).some((entry) =>
					entry.toLowerCase().includes(normalizedQuery)
				);
			return matchesCategory && matchesReadiness && matchesSurface && matchesQuery;
		})
	);
</script>

<SEO
	title="Packages"
	description="Browse every package in the smrt framework—filter by category, readiness badge, exported components, playground entries, and generated interfaces."
	url={siteUrl('/packages')}
/>

<article class="packages-index">
	<div class="wrap">
		<header class="hero">
			<div class="hero-copy">
				<p class="kicker">Packages · {SMRT_VERSION}</p>
				<h1>Browse every package in the framework.</h1>
				<p class="sub">
					Filter by category or search for a capability, Svelte component, or playground view. Open
					any package to inspect its exports and how its models appear across REST, MCP, WebMCP, and
					CLI. Looking for a guided tour first? Read <a href="/why/building-blocks"
						>how the six building-block families fit together</a
					>.
				</p>
			</div>
			<dl class="stats">
				<div>
					<dt>Packages</dt>
					<dd>{packages.length}</dd>
				</div>
				<div>
					<dt>Release</dt>
					<dd>{SMRT_VERSION}</dd>
				</div>
			</dl>
		</header>

		<section class="package-tools" aria-label="Filter packages">
			<label class="search-box">
				<span>Search</span>
				<input bind:value={query} placeholder="Search packages, capabilities, or components…" />
			</label>
			<div class="category-filters" role="group" aria-label="Filter by category">
				<button
					type="button"
					class:active={activeCategory === 'All'}
					onclick={() => (activeCategory = 'All')}
				>
					All <span>{packages.length}</span>
				</button>
				{#each packageCategories as category (category)}
					<button
						type="button"
						class:active={activeCategory === category}
						onclick={() => (activeCategory = category)}
					>
						{category} <span>{packagesInCategory(category).length}</span>
					</button>
				{/each}
			</div>
			<div class="secondary-filters">
				<div class="category-filters" role="group" aria-label="Filter by readiness">
					<button
						type="button"
						class:active={activeReadiness === 'All'}
						onclick={() => (activeReadiness = 'All')}
					>
						All readiness
					</button>
					{#each readinessOptions as readiness (readiness)}
						<button
							type="button"
							class:active={activeReadiness === readiness}
							onclick={() => (activeReadiness = readiness)}
						>
							{readiness}
							<span>{packages.filter((pkg) => pkg.readiness === readiness).length}</span>
						</button>
					{/each}
				</div>
				<div
					class="category-filters"
					role="group"
					aria-label="Filter by capabilities and interfaces"
				>
					<button
						type="button"
						class:active={activeSurface === 'All'}
						onclick={() => (activeSurface = 'All')}
					>
						All capabilities
					</button>
					{#each surfaceOptions as surface (surface.id)}
						<button
							type="button"
							class:active={activeSurface === surface.id}
							onclick={() => (activeSurface = surface.id)}
						>
							{surface.label}
							<span>{packages.filter((pkg) => matchesSurfaceFilter(pkg, surface.id)).length}</span>
						</button>
					{/each}
				</div>
			</div>
		</section>

		<section class="package-results" aria-live="polite">
			<div class="results-meta">
				<span>{visiblePackages.length} packages matching</span>
				<span>Overview · Components · Playground · REST · MCP · WebMCP · CLI</span>
			</div>

			{#each packageCategories as category (category)}
				{@const categoryPackages = visiblePackages.filter((pkg) => pkg.category === category)}
				{#if categoryPackages.length}
					<div class="category-section">
						<div class="category-title">
							<h2>{category}</h2>
							<span>{categoryPackages.length}</span>
						</div>
						<div class="package-list">
							{#each categoryPackages as pkg (pkg.slug)}
								<a class="pkg-row" href={`/docs/reference/packages/${pkg.slug}`}>
									<div class="package-name">
										<code>{pkg.name}</code>
										{#if pkg.status !== 'private'}<span>v{pkg.version}</span>{/if}
										<em class="readiness" data-readiness={pkg.readiness}>{pkg.readiness}</em>
										{#if pkg.status === 'stub'}
											<em class="stub">{packageStatusLabels.stub}</em>
										{/if}
									</div>
									<p>{pkg.summary}</p>
									<div class="package-shape">
										{#if getPlaygroundEntries(pkg.slug).length}
											<span>{getPlaygroundEntries(pkg.slug).length} playground entries</span>
										{:else if pkg.components.length}
											<span
												>{pkg.components.length}
												{pkg.components.length === 1 ? 'component' : 'components'}</span
											>
										{:else}
											<span>{pkg.kind}</span>
										{/if}
										<b>→</b>
									</div>
								</a>
							{/each}
						</div>
					</div>
				{/if}
			{/each}

			{#if !visiblePackages.length}
				<p class="empty">No packages match "{query}". Clear the search box to see all packages.</p>
			{/if}
		</section>
	</div>
</article>

<style>
	.packages-index {
		padding-bottom: 72px;
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		line-height: 1.6;
	}
	.wrap {
		width: min(1140px, 100% - 32px);
		margin-inline: auto;
	}

	.hero {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: end;
		gap: 20px 36px;
		padding-block: 44px 32px;
	}
	.hero-copy {
		max-width: 46em;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.kicker {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
	}
	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2rem, 4.2vw, 3.1rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.06;
	}
	.sub {
		color: var(--site-muted);
		font-size: 1rem;
	}
	.sub a {
		color: var(--site-accent);
		font-weight: 600;
		text-decoration: none;
	}
	.sub a:hover {
		text-decoration: underline;
	}
	.stats {
		display: flex;
		gap: 24px;
		margin: 0;
		padding: 14px 20px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.stats dt {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
		text-transform: uppercase;
	}
	.stats dd {
		margin: 2px 0 0;
		font-family: var(--site-font-display);
		font-size: 1.15rem;
		font-weight: 700;
	}

	.package-tools {
		display: flex;
		flex-direction: column;
		gap: 14px;
		margin-bottom: 24px;
	}
	.search-box {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 10px 14px;
		border: 1px solid var(--site-line-strong);
		border-radius: 12px;
		background: var(--site-surface);
	}
	.search-box span {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.75rem;
		text-transform: uppercase;
	}
	.search-box input {
		flex: 1;
		border: 0;
		background: transparent;
		color: var(--site-ink);
		font: inherit;
		outline: none;
	}
	.category-filters {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.secondary-filters {
		display: flex;
		flex-wrap: wrap;
		gap: 10px 18px;
	}
	.category-filters button {
		padding: 6px 12px;
		border: 1px solid var(--site-line-strong);
		border-radius: 999px;
		background: var(--site-surface);
		color: var(--site-muted);
		font-size: 0.84rem;
		font-weight: 600;
		cursor: pointer;
	}
	.category-filters button span {
		margin-left: 4px;
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
	}
	.category-filters button.active {
		border-color: var(--site-fill);
		background: var(--site-fill);
		color: var(--site-on-fill);
	}

	.results-meta {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 8px;
		padding-bottom: 12px;
		border-bottom: 1px solid var(--site-line);
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.76rem;
	}
	.category-section {
		margin-top: 28px;
	}
	.category-title {
		display: flex;
		align-items: baseline;
		gap: 10px;
		margin-bottom: 12px;
	}
	.category-title h2 {
		font-family: var(--site-font-display);
		font-size: 1.25rem;
		font-weight: 700;
	}
	.category-title span {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
	}
	.package-list {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 12px;
	}
	.pkg-row {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 16px 18px;
		border: 1px solid var(--site-line);
		border-radius: 12px;
		background: var(--site-surface);
		color: inherit;
		text-decoration: none;
	}
	.pkg-row:hover {
		border-color: var(--site-accent);
	}
	.package-name {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		font-size: 0.85rem;
	}
	.package-name code {
		font-family: var(--site-font-mono);
		font-weight: 600;
		color: var(--site-ink);
	}
	.package-name span {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
	}
	.readiness,
	.stub {
		padding: 1px 8px;
		border-radius: 999px;
		background: var(--site-sunken);
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.7rem;
		font-style: normal;
		font-weight: 700;
	}
	.readiness[data-readiness='Stable'] {
		background: var(--site-ok-soft);
		color: var(--site-ok);
	}
	.readiness[data-readiness='Preview'] {
		background: var(--site-warn-soft);
		color: var(--site-warn);
	}
	.pkg-row p {
		color: var(--site-muted);
		font-size: 0.9rem;
	}
	.package-shape {
		margin-top: auto;
		display: flex;
		justify-content: space-between;
		align-items: center;
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.76rem;
	}
	.empty {
		padding: 32px 0;
		color: var(--site-muted);
	}

	@media (max-width: 900px) {
		.package-list {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
