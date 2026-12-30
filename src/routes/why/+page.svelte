<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import { whyNavEntries } from '$lib/data/why-topics';
</script>

<SEO
	title="Why?"
	description="Why smrt combines compatible software building blocks with one permission model, staged form review, a built-in assistant and harness, and structured AI call data for model tuning."
	url={siteUrl('/why')}
/>

<article class="why-page">
	<header class="wrap hero">
		<p class="kicker">Why? · Refactoring the wheel for agentic software</p>
		<h1>Why smrt?</h1>
		<p class="sub">
			Everyone says "don't reinvent the wheel." The shift to agentic software exposed a catch:
			yesterday's wheels weren't built for an assistant that needs to understand your data, run your
			procedures, and operate your forms safely. <b>smrt</b> refactors the wheel—giving you
			compatible building blocks across web, desktop, and mobile so your software gets
			<b>a brain of its own</b>, your users get <b>dashboards they can talk to</b>, and every human
			or external agent plays by one set of rules.
		</p>
		<p class="cta">
			<a class="btn" href="/build">Build a running app</a>
			<a class="btn quiet" href="/why/building-blocks">Explore building blocks</a>
			<a class="btn quiet" href="/packages">Browse /packages</a>
		</p>
	</header>

	<section class="band" aria-labelledby="six-headaches-hub">
		<div class="wrap">
			<div class="head">
				<h2 id="six-headaches-hub">Six headaches — and how smrt eliminates each one.</h2>
				<p>
					Open any card below for the full walkthrough, real UI screenshots, interactive demos, and
					the exact packages behind it.
				</p>
			</div>
			<ul class="topic-cards">
				{#each whyNavEntries as item (item.href)}
					<li>
						<a class="topic-card" href={item.href}>
							<span class="topic-num">Headache {item.number} · {item.shortTitle}</span>
							<h3>{item.cardTitle}</h3>
							<p>{item.summary}</p>
							<span class="go">Read the deep dive →</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="band" aria-labelledby="stack-comparison">
		<div class="wrap">
			<div class="head">
				<h2 id="stack-comparison">Typical split stack vs smrt stack.</h2>
				<p>
					What teams stop maintaining by hand when one TypeScript model owns storage, screens,
					forms, permissions, and AI telemetry.
				</p>
			</div>
			<div class="table-scroll">
				<table>
					<thead>
						<tr>
							<th scope="col">Area</th>
							<th scope="col">Typical split stack</th>
							<th scope="col">smrt stack</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Everyday building blocks</th>
							<td
								>Six disconnected vendors and schemas for auth, billing, content, chat, and jobs.</td
							>
							<td>
								Compatible packages sharing the same users, workspaces, permissions, migrations, and
								UI shells (<a href="/why/building-blocks">six building-block families</a> ·
								<a href="/packages">all packages</a>).
							</td>
						</tr>
						<tr>
							<th scope="row">Screens, APIs &amp; agent tools</th>
							<td
								>Separate ORM models, REST controllers, form schemas, CLI scripts, and MCP tools.</td
							>
							<td>
								One <code>SmrtObject</code> class derives SQLite/DuckDB/Postgres schemas, screens,
								forms, REST, CLI, and MCP tools (<a href="/why/one-model">one model, every door</a
								>).
							</td>
						</tr>
						<tr>
							<th scope="row">Agent permissions</th>
							<td
								>Shared service keys or system-prompt instructions pretending to be access control.</td
							>
							<td>
								Closed-by-default allowlists, sensitive-field redaction, real user or bot
								principals, and workspace RLS (<a href="/why/agent-permissions">agent permissions</a
								>).
							</td>
						</tr>
						<tr>
							<th scope="row">Human review &amp; undo</th>
							<td
								>Silent background mutations or chat text users copy and paste into forms by hand.</td
							>
							<td>
								Browser forms stage proposals for human Apply/Undo, while sensitive server calls
								pause in single-use approval holds (<a href="/why/human-review">staged review</a>).
							</td>
						</tr>
						<tr>
							<th scope="row">Built-in assistant &amp; runner</th>
							<td>Custom chat transports, ad-hoc worker loops, and separate external MCP glue.</td>
							<td>
								Page-aware <code>AssistantDock</code>, supervised <code>smrt-harness</code> workers,
								and external MCP/WebMCP on the same rules (<a href="/why/built-in-agents"
									>built-in agents</a
								>).
							</td>
						</tr>
						<tr>
							<th scope="row">AI cost, prompts &amp; tuning</th>
							<td>Hardcoded prompt strings, vendor lock-in, and unsearchable plain-text logs.</td>
							<td>
								Structured <code>_smrt_ai_*</code> usage and run tables, live prompt overrides, tier
								fallbacks, spend gates, and <code>smrter</code> daily logs, 4-rung triage, dataset
								export, and canary tracks (<a href="/why/ai-tuning">AI calls &amp; tuning</a>).
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</div>
	</section>

	<section class="band" aria-labelledby="trust-planes">
		<div class="wrap">
			<div class="head">
				<h2 id="trust-planes">Three separate trust boundaries.</h2>
				<p>
					Development knowledge, server execution, and in-browser assistance never share an ambient
					permission boundary.
				</p>
			</div>
			<ul class="planes">
				<li class="plane-card">
					<span class="plane-tag">Plane 1 · Coding agents</span>
					<h3>Dev MCP (<code>smrt-dev-mcp</code>)</h3>
					<p class="boundary">Read-only workspace &amp; package inspection</p>
					<p>
						Reads your workspace, installed package contracts, and optional development system
						tables. Never boots your app entry or reads live record payloads or credentials.
					</p>
					<a href="/docs/tooling/dev-mcp">Dev MCP guide →</a>
				</li>
				<li class="plane-card">
					<span class="plane-tag">Plane 2 · Server runtime &amp; built-in agents</span>
					<h3>App MCP, Assistant &amp; Harness</h3>
					<p class="boundary">Principal + workspace + explicit scopes</p>
					<p>
						<code>mountMcpAppRoute</code>, <code>mountAssistantRoutes</code>, and
						<code>runHeadlessToolTurn</code> bind every call to a verified user or bot principal and workspace—with
						optional approval holds and persistent audit logs.
					</p>
					<a href="/docs/tooling/app-mcp">App MCP guide →</a>
				</li>
				<li class="plane-card">
					<span class="plane-tag">Plane 3 · Browser page</span>
					<h3>Browser WebMCP (<code>smrt-web</code> / <code>smrt-svelte</code>)</h3>
					<p class="boundary">Read-only default + human Apply / Clear / Undo</p>
					<p>
						<code>&lt;Provider webmcp&gt;</code> exposes read-only UI inspection by default, while
						<code>&lt;Form webmcp&gt;</code> stages edits for a trusted human click in
						<code>&lt;StagedControlReview&gt;</code>.
					</p>
					<a href="/docs/capabilities/webmcp">WebMCP guide →</a>
				</li>
			</ul>
		</div>
	</section>

	<section class="band" aria-labelledby="readiness-contract">
		<div class="wrap">
			<div class="head">
				<h2 id="readiness-contract">Release readiness contract.</h2>
				<p>
					Every technical domain and package reference displays one of five badges so you know what
					is production-settled before adopting it.
				</p>
			</div>
			<ul class="badges-grid">
				<li>
					<span class="badge stable">Stable</span>
					<p>
						Production API with documented contracts and automated test coverage across supported
						runtimes.
					</p>
				</li>
				<li>
					<span class="badge preview">Preview</span>
					<p>
						Shipped and runnable today; interfaces or external host compatibility (such as
						<code>smrt-mcp-openai</code> M8) may evolve before stabilizing.
					</p>
				</li>
				<li>
					<span class="badge experimental">Experimental</span>
					<p>
						Early capability with explicit opt-in (such as <code>smrt-android-host</code>) evaluated
						before broad rollout.
					</p>
				</li>
				<li>
					<span class="badge deprecated">Deprecated</span>
					<p>
						Compatibility shim kept only for migration (such as <code>smrt-affiliates</code> over
						<code>smrt-sales</code>). Do not pick for new applications.
					</p>
				</li>
				<li>
					<span class="badge roadmap">Roadmap / External</span>
					<p>
						Planned contracts or companion external tooling (such as <code>smrt-learning</code> and
						<code>smrt-training-studio</code>).
					</p>
				</li>
			</ul>
		</div>
	</section>

	<section class="band solid" aria-labelledby="why-next">
		<div class="wrap next-row">
			<div class="head">
				<h2 id="why-next">Try it in your browser or on your machine.</h2>
				<p>
					Assemble a mockup visually in build-a-boilerplate, poke at real controls in the
					playground, or read the SAADL and security references.
				</p>
			</div>
			<div class="next-links">
				<a class="next-btn primary" href="/build">Open Build tracks</a>
				<a class="next-btn" href="/packages">Packages overview</a>
				<a class="next-btn" href="/docs/reference/saadl">SAADL reference</a>
				<a class="next-btn" href="/docs/reference/security">Security defaults</a>
			</div>
		</div>
	</section>
</article>

<style>
	.why-page {
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		font-size: 1rem;
		line-height: 1.6;
	}
	.wrap {
		width: min(1120px, 100% - 32px);
		margin-inline: auto;
	}
	.hero {
		display: flex;
		flex-direction: column;
		gap: 18px;
		padding-block: 56px 52px;
	}
	.kicker {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
	}
	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2.2rem, 5vw, 3.6rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.05;
	}
	.sub {
		max-width: 44em;
		color: var(--site-muted);
		font-size: 1.08rem;
	}
	.sub b {
		color: var(--site-ink);
		font-weight: 600;
	}
	.cta {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 4px;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 20px;
		border: 1px solid var(--site-fill);
		border-radius: 10px;
		background: var(--site-fill);
		color: var(--site-on-fill);
		font-size: 0.96rem;
		font-weight: 600;
		text-decoration: none;
	}
	.btn.quiet {
		border-color: var(--site-line-strong);
		background: var(--site-surface);
		color: var(--site-ink);
	}
	.btn:hover {
		filter: brightness(1.08);
	}
	.btn.quiet:hover {
		border-color: var(--site-accent);
		filter: none;
	}

	.band {
		padding-block: 60px;
		border-top: 1px solid var(--site-line);
	}
	.band.solid {
		border-top-color: transparent;
		background: var(--site-fill);
		color: var(--site-on-fill);
	}
	.head {
		max-width: 44em;
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-bottom: 28px;
	}
	h2 {
		font-family: var(--site-font-display);
		font-size: clamp(1.6rem, 3.1vw, 2.25rem);
		font-weight: 700;
		letter-spacing: -0.025em;
		line-height: 1.1;
		text-wrap: balance;
	}
	.head p {
		color: var(--site-muted);
		font-size: 1.02rem;
	}
	.band.solid .head p {
		color: var(--site-on-fill);
	}

	ul {
		list-style: none;
	}
	.topic-cards {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.topic-cards li {
		display: flex;
	}
	.topic-card {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 22px;
		border: 1px solid var(--site-line);
		border-top: 3px solid var(--site-brass);
		border-radius: 14px;
		background: var(--site-surface);
		color: inherit;
		text-decoration: none;
		transition:
			border-color 0.15s ease,
			transform 0.15s ease;
	}
	.topic-card:hover {
		border-color: var(--site-accent);
		transform: translateY(-2px);
	}
	.topic-num {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.73rem;
		font-weight: 700;
	}
	.topic-card h3 {
		font-family: var(--site-font-display);
		font-size: 1.14rem;
		font-weight: 700;
		line-height: 1.26;
	}
	.topic-card p {
		color: var(--site-muted);
		font-size: 0.92rem;
	}
	.topic-card .go {
		margin-top: auto;
		padding-top: 10px;
		color: var(--site-accent);
		font-size: 0.88rem;
		font-weight: 600;
	}
	.topic-card:hover .go {
		text-decoration: underline;
	}

	.table-scroll {
		overflow-x: auto;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
	}
	table {
		width: 100%;
		min-width: 700px;
		border-collapse: collapse;
		text-align: left;
	}
	th,
	td {
		padding: 14px 18px;
		border-bottom: 1px solid var(--site-line);
		vertical-align: top;
	}
	tbody tr:last-child th,
	tbody tr:last-child td {
		border-bottom: 0;
	}
	thead th {
		background: var(--site-sunken);
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	tbody th {
		width: 210px;
		font-family: var(--site-font-display);
		font-size: 0.98rem;
		font-weight: 700;
	}
	td {
		color: var(--site-muted);
		font-size: 0.92rem;
	}
	td a {
		color: var(--site-accent);
		font-weight: 600;
		text-decoration: none;
	}
	td a:hover {
		text-decoration: underline;
	}
	table code,
	.planes code,
	.badges-grid code {
		font-family: var(--site-font-mono);
		font-size: 0.88em;
		color: var(--site-ink);
	}

	.planes {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.plane-card {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 22px;
		border: 1px solid var(--site-line);
		border-top: 3px solid var(--site-accent);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.plane-tag {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
	}
	.plane-card h3 {
		font-family: var(--site-font-display);
		font-size: 1.18rem;
		font-weight: 700;
		line-height: 1.25;
	}
	.boundary {
		padding: 6px 10px;
		border-radius: 8px;
		background: var(--site-sunken);
		color: var(--site-ink);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
	}
	.plane-card p:not(.boundary) {
		color: var(--site-muted);
		font-size: 0.92rem;
	}
	.plane-card a {
		margin-top: auto;
		color: var(--site-accent);
		font-size: 0.92rem;
		font-weight: 600;
		text-decoration: none;
	}
	.plane-card a:hover {
		text-decoration: underline;
	}

	.badges-grid {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		gap: 12px;
	}
	.badges-grid li {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 10px;
		padding: 18px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.badges-grid p {
		color: var(--site-muted);
		font-size: 0.87rem;
	}
	.badge {
		display: inline-flex;
		align-items: center;
		padding: 3px 10px;
		border-radius: 999px;
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
		font-weight: 700;
	}
	.badge.stable {
		background: var(--site-ok-soft);
		color: var(--site-ok);
	}
	.badge.preview {
		background: var(--site-warn-soft);
		color: var(--site-warn);
	}
	.badge.experimental {
		background: var(--site-accent-soft);
		color: var(--site-accent-strong);
	}
	.badge.deprecated {
		background: var(--site-danger-soft);
		color: var(--site-danger);
	}
	.badge.roadmap {
		background: var(--site-neutral-soft);
		color: var(--site-neutral);
	}

	.next-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
	}
	.next-row .head {
		margin-bottom: 0;
	}
	.next-links {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
	.next-btn {
		display: inline-flex;
		align-items: center;
		min-height: 42px;
		padding: 0 18px;
		border: 1px solid rgb(255 255 255 / 35%);
		border-radius: 10px;
		color: var(--site-on-fill);
		font-size: 0.92rem;
		font-weight: 600;
		text-decoration: none;
	}
	.next-btn.primary {
		border-color: var(--site-surface);
		background: var(--site-surface);
		color: var(--site-ink);
	}
	.next-btn:hover {
		text-decoration: underline;
	}

	@media (max-width: 960px) {
		.topic-cards {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.planes,
		.badges-grid {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 680px) {
		.hero {
			padding-block: 40px 36px;
		}
		.band {
			padding-block: 48px;
		}
		.topic-cards {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
