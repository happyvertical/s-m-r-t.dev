<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import { KITCHEN_COMMAND } from '$lib/commands';
</script>

<SEO
	title="Build"
	description="Plan your app visually in build-a-boilerplate, inspect live controls in the playground, or scaffold a local project with smrt-start and dev MCP."
	url={siteUrl('/build')}
/>

<article class="start-page">
	<header class="wrap hero">
		<p class="kicker">Build</p>
		<h1>Build a running app in five minutes.</h1>
		<p class="sub">
			Pick the track that fits how you work: assemble a mockup in your browser, try real components
			in the playground, or generate a project on your machine.
		</p>
	</header>

	<section class="wrap tracks-section" aria-labelledby="evaluator-tracks">
		<h2 id="evaluator-tracks" class="sr">Three ways to build</h2>
		<div class="tracks">
			<section class="track-card" aria-labelledby="track-browser">
				<span class="tag">01 · Try or plan in the browser</span>
				<h3 id="track-browser">Cookbook demos &amp; build-a-boilerplate</h3>
				<p>
					Launch one of 16 ready-to-go cookbook apps directly in your browser, or choose a custom
					stack of capabilities and export a cookbook file or coding-agent prompt with nothing to
					install.
				</p>
				<div class="actions">
					<a class="btn" href="/demo">Browse live demo apps</a>
					<a class="btn quiet" href="/build-a-boilerplate?custom=1">Custom stack in planner</a>
				</div>
				<p class="track-note">
					Also see <a href="/tools">the developer tools index</a> and direct
					<a href="/build-a-boilerplate">build-a-boilerplate</a> workspace.
				</p>
			</section>

			<section class="track-card" aria-labelledby="track-playground">
				<span class="tag">02 · Inspect live UI &amp; views</span>
				<h3 id="track-playground">Component playground</h3>
				<p>
					Try real controls and application views directly in the browser—including staged
					agent-assisted forms, policy-driven forms, agent dashboards, chat rooms, invoices, and
					reports.
				</p>
				<div class="actions">
					<a class="btn" href="/playground">Open /playground</a>
				</div>
				<p class="track-note">
					Every control runs the same released packages documented on this site.
				</p>
			</section>

			<section class="track-card local" aria-labelledby="track-local">
				<span class="tag">03 · Scaffold locally</span>
				<h3 id="track-local">Kitchen CLI, cookbooks &amp; smrt-start</h3>
				<p>
					Open the visual planner locally with one command, apply a library cookbook, clone the
					minimal starter template, or connect read-only dev MCP to your coding agent.
				</p>
				<p class="cmd"><code>{`${KITCHEN_COMMAND}`}</code></p>
				<ul class="local-links">
					<li>
						<a href="/docs/getting-started#cookbook">Start from a cookbook →</a>
					</li>
					<li>
						<a href="/docs/getting-started/smrt-start">Clone smrt-start →</a>
					</li>
					<li>
						<a href="/docs/tooling/dev-mcp">Configure smrt-dev-mcp →</a>
					</li>
					<li>
						<a href="/docs/tooling/agent-plugin">Install the Agent Plugin →</a>
					</li>
					<li>
						<a href="/docs/tooling">Browse all developer tooling →</a>
					</li>
				</ul>
			</section>
		</div>
	</section>

	<section class="wrap follow-on" aria-labelledby="next-steps">
		<div class="follow-grid">
			<div class="head">
				<h2 id="next-steps">Still comparing or exploring?</h2>
				<p>
					Read how smrt eliminates common headaches, browse every ready-made building block, or hand
					your coding agent the machine-readable site index.
				</p>
			</div>
			<ul class="next-list">
				<li>
					<a href="/why">Why?</a>
					<span>How permissions, staged forms, built-in agents, and model tuning work.</span>
				</li>
				<li>
					<a href="/packages">Packages &amp; building blocks</a>
					<span>Every ready-to-compose capability and its component/interface support.</span>
				</li>
				<li>
					<a href="/llms.txt"><code>/llms.txt</code></a>
					<span>Single-line directory of every page and Markdown copy on this site.</span>
				</li>
			</ul>
		</div>
	</section>
</article>

<style>
	.start-page {
		padding-bottom: 80px;
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		line-height: 1.6;
	}
	.wrap {
		width: min(1120px, 100% - 32px);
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
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding-block: 64px 40px;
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
		font-size: clamp(2.15rem, 4.6vw, 3.35rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.05;
		text-wrap: balance;
	}
	.sub {
		max-width: 38em;
		color: var(--site-muted);
		font-size: 1.08rem;
	}

	.tracks {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
	}
	.track-card {
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 24px;
		border: 1px solid var(--site-line);
		border-top: 3px solid var(--site-brass);
		border-radius: 16px;
		background: var(--site-surface);
	}
	.track-card.local {
		border-top-color: var(--site-accent);
	}
	.track-card h3 {
		font-family: var(--site-font-display);
		font-size: 1.35rem;
		font-weight: 700;
		line-height: 1.2;
	}
	.track-card p {
		color: var(--site-muted);
		font-size: 0.95rem;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: auto;
		padding-top: 6px;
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
		font-size: 0.92rem;
		font-weight: 600;
		text-decoration: none;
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
	.track-note {
		font-size: 0.85rem !important;
	}
	.track-note a,
	.local-links a,
	.next-list a {
		color: var(--site-accent);
		font-weight: 600;
		text-decoration: none;
	}
	.track-note a:hover,
	.local-links a:hover,
	.next-list a:hover {
		text-decoration: underline;
	}
	.cmd {
		padding: 10px 12px;
		border: 1px solid var(--site-line);
		border-radius: 10px;
		background: var(--site-sunken);
		font-family: var(--site-font-mono);
		font-size: 0.8rem;
		color: var(--site-ink) !important;
		overflow-wrap: anywhere;
	}
	.cmd::before {
		content: '$ ';
		color: var(--site-muted);
	}
	.cmd code {
		font: inherit;
	}
	.local-links,
	.next-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.local-links li {
		font-size: 0.92rem;
	}

	.follow-on {
		margin-top: 56px;
		padding-top: 44px;
		border-top: 1px solid var(--site-line);
	}
	.follow-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: 40px;
		align-items: start;
	}
	.head {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	h2 {
		font-family: var(--site-font-display);
		font-size: clamp(1.5rem, 2.8vw, 2.1rem);
		font-weight: 700;
		line-height: 1.12;
	}
	.head p {
		color: var(--site-muted);
	}
	.next-list li {
		display: grid;
		grid-template-columns: minmax(0, 13em) minmax(0, 1fr);
		gap: 14px;
		padding: 12px 0;
		border-bottom: 1px solid var(--site-line);
		font-size: 0.94rem;
	}
	.next-list span {
		color: var(--site-muted);
	}
	.next-list code {
		font-family: var(--site-font-mono);
		font-size: 0.88rem;
	}

	@media (max-width: 960px) {
		.tracks,
		.follow-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 600px) {
		.next-list li {
			grid-template-columns: minmax(0, 1fr);
			gap: 4px;
		}
	}
</style>
