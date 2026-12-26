<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
</script>

<SEO
	title="Architecture and agentic thesis"
	description="Why smrt combines application logic, human screens, AI observability, and agent tools under one TypeScript model."
	url={siteUrl('/why-smrt')}
/>

<article class="why-page">
	<header class="wrap hero">
		<p class="kicker">Architecture &amp; agentic thesis</p>
		<h1>Why smrt</h1>
		<p class="sub">
			Most agent tooling fails because it is bolted onto a separate API that lacks the UI's rules,
			field policies, and permissions. <b>smrt</b> models Software as Agentic Domain Logic (SAADL), so
			people and agents share one typed TypeScript model.
		</p>
		<p class="cta">
			<a class="btn" href="/domains">Explore platform domains</a>
			<a class="btn quiet" href="/start">Start building</a>
		</p>
	</header>

	<section class="band" aria-labelledby="saadl-thesis">
		<div class="wrap split">
			<div class="head">
				<h2 id="saadl-thesis">One model, not a bolted-on agent wrapper.</h2>
				<p>
					When your database schema, REST endpoints, CLI flags, browser forms, and MCP tools live in
					different places, every rule gets written twice and enforced differently.
				</p>
			</div>
			<div class="prose-card">
				<p>
					In a typical app, people interact through validated browser forms while agents call a
					separate wrapper API. Over time, permissions drift, tenant filters are missed on one
					route, and browser assistants act outside the controls a user can see.
				</p>
				<p>
					With <code>SmrtObject</code> and <code>@smrt()</code>, one TypeScript class generates
					storage migrations, allowlist-scoped REST routes, branded CLI commands, principal-bound
					app MCP tools, and browser WebMCP tools. Every surface obeys the same tenant, scope, and
					field policies.
				</p>
				<p class="inline-links">
					<a href="/docs/reference/saadl">Read the SAADL specification →</a>
					<a href="/docs/reference/security">Read security defaults →</a>
				</p>
			</div>
		</div>
	</section>

	<section class="band" aria-labelledby="stack-comparison">
		<div class="wrap">
			<div class="head">
				<h2 id="stack-comparison">Typical split stack vs smrt stack.</h2>
				<p>
					See what teams stop stitching together by hand when one typed model owns storage,
					interfaces, AI telemetry, and browser controls.
				</p>
			</div>
			<div class="table-scroll">
				<table>
					<thead>
						<tr>
							<th scope="col">Layer</th>
							<th scope="col">Typical split stack</th>
							<th scope="col">smrt stack</th>
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">ORM, schema &amp; migrations</th>
							<td
								>Separate ORM models, hand-written Zod validators, and ad-hoc migration scripts.</td
							>
							<td>
								One <code>SmrtObject</code> class drives SQLite, PostgreSQL, or DuckDB schemas with
								explicit <code>smrt db:generate</code> and <code>smrt db:status --parity</code>.
							</td>
						</tr>
						<tr>
							<th scope="row">REST routes &amp; clients</th>
							<td>Hand-maintained API controllers, OpenAPI specs, and separate client fetchers.</td>
							<td>
								Allowlist-scoped REST endpoints from <code>@smrt({`{ api }`})</code> paired with
								typed <code>SmrtCollection</code> reads and writes.
							</td>
						</tr>
						<tr>
							<th scope="row">MCP server tools</th>
							<td
								>A separate MCP server duplicating auth checks, input schemas, and application
								rules.</td
							>
							<td>
								<code>mountMcpAppRoute</code> exposes selected model actions with principal, tenant,
								and <code>requiredScopes</code> enforced.
							</td>
						</tr>
						<tr>
							<th scope="row">AI cost, prompts &amp; fallbacks</th>
							<td>Vendor-locked SDK calls, hardcoded prompts, and scattered log lines.</td>
							<td>
								Automatic <code>_smrt_ai_usage</code> and <code>_smrt_ai_runs</code> rows,
								<code>@happyvertical/smrt-prompts</code> overrides, and
								<code>@happyvertical/smrt-inference</code> tier fallbacks.
							</td>
						</tr>
						<tr>
							<th scope="row">Browser assistant &amp; forms</th>
							<td>Unconstrained DOM automation or a chat widget disconnected from form state.</td>
							<td>
								Read-only <code>smrt_ui_*</code> WebMCP tools plus <code>&lt;Form webmcp&gt;</code>
								staging edits into <code>&lt;StagedControlReview&gt;</code>.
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
					Development knowledge, server execution, and in-browser assistance never share a single
					ambient permission boundary.
				</p>
			</div>
			<ul class="planes">
				<li class="plane-card">
					<span class="plane-tag">Plane 1 · Coding agents</span>
					<h3>Dev MCP (<code>smrt-dev-mcp</code>)</h3>
					<p class="boundary">Read-only workspace &amp; package inspection</p>
					<p>
						Reads your workspace, installed package <code>AGENTS.md</code> contracts, and optional development
						DB system tables. Never runs your app entry or reads live record payloads or credentials.
					</p>
					<a href="/docs/tooling/dev-mcp">Dev MCP guide →</a>
				</li>
				<li class="plane-card">
					<span class="plane-tag">Plane 2 · Server runtime</span>
					<h3>Runtime Server MCP (<code>smrt-app-mcp</code>)</h3>
					<p class="boundary">Principal + tenant + <code>requiredScopes</code></p>
					<p>
						<code>mountMcpAppRoute</code> runs every tool call inside
						<code>runtime.runAsPrincipal</code> with explicit tenant isolation and scope checks, failing
						closed when any binding is missing.
					</p>
					<a href="/docs/tooling/app-mcp">App MCP guide →</a>
				</li>
				<li class="plane-card">
					<span class="plane-tag">Plane 3 · Browser page</span>
					<h3>Browser WebMCP (<code>smrt-web</code> / <code>smrt-svelte</code>)</h3>
					<p class="boundary">Read-only default + human Apply / Clear / Undo</p>
					<p>
						<code>&lt;Provider webmcp&gt;</code> exposes six fixed <code>smrt_ui_*</code> tools in
						read-only mode. <code>&lt;Form webmcp&gt;</code> stages edits into
						<code>ControlInteractionRegistry</code> for <code>&lt;StagedControlReview&gt;</code>.
					</p>
					<a href="/docs/capabilities/webmcp">WebMCP guide →</a>
				</li>
			</ul>
		</div>
	</section>

	<section class="band" aria-labelledby="five-problems">
		<div class="wrap">
			<div class="head">
				<h2 id="five-problems">Five concrete problems eliminated.</h2>
				<p>Every claim maps directly to shipped modules and checks in the framework.</p>
			</div>
			<ul class="problems">
				<li>
					<h3>1. Drift between DB, API, CLI, MCP, and UI</h3>
					<p>
						Stop rewriting validators, OpenAPI schemas, CLI flags, and agent tool wrappers every
						time a model changes. <code>SmrtObject</code>, <code>SmrtCollection</code>,
						<code>@smrt({`{ api, mcp, cli }`})</code>, <code>smrt-app-mcp</code>,
						<code>smrt-app-cli</code>, and <code>smrt-web</code> keep one definition.
					</p>
				</li>
				<li>
					<h3>2. Blind AI spend, outages, and unmeasured prompt edits</h3>
					<p>
						Stop hardcoding vendor model IDs and losing cost visibility. Every call writes
						<code>_smrt_ai_usage</code>, links <code>_smrt_ai_runs</code>, supports
						<code>smrt ai:compare</code>, layers <code>smrt-prompts</code> overrides, and routes
						<code>smrt-inference</code> quality tiers and fusions.
					</p>
				</li>
				<li>
					<h3>3. Unsafe browser edits and confused-deputy MCP endpoints</h3>
					<p>
						Stop exposing unauthenticated server routes or letting browser scripts mutate forms
						silently. Combine read-only <code>smrt-dev-mcp</code>, principal-bound
						<code>smrt-app-mcp</code>, and <code>&lt;StagedControlReview&gt;</code>.
					</p>
				</li>
				<li>
					<h3>4. Multi-tenant leaks, STI hacks, and brittle foreign keys</h3>
					<p>
						Stop relying on manual <code>WHERE tenant_id = ?</code> clauses. Use
						<code>@happyvertical/smrt-tenancy</code> with PostgreSQL RLS, qualified
						<code>@scope/pkg:Class</code> STI discriminators, <code>@crossPackageRef</code>, and
						<code>@happyvertical/smrt-fields</code> policies.
					</p>
				</li>
				<li>
					<h3>5. Local-to-production DB mismatch and runtime DDL</h3>
					<p>
						Stop discovering schema differences in production. Test in isolated SQLite, DuckDB, or
						PGlite with <code>@happyvertical/smrt-vitest</code>, generate explicit migrations with
						<code>smrt db:generate</code>, and verify parity with
						<code>smrt db:status --parity</code>.
					</p>
				</li>
			</ul>
		</div>
	</section>

	<section class="band" aria-labelledby="readiness-contract">
		<div class="wrap">
			<div class="head">
				<h2 id="readiness-contract">Release readiness contract.</h2>
				<p>
					Every domain and package page displays one of five badges so your team knows what is
					production-ready before installing it.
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
						Early capability with explicit opt-in or stubs (such as <code>smrt-approvals</code>,
						<code>smrt-ingestion</code>, <code>smrt-android-host</code>, and
						<code>smrt-gnode</code>).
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
						Planned work or separate external tooling not shipped in the main package tree (such as
						<code>smrt-learning</code> and <code>smrt-training-studio</code>).
					</p>
				</li>
			</ul>
		</div>
	</section>

	<section class="band solid" aria-labelledby="why-next">
		<div class="wrap next-row">
			<div class="head">
				<h2 id="why-next">Explore the stack in practice.</h2>
				<p>
					Inspect the seven capability domains, read the security and SAADL specifications, or try
					the planner in your browser.
				</p>
			</div>
			<div class="next-links">
				<a class="next-btn primary" href="/domains">Browse all 7 domains</a>
				<a class="next-btn" href="/start">Start building</a>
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
		padding-block: 64px 56px;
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
		max-width: 40em;
		color: var(--site-muted);
		font-size: 1.1rem;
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
		padding-block: 64px;
		border-top: 1px solid var(--site-line);
	}
	.band.solid {
		border-top-color: transparent;
		background: var(--site-fill);
		color: var(--site-on-fill);
	}
	.head {
		max-width: 42em;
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

	.split {
		display: grid;
		grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
		gap: 40px;
		align-items: start;
	}
	.split .head {
		margin-bottom: 0;
	}
	.prose-card {
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 24px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.prose-card p {
		color: var(--site-muted);
		font-size: 0.96rem;
	}
	.prose-card code,
	table code,
	.planes code,
	.problems code,
	.badges-grid code {
		font-family: var(--site-font-mono);
		font-size: 0.88em;
		color: var(--site-ink);
	}
	.inline-links {
		display: flex;
		flex-wrap: wrap;
		gap: 10px 20px;
		margin-top: 4px;
	}
	.inline-links a,
	.plane-card a {
		color: var(--site-accent);
		font-weight: 600;
		text-decoration: none;
	}
	.inline-links a:hover,
	.plane-card a:hover {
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

	ul {
		list-style: none;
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
		font-size: 0.92rem;
	}

	.problems {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
	}
	.problems li {
		padding: 20px 22px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.problems h3 {
		font-family: var(--site-font-display);
		font-size: 1.12rem;
		font-weight: 700;
		line-height: 1.25;
	}
	.problems p {
		margin-top: 8px;
		color: var(--site-muted);
		font-size: 0.92rem;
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
		.split,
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
		.problems {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
