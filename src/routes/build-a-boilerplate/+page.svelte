<script lang="ts">
	import { createHeadlessPlanner, getLibraryCookbook } from '@happyvertical/smrt-planner/core';
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { siteUrl } from '$lib/site';
	import { onMount, tick } from 'svelte';
	import { BUILD_PATH, DEMO_PATH } from '$lib/data/doors';
	import SEO from '$lib/components/SEO.svelte';
	import {
		isCustomPlannerReset,
		noticeFor,
		parseCookbookId,
		parseFeatures,
		recipesFor,
		seedFor
	} from '$lib/build-handoff';
	import { findDemoCookbookName } from '$lib/data/demo-cookbooks';

	// This page is called build-a-boilerplate; the package keeps its name.
	// `Planner` is the complete planner: the framework's own cookbook-driven
	// `AppShell` built from the plan, with a navigation section per recipe, a
	// record workspace (list, create and edit form over sample rows) per model
	// and a Help page per recipe, routed by URL fragment so it needs nothing
	// from this host's router. It reads browser storage and the DOM, so it
	// loads after mount; the prerender ships the status line.
	type PlannerModule = typeof import('@happyvertical/smrt-planner');
	type PlannerInference = NonNullable<
		import('@happyvertical/smrt-planner').PlannerProps['inference']
	>;

	let Planner = $state.raw<PlannerModule['Planner'] | null>(null);
	let loadError = $state<string | null>(null);

	type PlannerHandle = import('@happyvertical/smrt-planner').PlannerHandle;
	type PlannerConversationSeed = import('@happyvertical/smrt-planner').PlannerConversationSeed;

	// Arrival intent from `/demo` (`?cookbook=`, `?features=`, or `?custom=1`),
	// read after mount so static prerendering never depends on query parameters.
	let activeCookbookId = $state<string | null>(null);
	let selected = $state.raw<string[]>([]);
	let startBlankCustom = $state(false);

	const activeCookbookName = $derived(findDemoCookbookName(activeCookbookId));
	const initialConversation = $derived<PlannerConversationSeed | undefined>(
		selected.length ? seedFor(selected) : undefined
	);

	// The one-line landing notice: which cookbook or custom capabilities are active.
	let noticeOpen = $state(true);
	let confirmReplaceCookbook = $state(false);
	let keptSavedCustomPlan = $state(false);
	const notice = $derived(noticeFor(selected));

	type PlanSnapshot = import('@happyvertical/smrt-planner').PlanSnapshot;
	type WorkspaceStorage = PlannerHandle['workspaceStorage'];

	const COOKBOOK_STORAGE_KEY = 'smrt-planner:cookbook-doc:v1';

	function readStoredCookbook(storage?: WorkspaceStorage): Record<string, unknown> | null {
		try {
			const raw = storage?.getItem(COOKBOOK_STORAGE_KEY);
			if (!raw) return null;
			const parsed: unknown = JSON.parse(raw);
			return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
		} catch {
			return null;
		}
	}

	function hasDraftMetadata(snap: PlanSnapshot, storage?: WorkspaceStorage): boolean {
		const stored = readStoredCookbook(storage);
		const hasLayoutOrOverviews = Boolean(
			(stored?.layout && Object.keys(stored.layout as object).length > 0) ||
			(stored?.overviews && Object.keys(stored.overviews as object).length > 0) ||
			stored?.theme
		);
		return Boolean(
			hasLayoutOrOverviews ||
			snap.app.specs?.trim() ||
			snap.app.description?.trim() ||
			(snap.app.name && snap.app.name !== 'my-app')
		);
	}

	function isUntouchedLibraryCookbook(snap: PlanSnapshot, storage?: WorkspaceStorage): boolean {
		const id = snap.app.cookbook;
		if (!id) return false;
		const libraryEntry = getLibraryCookbook(id);
		if (!libraryEntry) return false;
		const probe = createHeadlessPlanner();
		const res = probe.run({ name: 'apply_cookbook', input: { id } });
		if (!res.ok) return false;
		const expected = probe.snapshot();
		const stored = readStoredCookbook(storage);
		if (stored) {
			if (
				JSON.stringify(stored.overviews ?? null) !==
				JSON.stringify(libraryEntry.document.overviews ?? null)
			) {
				return false;
			}
			if (
				JSON.stringify(stored.layout ?? null) !==
				JSON.stringify(libraryEntry.document.layout ?? null)
			) {
				return false;
			}
		}
		return (
			JSON.stringify({
				app: snap.app,
				recipes: snap.recipes,
				features: snap.features,
				settings: snap.settings,
				policies: snap.policies,
				sections: snap.sections,
				theme: { ...snap.theme, colorScheme: 'system' }
			}) ===
			JSON.stringify({
				app: expected.app,
				recipes: expected.recipes,
				features: expected.features,
				settings: expected.settings,
				policies: expected.policies,
				sections: expected.sections,
				theme: { ...expected.theme, colorScheme: 'system' }
			})
		);
	}

	async function clearLaunchQuery(hash = window.location.hash) {
		await tick();
		replaceState(`${BUILD_PATH}${hash}`, page.state);
	}

	async function onready({
		controller,
		nativeAssistant,
		openAssistant,
		reset,
		workspaceStorage
	}: PlannerHandle) {
		const current = controller.snapshot();

		if (activeCookbookId) {
			const safeToApply =
				(current.app.cookbook === null &&
					current.recipes.length === 0 &&
					current.features.length === 0 &&
					current.policies === 0 &&
					!hasDraftMetadata(current, workspaceStorage)) ||
				isUntouchedLibraryCookbook(current, workspaceStorage);

			if (safeToApply) {
				const applied = controller.run({
					name: 'apply_cookbook',
					input: { id: activeCookbookId, replace: true }
				});
				if (applied.ok) {
					confirmReplaceCookbook = false;
					const firstSection = controller.snapshot().sections[0]?.id;
					if (firstSection) {
						controller.run({ name: 'focus', input: { section: firstSection } });
					}
					await clearLaunchQuery();
					return;
				}
			}

			confirmReplaceCookbook = true;
			const detailHash = `#/configure/cookbooks/${encodeURIComponent(activeCookbookId)}/`;
			window.location.hash = detailHash;
			await clearLaunchQuery(detailHash);
			return;
		}

		if (selected.length) {
			if (isUntouchedLibraryCookbook(current, workspaceStorage)) {
				reset?.({ silent: true });
				if (initialConversation) nativeAssistant?.seed(initialConversation);
			}
			const ids = recipesFor(selected);
			if (ids.length) {
				controller.run({ name: 'add_recipes', input: { ids } });
				const firstSection = controller.snapshot().sections[0]?.id;
				if (firstSection) {
					controller.run({ name: 'focus', input: { section: firstSection } });
				}
			} else {
				controller.run({ name: 'focus', input: { tab: 'recipes' } });
			}
			await clearLaunchQuery();
			await openAssistant?.();
			return;
		}

		if (startBlankCustom) {
			if (isUntouchedLibraryCookbook(current, workspaceStorage)) {
				reset?.({ silent: true });
			} else if (
				current.recipes.length > 0 ||
				current.features.length > 0 ||
				current.policies > 0 ||
				hasDraftMetadata(current, workspaceStorage)
			) {
				keptSavedCustomPlan = true;
			}
			controller.run({ name: 'focus', input: { tab: 'recipes' } });
			await clearLaunchQuery();
			return;
		}

		await openAssistant?.();
	}

	// Return directly to the `/demo` cookbook index and custom stack chooser.
	const backLink = { href: DEMO_PATH, label: 'Demo & cookbooks' };

	// On-device inference first: the AI page offers to download a small model
	// (WebLLM) into the visitor's browser, so nothing leaves their device and
	// no key is needed. Bringing their own OpenAI-compatible endpoint stays as
	// the deliberate alternative, narrowed to a local Ollama or an address they
	// type; any key is held in memory for the tab only.
	const inference: PlannerInference = {
		mode: 'browser',
		alternatives: ['byo'],
		byo: { presets: ['ollama', 'custom'] },
		credentialPersistence: 'memory'
	};

	onMount(() => {
		let cancelled = false;
		const search = window.location.search;
		activeCookbookId = parseCookbookId(search);
		selected = activeCookbookId ? [] : parseFeatures(search);
		startBlankCustom = !activeCookbookId && selected.length === 0 && isCustomPlannerReset(search);

		// Clear any stale `#/configure` fragment before mounting when launching a
		// ready-to-go cookbook or feature-seeded app so `defaultRoute` opens the
		// live application workspace rather than configuration tabs.
		if ((activeCookbookId || selected.length) && window.location.hash.startsWith('#/configure')) {
			window.location.hash = '';
		} else if (startBlankCustom) {
			window.location.hash = '#/configure/recipes/';
		}

		import('@happyvertical/smrt-planner').then(
			(planner) => {
				if (!cancelled) Planner = planner.Planner;
			},
			(error: unknown) => {
				if (!cancelled) loadError = error instanceof Error ? error.message : String(error);
			}
		);
		return () => {
			cancelled = true;
		};
	});
</script>

<SEO
	title="build-a-boilerplate"
	description="Explore a ready-to-run cookbook app or assemble your own custom stack in the browser: navigation, list views, staged forms, reports, and help per model. Export the cookbook JSON or copy a coding-agent prompt to scaffold a project."
	url={siteUrl('/build-a-boilerplate')}
/>

<div class="planner-page">
	<section class="planner-host" aria-label="build-a-boilerplate">
		<h1 class="planner-page__title">build-a-boilerplate</h1>
		{#if noticeOpen}
			<div class="planner-notice" role="status">
				<p>
					{#if activeCookbookName && confirmReplaceCookbook}
						<span>
							<b>Your saved plan was kept safe.</b> Confirm replacing your current edits below if
							you want to switch to the <b>{activeCookbookName}</b> cookbook.
						</span>
					{:else if keptSavedCustomPlan}
						<span>
							<b>Your saved plan is still here.</b> Use project settings in the bottom-left sidebar if
							you want to reset and start from scratch.
						</span>
					{:else if activeCookbookName}
						<span>
							<b>{activeCookbookName} is ready to explore.</b> Click around the menu on the left,
							edit any sample record, or open the <b>chat bubble</b> in the top right to ask the assistant
							for help.
						</span>
					{:else if selected.length && (notice.on || notice.off)}
						{#if notice.on}<span>{notice.on}</span>{/if}
						{#if notice.off}<span>{notice.off}</span>{/if}
					{:else}
						<span>
							<b>Want to talk to the app?</b> Open the <b>chat bubble</b> in the top right to ask the
							assistant to add features, move things around, or change the look.
						</span>
					{/if}
					<span>
						Since this demo runs right in your browser with no server behind it, chatting loads a
						small starter model first—in a real app, your assistant runs on a full-strength model
						that's much smarter.
					</span>
				</p>
				<button type="button" aria-label="Dismiss" onclick={() => (noticeOpen = false)}>
					<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
						<path d="M6 6l12 12M18 6L6 18" />
					</svg>
				</button>
			</div>
		{/if}
		<div class="planner-frame">
			{#if Planner}
				<Planner
					basePath="/build-a-boilerplate"
					persistence="self"
					themeControls
					headerNav="labelled"
					defaultTitle="build-a-boilerplate"
					{inference}
					{backLink}
					{initialConversation}
					{onready}
				/>
			{:else if loadError}
				<p class="planner-status" role="alert">build-a-boilerplate could not load: {loadError}</p>
			{:else}
				<p class="planner-status" role="status">Loading build-a-boilerplate…</p>
				<p class="planner-status">
					Add recipes or packages and an app mock-up assembles around them: navigation, list views,
					forms and help per model. Its Build tab gives you two ways out: download the cookbook and
					run smrt cookbook apply on the file to create a project, or copy a prompt that has your
					coding agent build the app from it.
				</p>
				<noscript
					><p class="planner-status">
						Enable JavaScript to use this interactive mock-up.
					</p></noscript
				>
			{/if}
		</div>
	</section>
</div>

<style>
	/* The planner fills the screen below the site header and only its own
	   regions scroll, so the page never does. */
	.planner-page {
		height: 100%;
		overflow: hidden;
		background: var(--site-paper);
		color: var(--site-ink);
	}
	.planner-page__title {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.planner-host {
		height: 100%;
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}
	/* The framework's AdminShell is viewport-tall (100svh, 100dvh with the phone
	   bottom bar) unless the host sets --smrt-admin-shell-block-size, which is
	   inherited and so crosses the planner's own theme provider. The frame is a
	   size container, so 100cqb is the frame's height under the site header and
	   the notice. */
	.planner-frame {
		flex: 1;
		min-height: 0;
		container-type: size;
		--smrt-admin-shell-block-size: 100cqb;
	}
	.planner-notice {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.5rem 1rem;
		background: var(--site-surface);
		color: var(--site-ink);
		border-bottom: 1px solid var(--site-line, currentColor);
		font-size: 0.9rem;
	}
	.planner-notice p {
		flex: 1;
		margin: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.25rem;
	}
	.planner-notice span:last-child:not(:first-child) {
		color: var(--site-muted);
	}
	.planner-notice button {
		display: grid;
		place-items: center;
		min-width: 44px;
		min-height: 44px;
		margin: -0.5rem -0.5rem -0.5rem 0;
		background: none;
		border: 0;
		color: inherit;
		cursor: pointer;
	}
	.planner-notice svg {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
	}
	.planner-status {
		padding: 1.5rem 1rem;
		color: var(--site-muted);
	}
</style>
