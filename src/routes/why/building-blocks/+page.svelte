<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import ScreenshotModal, { type ModalShot } from '$lib/components/ScreenshotModal.svelte';
	import { packages } from '$lib/data/packages';
	import { whyNavEntries } from '$lib/data/why-topics';

	interface FamilyThumb extends ModalShot {
		shortLabel: string;
	}

	interface CapabilityFamily {
		title: string;
		summary: string;
		domainHref: string;
		domainLabel: string;
		shots: FamilyThumb[];
	}

	const families: CapabilityFamily[] = [
		{
			title: 'Accounts, roles & workspaces',
			summary:
				'Users, memberships, role permissions, non-login bot accounts, encrypted secrets, and workspace isolation.',
			domainHref: '/domains/core-data',
			domainLabel: 'Core data & workspaces domain →',
			shots: [
				{
					shortLabel: 'User List',
					src: '/screenshots/families/users-list.png',
					alt: 'User List view from smrt-users showing workspace members, roles, and statuses',
					chromeTitle: 'User List & Memberships · @happyvertical/smrt-users',
					badge: 'Accounts & roles',
					caption:
						'Manage users, memberships, and invite workflows out of the box with @happyvertical/smrt-users.'
				},
				{
					shortLabel: 'Permission Picker',
					src: '/screenshots/families/permission-picker.png',
					alt: 'Role Permission Picker from smrt-ui and smrt-tenancy selecting scoped permissions',
					chromeTitle: 'Role Permission Picker · @happyvertical/smrt-ui + smrt-tenancy',
					badge: 'Scoped permissions',
					caption:
						'Assign normalized collection and custom action scopes across human roles and bot service accounts.'
				}
			]
		},
		{
			title: 'Orders, invoices, sales & projects',
			summary:
				'Catalogs, quotes, checkout, printable invoices, double-entry ledgers, pipelines, support cases, and project boards.',
			domainHref: '/domains/operations-modules',
			domainLabel: 'Operations modules domain →',
			shots: [
				{
					shortLabel: 'Printable Invoice',
					src: '/screenshots/families/invoice-document.png',
					alt: 'Printable Invoice view from smrt-commerce with line items and deposit credits',
					chromeTitle: 'Printable Invoice & Line Items · @happyvertical/smrt-commerce',
					badge: 'Commerce & billing',
					caption:
						'Ready-to-mount commerce views for quotes, orders, invoices, credits, and unbilled time or expenses.'
				},
				{
					shortLabel: 'Project Board',
					src: '/screenshots/families/project-board.png',
					alt: 'Project Board component from smrt-projects tracking deliverables and work status',
					chromeTitle: 'Project Board & Delivery · @happyvertical/smrt-projects',
					badge: 'Projects & time',
					caption:
						'Track project boards, time entries, summaries, and deliverable approvals on the same workspace model.'
				}
			]
		},
		{
			title: 'Pages, media, email & chat',
			summary:
				'Structured articles, editorial workflows, images, video, voice, shared email mailboxes, threads, and live chat rooms.',
			domainHref: '/domains/content-comms',
			domainLabel: 'Content & communications domain →',
			shots: [
				{
					shortLabel: 'Content Editor',
					src: '/screenshots/families/content-editor.png',
					alt: 'Structured Content Editor from smrt-content with rich copy, status, and publishing metadata',
					chromeTitle: 'Structured Content Editor · @happyvertical/smrt-content',
					badge: 'Publishing & CMS',
					caption:
						'Authoring surface for structured articles, assets, contribution inboxes, and editorial governance.'
				},
				{
					shortLabel: 'Mailbox & Threads',
					src: '/screenshots/families/mailbox.png',
					alt: 'Multi-channel Mailbox component from smrt-messages displaying accounts, folders, and message threads',
					chromeTitle: 'Multi-Channel Mailbox · @happyvertical/smrt-messages',
					badge: 'Email & messaging',
					caption:
						'Sync and manage email accounts, message threads, and compose flows alongside live chat rooms.'
				}
			]
		},
		{
			title: 'Schedules, jobs & approvals',
			summary:
				'Durable background queues, retries, webhooks, incoming file and email intake, and human sign-off holds.',
			domainHref: '/domains/workflows-approvals',
			domainLabel: 'Workflows & approvals domain →',
			shots: [
				{
					shortLabel: 'Job Dashboard',
					src: '/screenshots/families/job-dashboard.png',
					alt: 'Background Job Queue Dashboard from smrt-jobs showing active queues, stats, and retry controls',
					chromeTitle: 'Background Job Dashboard · @happyvertical/smrt-jobs',
					badge: 'Queues & retries',
					caption:
						'Monitor background queues, inspect job runs, and retry or cancel work from a ready operational view.'
				},
				{
					shortLabel: 'Approval Hold',
					src: '/screenshots/why/assistant-approval-card.png',
					pixelRatio: 2.5,
					alt: 'AssistantApprovalCard holding a destructive invoice void action for human confirmation',
					chromeTitle: 'Single-Use Approval Hold · @happyvertical/smrt-chat + smrt-approvals',
					badge: 'Human sign-off',
					caption:
						'Hold high-stakes assistant and workflow actions until an authorized reviewer approves.'
				}
			]
		},
		{
			title: 'AI calls, prompts & built-in agents',
			summary:
				'A built-in application brain: docked page assistant, background runner, tracked AI usage, live prompt overrides, and tuning data.',
			domainHref: '/why/ai-tuning',
			domainLabel: 'AI calls & model tuning deep dive →',
			shots: [
				{
					shortLabel: 'AssistantDock',
					src: '/screenshots/why/assistant-dock-live.png',
					pixelRatio: 2.5,
					alt: 'AssistantDock in smrt-chat docked beside a live orders table answering questions and staging changes',
					chromeTitle: 'Docked Application Assistant · @happyvertical/smrt-chat',
					badge: 'Dashboard you can talk to',
					caption:
						'AssistantDock sees active page data surfaces, runs permitted procedures, and operates forms with human review.'
				},
				{
					shortLabel: 'AI Usage & Tiers',
					src: '/screenshots/why/inference-tiers-usage.png',
					alt: 'InferenceUsageTable and InferenceSettingsPanel showing call telemetry, transcripts, evaluations, and model tiers',
					chromeTitle: 'AI Usage & Quality-Tier Routing · @happyvertical/smrt-inference',
					badge: 'Telemetry & tuning',
					caption:
						'Track calls, tokens, spend, transcripts, and evaluations across hosted frontier models and tuned local tiers.'
				}
			]
		},
		{
			title: 'Web, desktop & mobile shells',
			summary:
				'Shared Svelte tables, forms, themes, app shells, local-first desktop apps, and native mobile session support.',
			domainHref: '/domains/ui-platforms',
			domainLabel: 'UI & platforms domain →',
			shots: [
				{
					shortLabel: 'Data Table',
					src: '/screenshots/families/ui-data-table.png',
					alt: 'Data Table component from smrt-ui rendering sortable records, filters, and row actions',
					chromeTitle: 'Shared Data Table & Controls · @happyvertical/smrt-ui',
					badge: 'Web, desktop & mobile',
					caption:
						'Accessible tables, calendars, pickers, and themed shells shared across browser, desktop, and mobile apps.'
				},
				{
					shortLabel: 'Agent-Aware Form',
					src: '/screenshots/why/staged-form-review.png',
					alt: 'AgentAwareFormDemo staging a proposed form change separately from the live input value',
					chromeTitle: 'Staged Agent-Aware Form · @happyvertical/smrt-ui + smrt-svelte',
					badge: 'Human Apply / Undo',
					caption:
						'Every opted-in form works for people and stages agent proposals in plain sight for one-click Apply or Undo.'
				}
			]
		}
	];

	const plannerShot: ModalShot = {
		src: '/screenshots/why/planner-mockup.png',
		alt: 'build-a-boilerplate visual stack planner and live mockup preview',
		chromeTitle: 'build-a-boilerplate · Visual stack planner & live mockup',
		badge: 'Interactive planner',
		caption:
			'Tick the capabilities your software needs in build-a-boilerplate, test a working mockup in the browser, and export a cookbook.'
	};

	let modalShots = $state<readonly ModalShot[]>([]);
	let modalIndex = $state<number | null>(null);

	function openGallery(shots: readonly ModalShot[], index: number) {
		modalShots = shots;
		modalIndex = index;
	}

	function closeGallery() {
		modalIndex = null;
	}
</script>

<SEO
	title="Ready-made building blocks"
	description="Skip months of plumbing with six families of compatible smrt building blocks—accounts, commerce, content, messaging, workflows, AI, and UI—each wired for people and agents."
	url={siteUrl('/why/building-blocks')}
/>

<article class="blocks-page">
	<div class="wrap">
		<nav class="chapter-strip" aria-label="Six headaches smrt eliminates">
			<div class="crumb"><a href="/why">← Why?</a> <span>· Six headaches in depth</span></div>
			<ul>
				{#each whyNavEntries as item (item.href)}
					<li>
						<a
							href={item.href}
							aria-current={item.href === '/why/building-blocks' ? 'page' : undefined}
						>
							<span>{item.number}</span>
							{item.shortTitle}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<header class="hero">
			<p class="kicker">Headache 01 · Months of plumbing eliminated</p>
			<h1>Skip months of plumbing. Start with the part that's yours.</h1>
			<p class="lede">
				Before most teams write a single feature unique to their product, they lose months gluing
				together logins, permissions, workspaces, billing, content, email, chat, background queues,
				and UI components from half a dozen disconnected vendors. <b>smrt</b> ships those everyday parts
				as compatible building blocks that share one data model, one permission check, and the same human
				and agent doors.
			</p>

			<div class="contrast-cards">
				<div class="contrast pain">
					<span>What usually goes wrong</span>
					<p>
						Auth lives in one vendor, billing in a second, content in a third, and chat in a
						fourth—none of them share permissions, forms, or a built-in assistant without brittle
						webhook glue.
					</p>
				</div>
				<div class="contrast fix">
					<span>How smrt eliminates it</span>
					<p>
						Switch on only the packages you need. Every record, form, background job, and UI view
						plugs into the same users, workspaces, migrations, and application brain from day one.
					</p>
				</div>
			</div>
		</header>

		<section class="band" aria-labelledby="six-families">
			<div class="head">
				<h2 id="six-families">Six families of ready-to-compose building blocks.</h2>
				<p>
					Click any component screenshot below to inspect it full-size. Because every family follows
					the same conventions, an invoice, an editorial draft, a mailbox thread, and the docked
					assistant all work together out of the box.
				</p>
			</div>

			<ul class="families">
				{#each families as family (family.title)}
					<li class="family-card">
						<div class="family-copy">
							<h3>{family.title}</h3>
							<p>{family.summary}</p>
						</div>

						<div class="thumbs" role="group" aria-label={`${family.title} component screenshots`}>
							{#each family.shots as shot, idx (shot.src)}
								<button
									type="button"
									class="thumb-btn"
									onclick={() => openGallery(family.shots, idx)}
									aria-label={`Enlarge ${shot.shortLabel} screenshot`}
								>
									<span class="thumb-img-wrap">
										<img src={shot.src} alt={shot.alt} loading="lazy" />
										<span class="zoom-pill" aria-hidden="true">⤢ Zoom</span>
									</span>
									<span class="thumb-caption">{shot.shortLabel}</span>
								</button>
							{/each}
						</div>

						<a class="family-link" href={family.domainHref}>{family.domainLabel}</a>
					</li>
				{/each}
			</ul>
		</section>

		<section class="band" aria-labelledby="next-actions">
			<div class="head">
				<h2 id="next-actions">Assemble a stack visually, or browse every package.</h2>
				<p>
					Once you know which building blocks fit your software, test them together in the browser
					planner or inspect the full package index.
				</p>
			</div>

			<div class="action-cards">
				<div class="action-card">
					<div class="action-body">
						<span class="tag">Visual planner</span>
						<h3>Assemble your app in build-a-boilerplate</h3>
						<p>
							Tick the capabilities you want, poke at a working mockup right in your browser, and
							export a cookbook file or a structured coding-agent prompt.
						</p>
						<div class="action-links">
							<a class="btn" href="/build-a-boilerplate">Open build-a-boilerplate →</a>
							<button type="button" class="btn quiet" onclick={() => openGallery([plannerShot], 0)}>
								Preview planner screenshot
							</button>
						</div>
					</div>
				</div>

				<div class="action-card">
					<div class="action-body">
						<span class="tag">Full inventory · {packages.length} packages</span>
						<h3>Browse every package in the framework</h3>
						<p>
							Search and filter every package by category, readiness status, exported Svelte
							components, playground views, and generated REST, MCP, WebMCP, and CLI interfaces.
						</p>
						<div class="action-links">
							<a class="btn" href="/packages">Browse /packages →</a>
							<a class="btn quiet" href="/playground">Try /playground</a>
						</div>
					</div>
				</div>
			</div>
		</section>

		<nav class="pn" aria-label="Neighboring headache deep dives">
			<a href="/why">
				<span>← Overview</span>
				<b>Why smrt?</b>
			</a>
			<a class="next" href="/why/one-model" rel="next">
				<span>Next (02) →</span>
				<b>One model, every door</b>
			</a>
		</nav>
	</div>
</article>

<ScreenshotModal
	shots={modalShots}
	activeIndex={modalIndex}
	onclose={closeGallery}
	onselect={(idx) => (modalIndex = idx)}
/>

<style>
	.blocks-page {
		padding-bottom: 72px;
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		line-height: 1.6;
	}
	.wrap {
		width: min(1140px, 100% - 32px);
		margin-inline: auto;
	}

	.chapter-strip {
		padding-top: 22px;
	}
	.crumb {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 10px;
		font-size: 0.85rem;
		color: var(--site-muted);
	}
	.crumb a {
		color: var(--site-accent);
		font-weight: 600;
		text-decoration: none;
	}
	.crumb a:hover {
		text-decoration: underline;
	}
	.chapter-strip ul {
		display: flex;
		gap: 8px;
		padding: 0 0 6px;
		overflow-x: auto;
		list-style: none;
	}
	.chapter-strip li a {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 7px 13px;
		border: 1px solid var(--site-line-strong);
		border-radius: 999px;
		background: var(--site-surface);
		color: var(--site-muted);
		font-size: 0.83rem;
		font-weight: 600;
		white-space: nowrap;
		text-decoration: none;
	}
	.chapter-strip li a span {
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
		color: var(--site-accent);
	}
	.chapter-strip li a:hover {
		border-color: var(--site-accent);
		color: var(--site-ink);
	}
	.chapter-strip li a[aria-current='page'] {
		border-color: var(--site-fill);
		background: var(--site-fill);
		color: var(--site-on-fill);
	}
	.chapter-strip li a[aria-current='page'] span {
		color: var(--site-on-fill);
	}

	.hero {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding-block: 36px 44px;
	}
	.kicker,
	.tag {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
	}
	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2.05rem, 4.4vw, 3.3rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.05;
		text-wrap: balance;
	}
	.lede {
		max-width: 48em;
		color: var(--site-muted);
		font-size: 1.07rem;
	}
	.lede b {
		color: var(--site-ink);
	}

	.contrast-cards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
		margin-top: 6px;
	}
	.contrast {
		padding: 18px 20px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.contrast.pain {
		border-top: 3px solid var(--site-line-strong);
	}
	.contrast.fix {
		border-top: 3px solid var(--site-brass);
	}
	.contrast span {
		display: block;
		margin-bottom: 6px;
		font-family: var(--site-font-mono);
		font-size: 0.76rem;
		font-weight: 700;
		color: var(--site-muted);
	}
	.contrast.fix span {
		color: var(--site-accent);
	}
	.contrast p {
		font-size: 0.94rem;
	}

	.band {
		padding-block: 52px;
		border-top: 1px solid var(--site-line);
	}
	.head {
		max-width: 46em;
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-bottom: 28px;
	}
	h2 {
		font-family: var(--site-font-display);
		font-size: clamp(1.55rem, 3vw, 2.2rem);
		font-weight: 700;
		letter-spacing: -0.025em;
		line-height: 1.1;
	}
	.head p {
		color: var(--site-muted);
		font-size: 1rem;
	}

	.families {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 18px;
		list-style: none;
	}
	.family-card {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding: 22px;
		border: 1px solid var(--site-line);
		border-top: 3px solid var(--site-brass);
		border-radius: 16px;
		background: var(--site-surface);
	}
	.family-copy h3 {
		font-family: var(--site-font-display);
		font-size: 1.22rem;
		font-weight: 700;
		line-height: 1.22;
	}
	.family-copy p {
		margin-top: 6px;
		color: var(--site-muted);
		font-size: 0.93rem;
	}

	.thumbs {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 10px;
	}
	.thumb-btn {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 6px;
		border: 1px solid var(--site-line-strong);
		border-radius: 12px;
		background: var(--site-sunken);
		color: var(--site-ink);
		font: inherit;
		text-align: left;
		cursor: zoom-in;
		transition:
			border-color 0.15s ease,
			transform 0.15s ease;
	}
	.thumb-btn:hover {
		border-color: var(--site-accent);
		transform: translateY(-2px);
	}
	.thumb-img-wrap {
		position: relative;
		display: block;
		width: 100%;
		aspect-ratio: 16 / 10;
		border-radius: 8px;
		overflow: hidden;
		background: var(--site-paper);
	}
	.thumb-img-wrap img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
	}
	.zoom-pill {
		position: absolute;
		right: 6px;
		bottom: 6px;
		padding: 2px 7px;
		border-radius: 999px;
		background: rgb(15 12 10 / 82%);
		color: #f5ecdc;
		font-family: var(--site-font-mono);
		font-size: 0.68rem;
		font-weight: 600;
	}
	.thumb-caption {
		padding-inline: 4px;
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.75rem;
		font-weight: 600;
	}
	.thumb-btn:hover .thumb-caption {
		color: var(--site-ink);
	}

	.family-link {
		margin-top: auto;
		color: var(--site-accent);
		font-size: 0.88rem;
		font-weight: 600;
		text-decoration: none;
	}
	.family-link:hover {
		text-decoration: underline;
	}

	.action-cards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 18px;
	}
	.action-card {
		display: flex;
		flex-direction: column;
		padding: 26px;
		border: 1px solid var(--site-line-strong);
		border-top: 3px solid var(--site-accent);
		border-radius: 16px;
		background: var(--site-surface);
	}
	.action-body {
		display: flex;
		flex-direction: column;
		gap: 10px;
		height: 100%;
	}
	.action-body h3 {
		font-family: var(--site-font-display);
		font-size: 1.32rem;
		font-weight: 700;
		line-height: 1.2;
	}
	.action-body p {
		color: var(--site-muted);
		font-size: 0.95rem;
	}
	.action-links {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: auto;
		padding-top: 10px;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		min-height: 42px;
		padding: 0 16px;
		border: 1px solid var(--site-fill);
		border-radius: 10px;
		background: var(--site-fill);
		color: var(--site-on-fill);
		font-family: var(--site-font-sans);
		font-size: 0.91rem;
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
		filter: brightness(1.08);
	}
	.btn.quiet:hover {
		border-color: var(--site-accent);
		filter: none;
	}

	.pn {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 16px;
		margin-top: 48px;
		padding-top: 28px;
		border-top: 1px solid var(--site-line);
	}
	.pn a {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 16px 20px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
		color: inherit;
		text-decoration: none;
	}
	.pn a:hover {
		border-color: var(--site-accent);
	}
	.pn a.next {
		margin-left: auto;
		text-align: right;
	}
	.pn span {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
	}
	.pn b {
		color: var(--site-accent);
		font-family: var(--site-font-display);
		font-size: 1.05rem;
	}

	@media (max-width: 900px) {
		.contrast-cards,
		.families,
		.action-cards {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 520px) {
		.thumbs {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
