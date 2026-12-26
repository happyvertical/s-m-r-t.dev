<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import { KITCHEN_COMMAND } from '$lib/commands';
</script>

<SEO
	title="Start building"
	description="Try build-a-boilerplate in the browser, inspect live components in the playground, or scaffold a local project with smrt-start and dev MCP."
	url={siteUrl('/start')}
/>

<article class="start-page">
	<header class="wrap hero">
		<p class="kicker">Start</p>
		<h1>Start building in five minutes.</h1>
		<p class="sub">
			Pick the evaluation path that fits your workflow: shape a mockup in the browser, inspect
			governed components in the playground, or scaffold a local SvelteKit project.
		</p>
	</header>

	<section class="wrap tracks-section" aria-labelledby="evaluator-tracks">
		<h2 id="evaluator-tracks" class="sr">Three evaluation tracks</h2>
		<div class="tracks">
			<section class="track-card" aria-labelledby="track-browser">
				<span class="tag">01 · Plan in the browser</span>
				<h3 id="track-browser">build-a-boilerplate</h3>
				<p>
					Assemble capabilities on the feature map, test a live mockup in your browser, and export a
					cookbook JSON file or a structured coding-agent prompt with nothing to install.
				</p>
				<div class="actions">
					<a class="btn" href="/build-a-boilerplate">Open build-a-boilerplate</a>
					<a class="btn quiet" href="/demo">Explore the feature map</a>
				</div>
				<p class="track-note">
					Also see <a href="/tools">the developer tools index</a>.
				</p>
			</section>

			<section class="track-card" aria-labelledby="track-playground">
				<span class="tag">02 · Inspect live UI &amp; views</span>
				<h3 id="track-playground">Component playground</h3>
				<p>
					Try real <code>smrt-ui</code> controls and governed application views directly in the
					browser, including <code>Interactive Controls</code>,
					<code>Agent-aware form: success and refusal</code>, <code>Policy-Driven Form</code>,
					<code>Agent Dashboard</code>, <code>Room List</code>, and <code>Report detail</code>.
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
				<h3 id="track-local">smrt-start &amp; smrt-dev-mcp</h3>
				<p>
					Start the browser planner locally with the CLI, apply a library cookbook, clone the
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
				<h2 id="next-steps">Still comparing or automating?</h2>
				<p>
					Review the architecture thesis, browse the seven domain overviews, or hand your coding
					agent the machine-readable site index.
				</p>
			</div>
			<ul class="next-list">
				<li>
					<a href="/why-smrt">Why smrt</a>
					<span>SAADL thesis, stack comparison, and three-plane trust boundaries.</span>
				</li>
				<li>
					<a href="/domains">Platform domains</a>
					<span>Core layers, optional capability modules, and readiness badges.</span>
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
		letter-spacing: -0.015em;
		line-height: 1.2;
	}
	.track-card p {
		color: var(--site-muted);
		font-size: 0.94rem;
	}
	.track-card code {
		font-family: var(--site-font-mono);
		font-size: 0.88em;
		color: var(--site-ink);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 4px;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		min-height: 42px;
		padding: 0 18px;
		border: 1px solid var(--site-fill);
		border-radius: 10px;
		background: var(--site-fill);
		color: var(--site-on-fill);
		font-size: 0.93rem;
		font-weight: 600;
		text-decoration: none;
	}
	.btn.quiet {
		border-color: var(--site-line-strong);
		background: transparent;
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
		margin-top: auto;
		padding-top: 8px;
		border-top: 1px solid var(--site-line);
		font-size: 0.86rem;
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
		padding: 10px 14px;
		border-radius: 10px;
		background: var(--site-code-bg);
		color: var(--site-code-ink);
		font-family: var(--site-font-mono);
		font-size: 0.83rem;
		overflow-wrap: anywhere;
	}
	.cmd::before {
		content: '$ ';
		color: var(--site-code-dim);
	}
	.track-card .cmd code {
		font: inherit;
		color: inherit;
	}

	.local-links {
		display: flex;
		flex-direction: column;
		gap: 8px;
		list-style: none;
		padding-top: 4px;
	}
	.local-links a {
		font-size: 0.91rem;
	}

	.follow-on {
		margin-top: 64px;
		padding-top: 56px;
		border-top: 1px solid var(--site-line);
	}
	.follow-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
		gap: 44px;
		align-items: start;
	}
	.head {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.head h2 {
		font-family: var(--site-font-display);
		font-size: clamp(1.5rem, 2.8vw, 2rem);
		font-weight: 700;
		letter-spacing: -0.025em;
		line-height: 1.12;
	}
	.head p {
		color: var(--site-muted);
		font-size: 0.98rem;
	}
	.next-list {
		list-style: none;
		border-top: 1px solid var(--site-line);
	}
	.next-list li {
		display: grid;
		grid-template-columns: minmax(0, 11em) minmax(0, 1fr);
		gap: 16px;
		padding: 14px 0;
		border-bottom: 1px solid var(--site-line);
		font-size: 0.94rem;
	}
	.next-list code {
		font-family: var(--site-font-mono);
		font-size: 0.88em;
	}
	.next-list span {
		color: var(--site-muted);
	}

	@media (max-width: 960px) {
		.tracks,
		.follow-grid {
			grid-template-columns: minmax(0, 1fr);
		}
		.follow-grid {
			gap: 28px;
		}
	}
	@media (max-width: 600px) {
		.hero {
			padding-block: 40px 28px;
		}
		.next-list li {
			grid-template-columns: minmax(0, 1fr);
			gap: 4px;
		}
	}
</style>
