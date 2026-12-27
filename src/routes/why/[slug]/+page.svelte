<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import ScreenshotModal from '$lib/components/ScreenshotModal.svelte';
	import AgentAwareFormDemo from '$lib/ui-showcase/AgentAwareFormDemo.svelte';
	import {
		DirectiveReviewQueue,
		type DirectiveProposalView
	} from '@happyvertical/smrt-personas/svelte';
	import { whyNavEntries, type WhyTopic } from '$lib/data/why-topics';

	let { data }: { data: { topic: WhyTopic } } = $props();
	const topic = $derived(data.topic);
	const currentHref = $derived(`/why/${topic.slug}`);
	const navIndex = $derived(whyNavEntries.findIndex((item) => item.href === currentHref));
	const previous = $derived(navIndex > 0 ? whyNavEntries[navIndex - 1] : null);
	const next = $derived(
		navIndex >= 0 && navIndex < whyNavEntries.length - 1 ? whyNavEntries[navIndex + 1] : null
	);

	let modalIndex = $state<number | null>(null);

	let liveProposals = $state<DirectiveProposalView[]>([
		{
			id: 'demo-prop-1',
			personaName: 'Support Triage Teammate',
			agentClass: 'SupportTriageAgent',
			status: 'pending',
			confidence: 0.92,
			rationale:
				'Across 28 reviewer corrections this week, enterprise annual invoices with failed ACH retries were upgraded from normal to urgent.',
			currentInstructions:
				'Escalate tickets to urgent only when production access is down for multiple users.',
			proposedInstructions:
				'Escalate tickets to urgent when production access is down OR when an annual enterprise invoice hits a second failed ACH retry.'
		}
	]);
	let directiveDecisionNote = $state(
		'Try editing the proposed instructions above, then click Approve or Reject.'
	);

	function handleApproveDirective(id: string, edited?: string) {
		liveProposals = liveProposals.map((item) =>
			item.id === id
				? {
						...item,
						status: 'approved',
						proposedInstructions: edited ?? item.proposedInstructions
					}
				: item
		);
		directiveDecisionNote = edited
			? 'Approved with your reviewer edits—recorded in the persona directive ledger.'
			: 'Approved—the updated directive is now active for future runs.';
	}

	function handleRejectDirective(id: string) {
		liveProposals = liveProposals.map((item) =>
			item.id === id ? { ...item, status: 'rejected' } : item
		);
		directiveDecisionNote = 'Rejected—current instructions stay unchanged.';
	}

	function resetDirectiveDemo() {
		liveProposals = [
			{
				...liveProposals[0],
				status: 'pending',
				proposedInstructions:
					'Escalate tickets to urgent when production access is down OR when an annual enterprise invoice hits a second failed ACH retry.'
			}
		];
		directiveDecisionNote =
			'Reset to pending. Edit the proposed instructions, then click Approve or Reject.';
	}
</script>

<SEO title={topic.shortTitle} description={topic.lede} url={siteUrl(`/why/${topic.slug}`)} />

<article class="topic-page">
	<div class="wrap">
		<nav class="chapter-strip" aria-label="Six headaches smrt eliminates">
			<div class="crumb"><a href="/why">← Why?</a> <span>· Six headaches in depth</span></div>
			<ul>
				{#each whyNavEntries as item (item.href)}
					<li>
						<a href={item.href} aria-current={item.href === currentHref ? 'page' : undefined}>
							<span>{item.number}</span>
							{item.shortTitle}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<header class="hero">
			<p class="kicker">{topic.eyebrow}</p>
			<h1>{topic.title}</h1>
			<p class="lede">{topic.lede}</p>

			<div class="contrast-cards">
				<div class="contrast pain">
					<span>What usually goes wrong</span>
					<p>{topic.usualPain}</p>
				</div>
				<div class="contrast fix">
					<span>How smrt eliminates it</span>
					<p>{topic.smrtFix}</p>
				</div>
			</div>
		</header>

		<section class="screenshots" aria-label="Shipped user interface screenshots">
			{#each topic.screenshots as shot, idx (shot.src)}
				<figure class="shot-card">
					<div class="shot-chrome">
						<i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
						<span>{shot.chromeTitle}</span>
						<em>{shot.badge}</em>
					</div>
					<button
						type="button"
						class="shot-zoom-btn"
						onclick={() => (modalIndex = idx)}
						aria-label={`Enlarge ${shot.chromeTitle} screenshot`}
					>
						<img src={shot.src} alt={shot.alt} loading="eager" />
						<span class="zoom-hint" aria-hidden="true">⤢ Click to enlarge</span>
					</button>
					<figcaption>{shot.caption}</figcaption>
				</figure>
			{/each}
		</section>

		{#if topic.interactiveDemo === 'agent-form'}
			<section class="band" aria-labelledby="try-staged-form">
				<div class="head">
					<p class="kicker">Interactive walkthrough · Real smrt-ui registry</p>
					<h2 id="try-staged-form">Try staging, confirming, and refusing a change yourself.</h2>
					<p>
						Step through a permitted display-name proposal on the right, or click
						<strong>Attempt protected change</strong> below to watch the secret recovery-key policy refuse
						the adapter outright.
					</p>
				</div>
				<AgentAwareFormDemo />
			</section>
		{:else if topic.interactiveDemo === 'directive-queue'}
			<section class="band" aria-labelledby="try-directive-queue">
				<div class="head">
					<p class="kicker">Interactive component · @happyvertical/smrt-personas/svelte</p>
					<h2 id="try-directive-queue">Try the live DirectiveReviewQueue component.</h2>
					<p>
						Reviewer corrections draft a proposed instruction diff instead of mutating agent
						behavior silently. Edit the proposed text below and approve or reject it.
					</p>
				</div>
				<div class="live-widget">
					<DirectiveReviewQueue
						proposals={liveProposals}
						onApprove={handleApproveDirective}
						onReject={handleRejectDirective}
					/>
					<div class="widget-bar">
						<p role="status">{directiveDecisionNote}</p>
						{#if liveProposals[0]?.status !== 'pending'}
							<button type="button" class="reset-btn" onclick={resetDirectiveDemo}
								>Reset proposal</button
							>
						{/if}
					</div>
				</div>
			</section>
		{/if}

		<section class="band" aria-labelledby="how-it-works">
			<div class="head">
				<h2 id="how-it-works">How it works, step by step.</h2>
			</div>
			<ol class="stages">
				{#each topic.stages as stage (stage.step)}
					<li class="stage-card">
						<div class="stage-copy">
							<span class="step-tag">{stage.step}</span>
							<h3>{stage.title}</h3>
							<p class="plain">{stage.plain}</p>
							<ul class="bullets">
								{#each stage.bullets as bullet (bullet)}
									<li>{bullet}</li>
								{/each}
							</ul>
							{#if stage.note}
								<p class="caveat">{stage.note}</p>
							{/if}
						</div>

						{#if stage.code}
							<div class="code-box">
								{#if stage.filename}
									<p class="filename">{stage.filename}</p>
								{/if}
								<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
								<pre tabindex="0" role="group" aria-label={stage.title}><code>{stage.code}</code
									></pre>
							</div>
						{/if}
					</li>
				{/each}
			</ol>
		</section>

		<section class="band" aria-labelledby="go-deeper">
			<div class="head">
				<h2 id="go-deeper">Go one click deeper in the docs.</h2>
			</div>
			<ul class="related-grid">
				{#each topic.related as link (link.href)}
					<li>
						<a class="related-card" href={link.href}>
							<strong>{link.label}</strong>
							<p>{link.description}</p>
							<span>Open →</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>

		<nav class="pn" aria-label="Neighboring headache deep dives">
			{#if previous}
				<a href={previous.href} rel="prev">
					<span>← Previous ({previous.number})</span>
					<b>{previous.shortTitle}</b>
				</a>
			{:else}
				<a href="/why">
					<span>← Overview</span>
					<b>Why smrt?</b>
				</a>
			{/if}
			{#if next}
				<a class="next" href={next.href} rel="next">
					<span>Next ({next.number}) →</span>
					<b>{next.shortTitle}</b>
				</a>
			{:else}
				<a class="next" href="/build">
					<span>Ready to try it? →</span>
					<b>Build a running app</b>
				</a>
			{/if}
		</nav>
	</div>
</article>

<ScreenshotModal
	shots={topic.screenshots}
	activeIndex={modalIndex}
	onclose={() => (modalIndex = null)}
	onselect={(idx) => (modalIndex = idx)}
/>

<style>
	.topic-page {
		padding-bottom: 72px;
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		line-height: 1.6;
	}
	.wrap {
		width: min(1120px, 100% - 32px);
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
		padding-block: 36px 40px;
	}
	.kicker {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
	}
	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2rem, 4.3vw, 3.2rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.06;
		text-wrap: balance;
	}
	.lede {
		max-width: 48em;
		color: var(--site-muted);
		font-size: 1.07rem;
	}

	.contrast-cards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
		margin-top: 8px;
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
		color: var(--site-ink);
	}

	.screenshots {
		display: flex;
		flex-direction: column;
		gap: 22px;
		margin-bottom: 52px;
	}
	.shot-card {
		margin: 0;
		border: 1px solid var(--site-line-strong);
		border-radius: 16px;
		background: var(--site-surface);
		overflow: hidden;
		box-shadow: 0 22px 48px rgb(0 0 0 / 12%);
	}
	.shot-chrome {
		display: flex;
		align-items: center;
		gap: 7px;
		padding: 10px 16px;
		border-bottom: 1px solid var(--site-line);
		background: var(--site-sunken);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
		color: var(--site-muted);
	}
	.shot-chrome i {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--site-line-strong);
	}
	.shot-chrome i:first-child {
		background: var(--site-accent);
	}
	.shot-chrome span {
		margin-left: 4px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.shot-chrome em {
		margin-left: auto;
		font-style: normal;
		color: var(--site-accent);
		font-weight: 600;
		white-space: nowrap;
	}
	.shot-zoom-btn {
		position: relative;
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		border-bottom: 1px solid var(--site-line);
		background: transparent;
		cursor: zoom-in;
	}
	.shot-zoom-btn img {
		display: block;
		width: 100%;
		height: auto;
	}
	.zoom-hint {
		position: absolute;
		right: 12px;
		bottom: 12px;
		padding: 4px 10px;
		border-radius: 999px;
		background: rgb(15 12 10 / 82%);
		color: #f5ecdc;
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
		font-weight: 600;
	}
	.shot-card figcaption {
		padding: 14px 18px;
		color: var(--site-muted);
		font-size: 0.9rem;
	}

	.band {
		padding-block: 52px;
		border-top: 1px solid var(--site-line);
	}
	.head {
		max-width: 44em;
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin-bottom: 24px;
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

	.live-widget {
		padding: 20px;
		border: 1px solid var(--site-line-strong);
		border-radius: 16px;
		background: var(--site-surface);
	}
	.widget-bar {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		margin-top: 14px;
		padding-top: 12px;
		border-top: 1px solid var(--site-line);
		font-size: 0.88rem;
		color: var(--site-muted);
	}
	.reset-btn {
		padding: 6px 14px;
		border: 1px solid var(--site-line-strong);
		border-radius: 8px;
		background: var(--site-sunken);
		color: var(--site-ink);
		font-size: 0.84rem;
		font-weight: 600;
		cursor: pointer;
	}
	.reset-btn:hover {
		border-color: var(--site-accent);
	}

	.stages {
		display: flex;
		flex-direction: column;
		gap: 18px;
		list-style: none;
	}
	.stage-card {
		display: flex;
		flex-direction: column;
		gap: 18px;
		padding: 24px;
		border: 1px solid var(--site-line);
		border-radius: 16px;
		background: var(--site-surface);
	}
	.step-tag {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.75rem;
		font-weight: 700;
	}
	.stage-copy h3 {
		margin-top: 4px;
		font-family: var(--site-font-display);
		font-size: 1.3rem;
		font-weight: 700;
		line-height: 1.22;
	}
	.plain {
		margin-top: 8px;
		color: var(--site-ink);
		font-size: 0.98rem;
	}
	.bullets {
		margin-top: 12px;
		padding-left: 20px;
		display: flex;
		flex-direction: column;
		gap: 6px;
		color: var(--site-muted);
		font-size: 0.93rem;
		list-style: disc;
	}
	.caveat {
		margin-top: 14px;
		padding: 12px 16px;
		border-left: 3px solid var(--site-brass);
		border-radius: 8px;
		background: var(--site-sunken);
		color: var(--site-muted);
		font-size: 0.88rem;
	}
	.code-box {
		border-radius: 12px;
		background: var(--site-code-bg);
		color: var(--site-code-ink);
		overflow: hidden;
	}
	.filename {
		padding: 9px 16px;
		border-bottom: 1px solid rgb(255 255 255 / 10%);
		color: var(--site-code-dim);
		font-family: var(--site-font-mono);
		font-size: 0.73rem;
	}
	.code-box pre {
		margin: 0;
		padding: 16px 18px;
		overflow-x: auto;
		font-family: var(--site-font-mono);
		font-size: 0.81rem;
		line-height: 1.58;
	}

	.related-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
		list-style: none;
	}
	.related-grid li {
		display: flex;
	}
	.related-card {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 20px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
		color: inherit;
		text-decoration: none;
	}
	.related-card:hover {
		border-color: var(--site-accent);
	}
	.related-card strong {
		font-family: var(--site-font-display);
		font-size: 1.08rem;
	}
	.related-card p {
		color: var(--site-muted);
		font-size: 0.9rem;
	}
	.related-card span {
		margin-top: auto;
		padding-top: 6px;
		color: var(--site-accent);
		font-size: 0.86rem;
		font-weight: 600;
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

	@media (max-width: 860px) {
		.contrast-cards,
		.related-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
