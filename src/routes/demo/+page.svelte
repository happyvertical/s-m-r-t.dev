<script lang="ts">
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import SEO from '$lib/components/SEO.svelte';
	import { siteUrl } from '$lib/site';
	import {
		customPlannerHref,
		isMappable,
		loadSelection,
		normalizeSelection,
		recipesFor,
		saveSelection,
		splitSelection
	} from '$lib/build-handoff';
	import {
		cookbookCategories,
		demoCookbooks,
		filterDemoCookbooks,
		type CookbookCategoryId
	} from '$lib/data/demo-cookbooks';
	import {
		featureSections,
		features,
		featuresInSection,
		getFeature,
		packageReferenceUrl,
		type FeatureSectionId
	} from '$lib/data/features';
	import { isSetOn, toggleSet } from '$lib/group-selection';

	type DemoMode = 'cookbooks' | 'custom';

	let mode = $state<DemoMode>('cookbooks');

	// Cookbook index filter state
	let cookbookQuery = $state('');
	let cookbookCategory = $state<CookbookCategoryId>('all');

	const visibleCookbooks = $derived(filterDemoCookbooks(cookbookQuery, cookbookCategory));
	const categoryCounts = $derived(
		Object.fromEntries(
			cookbookCategories.map((cat) => [
				cat.id,
				cat.id === 'all'
					? demoCookbooks.length
					: demoCookbooks.filter((item) => item.group === cat.id).length
			])
		) as Record<CookbookCategoryId, number>
	);

	// Custom stack chooser state
	let selectedIds = $state<string[]>([]);
	let customQuery = $state('');
	let activeSectionFilter = $state<FeatureSectionId | 'all'>('all');

	const split = $derived(splitSelection(selectedIds));
	const selectedRecipes = $derived(recipesFor(selectedIds));
	const selectedPackages = $derived(
		selectedIds
			.flatMap((id) => getFeature(id)?.packages ?? [])
			.filter((pkg, index, list) => list.indexOf(pkg) === index)
	);
	const unmappedWords = $derived(split.unmapped.map((id) => getFeature(id)?.word ?? id).join(', '));
	const customTargetHref = $derived(customPlannerHref(selectedIds));
	const blankPlannerHref = customPlannerHref();

	const filteredSections = $derived(
		featureSections
			.filter((section) => activeSectionFilter === 'all' || section.id === activeSectionFilter)
			.map((section) => {
				const needle = customQuery.trim().toLowerCase();
				const items = featuresInSection(section.id).filter((item) => {
					if (!needle) return true;
					const haystack = [item.word, item.hint, section.word, ...item.inTheBox, ...item.packages]
						.join(' ')
						.toLowerCase();
					return haystack.includes(needle);
				});
				return { section, items };
			})
			.filter((group) => group.items.length > 0)
	);

	function setMode(next: DemoMode) {
		mode = next;
		if (typeof window !== 'undefined') {
			const url = new URL(window.location.href);
			if (next === 'custom') url.searchParams.set('view', 'custom');
			else url.searchParams.delete('view');
			replaceState(`${url.pathname}${url.search}${url.hash}`, page.state);
		}
	}

	function toggleFeature(id: string) {
		const next = selectedIds.includes(id)
			? selectedIds.filter((item) => item !== id)
			: [...selectedIds, id];
		selectedIds = normalizeSelection(next);
		saveSelection(selectedIds);
	}

	function toggleSectionSet(sectionId: FeatureSectionId) {
		const next = toggleSet(selectedIds, sectionId);
		selectedIds = normalizeSelection(next);
		saveSelection(selectedIds);
	}

	function clearSelection() {
		selectedIds = [];
		saveSelection(selectedIds);
	}

	onMount(() => {
		selectedIds = loadSelection();
		const params = new URLSearchParams(window.location.search);
		if (params.get('view') === 'custom' || params.get('mode') === 'custom') {
			mode = 'custom';
		}
	});
</script>

<SEO
	title="Live app demos & cookbooks"
	description="Step into one of 16 ready-to-use example apps in your browser—each with menus, sample data, forms, reports, and an assistant you can talk to—or put together your own custom mix."
	url={siteUrl('/demo')}
/>

<article class="demo-page">
	<header class="wrap hero">
		<div class="hero-top">
			<div class="hero-copy">
				<p class="kicker">Live demos · Nothing to install</p>
				<h1>Try a working app — or put together your own.</h1>
				<p class="sub">
					Pick any cookbook below to step straight into a working app—with menus, realistic sample
					data, forms, reports, and <b>an assistant you can talk to</b>. Building something
					different? Switch to <b>Custom</b> to choose the pieces your project needs.
				</p>
			</div>

			<div class="mode-panel" aria-label="Choose demo path">
				<div class="mode-switch" role="group" aria-label="Demo view">
					<button
						type="button"
						class="mode-btn"
						class:active={mode === 'cookbooks'}
						aria-pressed={mode === 'cookbooks'}
						onclick={() => setMode('cookbooks')}
					>
						<span>Cookbooks</span>
						<span class="count-pill">{demoCookbooks.length}</span>
					</button>
					<button
						type="button"
						class="mode-btn"
						class:active={mode === 'custom'}
						aria-pressed={mode === 'custom'}
						onclick={() => setMode('custom')}
					>
						<span>Custom</span>
						{#if selectedIds.length > 0}
							<span class="count-pill">{selectedIds.length}</span>
						{/if}
					</button>
				</div>
				<a class="blank-link" href={blankPlannerHref}>Or start from an empty planner →</a>
			</div>
		</div>

		<aside class="assistant-callout" aria-labelledby="demo-assistant-heading">
			<div class="assistant-lead">
				<span class="icon-box accent" aria-hidden="true">
					<svg viewBox="0 0 24 24" width="21" height="21">
						<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4V6z" />
						<path d="M8 9h8M8 12h5" />
					</svg>
				</span>
				<div>
					<p class="callout-tag">An assistant in every app</p>
					<h2 id="demo-assistant-heading">Every app here has an assistant you can talk to.</h2>
					<p>
						Once you're inside an app, click the <b>chat bubble</b> in the top-right corner and ask it
						to do things for you—add a feature, rename a menu, switch the look, or help you get set up.
					</p>
				</div>
			</div>
			<div class="assistant-caveat">
				<p class="callout-tag">Good to know before you chat</p>
				<p>
					This site is just static web pages—there's no server behind the scenes. To try the chat
					here, your browser will offer to load a <b>small starter model</b> on your device (or
					connect to one you already run locally). It's great for a quick test drive, and
					<b>in a real app your assistant runs on a full-strength model that's much smarter.</b>
				</p>
			</div>
		</aside>
	</header>

	{#if mode === 'cookbooks'}
		<section class="wrap cookbooks-section" aria-labelledby="cookbooks-heading">
			<div class="toolbar">
				<div class="toolbar-head">
					<h2 id="cookbooks-heading">Pick a cookbook to open the app</h2>
					<p>Click any card and the whole app opens ready to use—no setup screens in the way.</p>
				</div>

				<div class="filters">
					<div class="chip-row" role="group" aria-label="Filter cookbooks by category">
						{#each cookbookCategories as cat (cat.id)}
							<button
								type="button"
								class="filter-chip"
								class:active={cookbookCategory === cat.id}
								aria-pressed={cookbookCategory === cat.id}
								onclick={() => (cookbookCategory = cat.id)}
							>
								{cat.label}
								<span class="chip-num">{categoryCounts[cat.id]}</span>
							</button>
						{/each}
					</div>

					<div class="search-box">
						<label class="sr" for="cookbook-search">Search cookbooks</label>
						<input
							id="cookbook-search"
							type="search"
							bind:value={cookbookQuery}
							placeholder="Search apps, workspaces, or capabilities…"
						/>
					</div>
				</div>
			</div>

			{#if visibleCookbooks.length === 0}
				<div class="empty-state" role="status">
					<p>No cookbooks matched “{cookbookQuery}”.</p>
					<div class="empty-actions">
						<button
							type="button"
							class="btn quiet"
							onclick={() => {
								cookbookQuery = '';
								cookbookCategory = 'all';
							}}
						>
							Reset filters
						</button>
						<button type="button" class="btn" onclick={() => setMode('custom')}>
							Put together your own mix →
						</button>
					</div>
				</div>
			{:else}
				<ul class="cookbook-grid">
					{#if cookbookCategory === 'all' && !cookbookQuery.trim()}
						<li class="cookbook-card custom-card">
							<div class="card-top">
								<span class="icon-box accent" aria-hidden="true">
									<svg viewBox="0 0 24 24" width="22" height="22">
										<path d="M12 5v14M5 12h14" />
									</svg>
								</span>
								<div class="card-titles">
									<span class="cat-badge">Start fresh</span>
									<h3>Build your own mix</h3>
								</div>
							</div>
							<p class="summary">
								Don't need one of the presets? Pick the features your project needs in plain
								English, see which smrt packages power them, and open your app in the planner.
							</p>
							<div class="meta-block">
								<span class="meta-label">Available to mix and match</span>
								<p class="meta-copy">
									{features.length} features across {featureSections.length} everyday areas — sales, inventory,
									projects, content, chat, approvals, and assistants.
								</p>
							</div>
							<div class="custom-card-actions">
								<button type="button" class="btn" onclick={() => setMode('custom')}>
									Pick features →
								</button>
								<a class="btn quiet" href={blankPlannerHref}>Empty planner</a>
							</div>
						</li>
					{/if}

					{#each visibleCookbooks as cookbook (cookbook.id)}
						<li>
							<a class="cookbook-card cookbook-link" href={cookbook.href}>
								<div class="card-top">
									<span class="icon-box" aria-hidden="true">
										<svg viewBox="0 0 24 24" width="22" height="22">
											{#each cookbook.iconPaths as d (d)}
												<path {d} />
											{/each}
										</svg>
									</span>
									<div class="card-titles">
										<span class="cat-badge">{cookbook.cookbookBadge}</span>
										<h3>{cookbook.cookbookName}</h3>
									</div>
								</div>

								<p class="summary">{cookbook.cookbookSummary}</p>

								{#if cookbook.workspaces.length > 0}
									<div class="meta-block">
										<span class="meta-label">Inside the menu</span>
										<ul class="workspace-pills" aria-label={`${cookbook.cookbookName} workspaces`}>
											{#each cookbook.workspaces as ws (ws)}
												<li>{ws}</li>
											{/each}
										</ul>
									</div>
								{/if}

								<div class="meta-block">
									<span class="meta-label">
										{cookbook.recipeLabels.length} features included
									</span>
									<p class="recipe-line">
										{cookbook.recipeLabels.slice(0, 5).join(' · ')}{cookbook.recipeLabels.length > 5
											? ` · +${cookbook.recipeLabels.length - 5} more`
											: ''}
									</p>
								</div>

								<div class="card-foot">
									<span class="assistant-pill">Includes chat assistant</span>
									<span class="launch-cta">Open app →</span>
								</div>
							</a>
						</li>
					{/each}
				</ul>
			{/if}
		</section>
	{:else}
		<section class="wrap custom-section" aria-labelledby="custom-heading">
			<div class="selection-bar" role="region" aria-label="Selected features summary">
				<div class="selection-info">
					{#if selectedIds.length === 0}
						<p class="selection-headline">
							<b>Nothing picked yet.</b> Tick any features below to pre-load your app, or jump straight
							into an empty planner.
						</p>
					{:else}
						<p class="selection-headline">
							<b
								>{selectedIds.length}
								{selectedIds.length === 1 ? 'feature' : 'features'} picked</b
							>
							<span>
								· {selectedRecipes.length}
								{selectedRecipes.length === 1 ? 'planner recipe' : 'planner recipes'} from
								{selectedPackages.length}
								{selectedPackages.length === 1 ? 'package' : 'packages'}
							</span>
						</p>
						<div class="selected-chips">
							{#each selectedIds as id (id)}
								{@const item = getFeature(id)}
								{#if item}
									<button
										type="button"
										class="picked-chip"
										aria-label={`Remove ${item.word}`}
										onclick={() => toggleFeature(id)}
									>
										<span>{item.word}</span>
										<span aria-hidden="true">×</span>
									</button>
								{/if}
							{/each}
							<button type="button" class="clear-btn" onclick={clearSelection}>Clear all</button>
						</div>
						{#if split.unmapped.length > 0}
							<p class="unmapped-note">
								Heads up: {unmappedWords}
								{split.unmapped.length === 1 ? "isn't" : "aren't"} a visual toggle in the browser planner
								yet—you can add {split.unmapped.length === 1 ? 'it' : 'them'} with one command once you
								create your project.
							</p>
						{/if}
					{/if}
				</div>

				<div class="selection-actions">
					{#if selectedIds.length > 0}
						<a class="btn" href={customTargetHref}>
							Open in planner ({split.mapped.length || selectedIds.length}) →
						</a>
					{:else}
						<a class="btn" href={blankPlannerHref}>Open empty planner →</a>
					{/if}
					<button type="button" class="btn quiet" onclick={() => setMode('cookbooks')}>
						← Back to cookbooks
					</button>
				</div>
			</div>

			<div class="toolbar">
				<div class="toolbar-head">
					<h2 id="custom-heading">Pick the features your app needs</h2>
					<p>
						Grouped by everyday jobs—each card shows what comes in the box and the smrt packages
						behind it.
					</p>
				</div>

				<div class="filters">
					<div class="chip-row" role="group" aria-label="Filter capabilities by area">
						<button
							type="button"
							class="filter-chip"
							class:active={activeSectionFilter === 'all'}
							aria-pressed={activeSectionFilter === 'all'}
							onclick={() => (activeSectionFilter = 'all')}
						>
							All areas
							<span class="chip-num">{features.length}</span>
						</button>
						{#each featureSections as section (section.id)}
							<button
								type="button"
								class="filter-chip"
								class:active={activeSectionFilter === section.id}
								aria-pressed={activeSectionFilter === section.id}
								onclick={() => (activeSectionFilter = section.id)}
							>
								{section.word}
							</button>
						{/each}
					</div>

					<div class="search-box">
						<label class="sr" for="capability-search">Filter capabilities or packages</label>
						<input
							id="capability-search"
							type="search"
							bind:value={customQuery}
							placeholder="Filter capabilities, models, or smrt-* packages…"
						/>
					</div>
				</div>
			</div>

			{#if filteredSections.length === 0}
				<div class="empty-state" role="status">
					<p>No capabilities matched “{customQuery}”.</p>
					<button
						type="button"
						class="btn quiet"
						onclick={() => {
							customQuery = '';
							activeSectionFilter = 'all';
						}}
					>
						Reset capability filters
					</button>
				</div>
			{:else}
				<div class="capability-sections">
					{#each filteredSections as group (group.section.id)}
						{@const sectionOn = isSetOn(
							{ has: (id) => selectedIds.includes(id) },
							group.section.id
						)}
						<section class="cap-group" aria-labelledby={`section-${group.section.id}`}>
							<div class="cap-group-head">
								<div>
									<h3 id={`section-${group.section.id}`}>{group.section.word}</h3>
									<p>{group.section.hint}</p>
								</div>
								<button
									type="button"
									class="set-btn"
									class:active={sectionOn}
									onclick={() => toggleSectionSet(group.section.id)}
								>
									{sectionOn
										? `Clear common ${group.section.word.toLowerCase()} set`
										: `Select common ${group.section.word.toLowerCase()} set`}
								</button>
							</div>

							<ul class="cap-grid">
								{#each group.items as item (item.id)}
									{@const checked = selectedIds.includes(item.id)}
									{@const mappable = isMappable(item.id)}
									<li class="cap-card" class:selected={checked}>
										<label class="cap-toggle">
											<input type="checkbox" {checked} onchange={() => toggleFeature(item.id)} />
											<span class="cap-title">{item.word}</span>
											<span class="cap-mode" class:cli={!mappable}>
												{mappable ? 'Visual planner' : 'CLI / package'}
											</span>
										</label>

										<p class="cap-hint">{item.hint}</p>

										<div class="cap-box">
											<span class="meta-label">In the box</span>
											<p>{item.inTheBox.join(' · ')}</p>
										</div>

										<div class="cap-foot">
											<div class="pkg-links">
												{#each item.packages as slug (slug)}
													<a class="pkg-pill" href={packageReferenceUrl(slug)}>{slug}</a>
												{/each}
											</div>
											{#if item.example.kind === 'playground'}
												<a
													class="preview-link"
													href={`/playground?entry=${encodeURIComponent(item.example.entry)}`}
												>
													Live UI →
												</a>
											{/if}
										</div>
									</li>
								{/each}
							</ul>
						</section>
					{/each}
				</div>
			{/if}
		</section>
	{/if}

	<section class="wrap next-band" aria-labelledby="demo-next-heading">
		<div class="next-grid">
			<div>
				<h2 id="demo-next-heading">Ready to turn a cookbook into a local repository?</h2>
				<p>
					Every demo app exports a portable <code>.cookbook.json</code> file and a ready-to-paste coding-agent
					prompt—or you can inspect individual components and full package references first.
				</p>
			</div>
			<div class="next-links">
				<a class="next-card" href="/build">
					<b>Build &amp; local CLI</b>
					<span>Run the kitchen locally, apply a cookbook, or clone smrt-start.</span>
				</a>
				<a class="next-card" href="/playground">
					<b>Component playground</b>
					<span>Test staged forms, directive queues, chat docks, and tables in isolation.</span>
				</a>
				<a class="next-card" href="/packages">
					<b>All packages</b>
					<span>Browse every package by category, readiness badge, and interface support.</span>
				</a>
			</div>
		</div>
	</section>
</article>

<style>
	.demo-page {
		padding-bottom: 80px;
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		line-height: 1.6;
	}
	.wrap {
		width: min(1180px, 100% - 32px);
		margin-inline: auto;
	}
	.sr {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.hero {
		padding-block: 52px 36px;
		border-bottom: 1px solid var(--site-line);
	}
	.hero-top {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(290px, 0.75fr);
		gap: 32px;
		align-items: end;
	}
	.hero-copy {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.kicker {
		margin: 0;
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
	}
	h1 {
		margin: 0;
		font-family: var(--site-font-display);
		font-size: clamp(2.1rem, 4.4vw, 3.25rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.05;
		text-wrap: balance;
	}
	.sub {
		max-width: 56ch;
		margin: 0;
		color: var(--site-muted);
		font-size: 1.04rem;
	}

	.mode-panel {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 16px;
		border: 1px solid var(--site-line);
		border-radius: 16px;
		background: var(--site-surface);
	}
	.mode-switch {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px;
		padding: 4px;
		border: 1px solid var(--site-line);
		border-radius: 12px;
		background: var(--site-sunken);
	}
	.mode-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 42px;
		padding: 0 12px;
		border: 1px solid transparent;
		border-radius: 9px;
		background: transparent;
		color: var(--site-muted);
		font-family: var(--site-font-sans);
		font-size: 0.9rem;
		font-weight: 600;
		cursor: pointer;
	}
	.mode-btn:hover {
		color: var(--site-ink);
	}
	.mode-btn.active {
		border-color: var(--site-fill);
		background: var(--site-fill);
		color: var(--site-on-fill);
	}
	.count-pill {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 22px;
		height: 20px;
		padding: 0 6px;
		border-radius: 999px;
		background: color-mix(in srgb, currentColor 16%, transparent);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
	}
	.blank-link {
		color: var(--site-accent);
		font-size: 0.86rem;
		font-weight: 600;
		text-align: center;
		text-decoration: none;
	}
	.blank-link:hover {
		text-decoration: underline;
	}

	.assistant-callout {
		margin-top: 28px;
		padding: 20px 22px;
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
		gap: 22px;
		align-items: start;
		border: 1px solid var(--site-line-strong);
		border-left: 4px solid var(--site-brass);
		border-radius: 16px;
		background: var(--site-surface);
	}
	.assistant-lead {
		display: flex;
		align-items: flex-start;
		gap: 14px;
	}
	.assistant-lead h2 {
		margin: 2px 0 6px;
		font-family: var(--site-font-display);
		font-size: 1.14rem;
		font-weight: 700;
		line-height: 1.25;
	}
	.assistant-lead p,
	.assistant-caveat p {
		margin: 0;
		color: var(--site-muted);
		font-size: 0.9rem;
		line-height: 1.52;
	}
	.assistant-caveat {
		padding-left: 20px;
		border-left: 1px solid var(--site-line);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.assistant-caveat b,
	.assistant-lead b {
		color: var(--site-ink);
	}
	.callout-tag {
		color: var(--site-accent) !important;
		font-family: var(--site-font-mono);
		font-size: 0.74rem !important;
		font-weight: 600;
	}

	.cookbooks-section,
	.custom-section {
		padding-top: 32px;
	}

	.toolbar {
		display: flex;
		flex-direction: column;
		gap: 18px;
		margin-bottom: 24px;
	}
	.toolbar-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 8px 20px;
	}
	.toolbar-head h2 {
		margin: 0;
		font-family: var(--site-font-display);
		font-size: clamp(1.45rem, 2.6vw, 1.9rem);
		font-weight: 700;
		letter-spacing: -0.02em;
	}
	.toolbar-head p {
		margin: 0;
		color: var(--site-muted);
		font-size: 0.95rem;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}
	.chip-row {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}
	.filter-chip {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 36px;
		padding: 0 12px;
		border: 1px solid var(--site-line-strong);
		border-radius: 999px;
		background: var(--site-surface);
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
	}
	.filter-chip:hover {
		border-color: var(--site-accent);
	}
	.filter-chip.active {
		border-color: var(--site-fill);
		background: var(--site-fill);
		color: var(--site-on-fill);
	}
	.chip-num {
		color: inherit;
		opacity: 0.82;
		font-family: var(--site-font-mono);
		font-size: 0.75rem;
	}
	.search-box {
		flex: 1 1 260px;
		max-width: 340px;
	}
	.search-box input {
		width: 100%;
		min-height: 38px;
		padding: 0 12px;
		border: 1px solid var(--site-line-strong);
		border-radius: 10px;
		background: var(--site-surface);
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		font-size: 0.9rem;
	}
	.search-box input:focus {
		outline: 2px solid var(--site-accent);
		outline-offset: 1px;
	}

	.cookbook-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
	}
	.cookbook-card {
		height: 100%;
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 22px;
		border: 1px solid var(--site-line);
		border-radius: 16px;
		background: var(--site-surface);
		color: var(--site-ink);
		text-decoration: none;
		transition:
			border-color 0.16s ease,
			transform 0.16s ease;
	}
	.cookbook-link:hover {
		border-color: var(--site-accent);
		transform: translateY(-2px);
	}
	.custom-card {
		border-top: 3px solid var(--site-brass);
		background: color-mix(in srgb, var(--site-surface) 88%, var(--site-sunken));
	}
	.card-top {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.icon-box {
		flex: none;
		width: 44px;
		height: 44px;
		display: grid;
		place-items: center;
		border: 1px solid var(--site-line-strong);
		border-radius: 12px;
		background: var(--site-sunken);
		color: var(--site-accent);
	}
	.icon-box.accent {
		border-color: var(--site-fill);
		background: var(--site-fill);
		color: var(--site-on-fill);
	}
	.icon-box svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 1.9;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.card-titles {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}
	.cat-badge {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
	}
	.cookbook-card h3 {
		margin: 0;
		font-family: var(--site-font-display);
		font-size: 1.24rem;
		font-weight: 700;
		line-height: 1.2;
	}
	.summary {
		margin: 0;
		color: var(--site-muted);
		font-size: 0.93rem;
	}
	.meta-block {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.meta-label {
		color: var(--site-ink);
		font-family: var(--site-font-mono);
		font-size: 0.73rem;
		font-weight: 600;
	}
	.meta-copy,
	.recipe-line {
		margin: 0;
		color: var(--site-muted);
		font-size: 0.84rem;
		line-height: 1.45;
	}
	.workspace-pills {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.workspace-pills li {
		padding: 2px 9px;
		border: 1px solid var(--site-line-strong);
		border-radius: 999px;
		background: var(--site-sunken);
		font-size: 0.78rem;
		font-weight: 600;
	}
	.card-foot {
		margin-top: auto;
		padding-top: 10px;
		border-top: 1px solid var(--site-line);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}
	.assistant-pill {
		padding: 2px 8px;
		border: 1px solid var(--site-line-strong);
		border-radius: 999px;
		background: var(--site-sunken);
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
	}
	.launch-cta {
		color: var(--site-accent);
		font-size: 0.88rem;
		font-weight: 700;
	}
	.cookbook-link:hover .launch-cta {
		text-decoration: underline;
	}
	.custom-card-actions {
		margin-top: auto;
		padding-top: 6px;
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	/* Custom stack chooser */
	.selection-bar {
		position: sticky;
		top: 12px;
		z-index: 15;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		margin-bottom: 28px;
		padding: 18px 20px;
		border: 1px solid var(--site-line-strong);
		border-left: 4px solid var(--site-brass);
		border-radius: 16px;
		background: var(--site-surface);
		box-shadow: var(--smrt-elevation-2, 0 8px 24px rgb(0 0 0 / 0.08));
	}
	.selection-info {
		flex: 1 1 360px;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.selection-headline {
		margin: 0;
		font-size: 0.95rem;
	}
	.selection-headline span {
		color: var(--site-muted);
	}
	.selected-chips {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px;
	}
	.picked-chip {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 3px 10px;
		border: 1px solid var(--site-line-strong);
		border-radius: 999px;
		background: var(--site-sunken);
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		font-size: 0.8rem;
		font-weight: 600;
		cursor: pointer;
	}
	.picked-chip:hover {
		border-color: var(--site-accent);
	}
	.clear-btn {
		padding: 3px 8px;
		border: 0;
		background: transparent;
		color: var(--site-accent);
		font-family: var(--site-font-sans);
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}
	.clear-btn:hover {
		text-decoration: underline;
	}
	.unmapped-note {
		margin: 0;
		color: var(--site-muted);
		font-size: 0.82rem;
	}
	.selection-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.capability-sections {
		display: flex;
		flex-direction: column;
		gap: 36px;
	}
	.cap-group {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.cap-group-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding-bottom: 10px;
		border-bottom: 1px solid var(--site-line);
	}
	.cap-group-head h3 {
		margin: 0;
		font-family: var(--site-font-display);
		font-size: 1.3rem;
		font-weight: 700;
	}
	.cap-group-head p {
		margin: 2px 0 0;
		color: var(--site-muted);
		font-size: 0.92rem;
	}
	.set-btn {
		min-height: 34px;
		padding: 0 12px;
		border: 1px solid var(--site-line-strong);
		border-radius: 9px;
		background: var(--site-surface);
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}
	.set-btn:hover,
	.set-btn.active {
		border-color: var(--site-accent);
		color: var(--site-accent);
	}

	.cap-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.cap-card {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 18px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.cap-card.selected {
		border-color: var(--site-fill);
		box-shadow: inset 0 0 0 1px var(--site-fill);
	}
	.cap-toggle {
		display: flex;
		align-items: center;
		gap: 10px;
		cursor: pointer;
	}
	.cap-toggle input {
		width: 18px;
		height: 18px;
		accent-color: var(--site-fill);
		cursor: pointer;
	}
	.cap-title {
		font-family: var(--site-font-display);
		font-size: 1.08rem;
		font-weight: 700;
	}
	.cap-mode {
		margin-inline-start: auto;
		padding: 2px 8px;
		border: 1px solid var(--site-line-strong);
		border-radius: 999px;
		background: var(--site-sunken);
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.7rem;
	}
	.cap-mode.cli {
		border-style: dashed;
	}
	.cap-hint {
		margin: 0;
		color: var(--site-muted);
		font-size: 0.9rem;
	}
	.cap-box {
		display: flex;
		flex-direction: column;
		gap: 3px;
	}
	.cap-box p {
		margin: 0;
		color: var(--site-ink);
		font-size: 0.83rem;
	}
	.cap-foot {
		margin-top: auto;
		padding-top: 8px;
		border-top: 1px solid var(--site-line);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}
	.pkg-links {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.pkg-pill {
		padding: 2px 8px;
		border-radius: 6px;
		background: var(--site-sunken);
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
		text-decoration: none;
	}
	.pkg-pill:hover,
	.preview-link:hover {
		text-decoration: underline;
	}
	.preview-link {
		color: var(--site-accent);
		font-size: 0.8rem;
		font-weight: 600;
		text-decoration: none;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 40px;
		padding: 0 16px;
		border: 1px solid var(--site-fill);
		border-radius: 10px;
		background: var(--site-fill);
		color: var(--site-on-fill);
		font-family: var(--site-font-sans);
		font-size: 0.9rem;
		font-weight: 600;
		text-decoration: none;
		cursor: pointer;
	}
	.btn.quiet {
		border-color: var(--site-line-strong);
		background: var(--site-sunken);
		color: var(--site-ink);
	}
	.btn:hover {
		filter: brightness(1.07);
	}
	.btn.quiet:hover {
		border-color: var(--site-accent);
		filter: none;
	}

	.empty-state {
		padding: 36px 24px;
		border: 1px dashed var(--site-line-strong);
		border-radius: 16px;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
	}
	.empty-state p {
		margin: 0;
		color: var(--site-muted);
	}
	.empty-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	.next-band {
		margin-top: 56px;
		padding-top: 40px;
		border-top: 1px solid var(--site-line);
	}
	.next-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: 32px;
		align-items: start;
	}
	.next-band h2 {
		margin: 0 0 8px;
		font-family: var(--site-font-display);
		font-size: clamp(1.35rem, 2.5vw, 1.85rem);
		font-weight: 700;
	}
	.next-band p {
		margin: 0;
		color: var(--site-muted);
	}
	.next-links {
		display: grid;
		gap: 10px;
	}
	.next-card {
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding: 14px 18px;
		border: 1px solid var(--site-line);
		border-radius: 12px;
		background: var(--site-surface);
		color: var(--site-ink);
		text-decoration: none;
	}
	.next-card:hover {
		border-color: var(--site-accent);
	}
	.next-card b {
		color: var(--site-accent);
		font-size: 0.95rem;
	}
	.next-card span {
		color: var(--site-muted);
		font-size: 0.87rem;
	}

	@media (forced-colors: active) {
		.mode-btn.active,
		.filter-chip.active,
		.cap-card.selected {
			outline: 2px solid Highlight;
		}
	}

	@media (max-width: 980px) {
		.hero-top,
		.assistant-callout,
		.next-grid {
			grid-template-columns: minmax(0, 1fr);
		}
		.assistant-caveat {
			padding-left: 0;
			padding-top: 14px;
			border-left: 0;
			border-top: 1px solid var(--site-line);
		}
		.cookbook-grid,
		.cap-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 640px) {
		.cookbook-grid,
		.cap-grid,
		.mode-switch {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
