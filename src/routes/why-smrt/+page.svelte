<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
</script>

<SEO
	title="Agentic software architecture and permissions"
	description="Why smrt combines compatible software building blocks—accounts, workspaces, commerce, content, chat, workflows, and UI—with a built-in assistant, background harness, and shared permissions."
	url={siteUrl('/why-smrt')}
/>

<article class="why-page">
	<header class="wrap hero">
		<p class="kicker">Agentic software architecture</p>
		<h1>Why smrt</h1>
		<p class="sub">
			Most teams either spend months gluing incompatible libraries together or bolt an external AI
			wrapper onto a brittle API. <b>smrt</b> is a TypeScript framework for agentic software—giving you
			compatible building blocks for accounts, workspaces, commerce, content, messaging, jobs, and UI
			across web, desktop, and mobile, all wired for human screens, a built-in assistant, and external
			agents under one model.
		</p>
		<p class="cta">
			<a class="btn" href="/domains">Explore platform domains</a>
			<a class="btn quiet" href="/start">Start building</a>
		</p>
	</header>

	<section class="band" aria-labelledby="agent-permissions-deep-dive">
		<div class="wrap">
			<div class="head">
				<h2 id="agent-permissions-deep-dive">How agent permissions work.</h2>
				<p>
					Discovery never grants permission. Whether an action comes from the built-in assistant, a
					background harness, an external MCP client, or a browser tab, four checks enforce what an
					agent can see and change.
				</p>
			</div>
			<ol class="perm-grid">
				<li class="perm-card">
					<span class="perm-step">Layer 01 · Auth defaults &amp; surface allowlists</span>
					<h3>Fail-closed requests, explicit surface allowlists</h3>
					<p>
						Generated routes require authentication by default (<code>api.public</code> defaults to
						<code>false</code>), while leaving <code>api</code> unset still generates standard CRUD
						when route generation is on. Use <code>@smrt({`{ api: false }`})</code>,
						<code>include</code> allowlists, or <code>ObjectRegistry.registerOverride()</code> to
						close unused actions, and mark private fields <code>sensitive</code> or
						<code>readPermission</code>.
					</p>
				</li>
				<li class="perm-card">
					<span class="perm-step">Layer 02 · Identity &amp; tenancy</span>
					<h3>Agents act as real principals inside one workspace</h3>
					<p>
						<code>smrt-users</code> and <code>smrt-tenancy</code> resolve a signed-in user or a
						non-login <code>ServicePrincipalService</code> bot account.
						<code>mountMcpAppRoute</code> checks <code>requiredScopes</code>, role permissions, and
						PostgreSQL RLS down to each row.
					</p>
				</li>
				<li class="perm-card">
					<span class="perm-step">Layer 03 · Review &amp; approvals</span>
					<h3>Browser changes wait for a click; sensitive server calls pause</h3>
					<p>
						In the browser, <code>&lt;Form webmcp&gt;</code> stages edits into
						<code>&lt;StagedControlReview&gt;</code> so a person clicks Apply, Clear, or Undo. On
						the server, <code>smrt-approvals</code> (<code>Experimental</code>) holds sensitive
						actions behind revision-bound sign-off.
					</p>
				</li>
				<li class="perm-card">
					<span class="perm-step">Layer 04 · AI spend &amp; audit</span>
					<h3>Kill switches, caps, and recorded run trails</h3>
					<p>
						<code>registerHostedInferenceGate</code> (<code>@happyvertical/smrt-inference/gate</code
						>) checks kill switches, entitlements, and per-user/workspace spend caps before every
						hosted call, while <code>_smrt_ai_usage</code> and <code>_smrt_ai_runs</code> audit every
						step.
					</p>
				</li>
			</ol>
		</div>
	</section>

	<section class="band" aria-labelledby="builtin-agent-stack">
		<div class="wrap split">
			<div class="head">
				<h2 id="builtin-agent-stack">
					Built-in assistant, background harness, and scheduled agents.
				</h2>
				<p>
					You do not have to bolt on a separate AI service to give your users an assistant or run
					autonomous background workflows.
				</p>
			</div>
			<div class="prose-card">
				<p>
					<strong>In-app assistant (<code>@happyvertical/smrt-chat</code> · Stable):</strong>
					<code>AssistantDock</code>, <code>FloatingAssistant</code>, and
					<code>mountAssistantRoutes</code> ship an embedded assistant (default id
					<code>smrt-assistant</code>) that sees mounted page surfaces and asks structured follow-up
					questions while obeying the signed-in user's permissions.
				</p>
				<p>
					<strong
						>Background orchestration (<code>@happyvertical/smrt-harness</code> · Preview):</strong
					>
					<code>HarnessOrchestrator</code> and <code>HeadlessForeman</code> coordinate CLI and ACP
					workers plus <code>runHeadlessToolTurn</code> (<code
						>@happyvertical/smrt-chat/headless</code
					>) with independent verification before publishing results.
				</p>
				<p>
					<strong
						>Scheduled &amp; learning agents (<code>smrt-agents</code> · Stable /
						<code>smrt-personas</code> · Preview):</strong
					>
					Run tenant-scoped scheduled agents and review proposed prompt improvements inside
					<code>DirectiveReviewQueue</code> before behavior changes.
				</p>
				<p class="inline-links">
					<a href="/domains/agent-integration">Explore agent integration →</a>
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
							<th scope="row">Built-in assistant &amp; harness</th>
							<td>Custom chat threads, ad-hoc tool runners, and fragile prompt glue code.</td>
							<td>
								<code>AssistantDock</code> / <code>mountAssistantRoutes</code> (<code
									>smrt-chat</code
								>) plus <code>smrt-harness</code> (<span class="inline-tag">Preview</span>) bounded
								worker orchestration.
							</td>
						</tr>
						<tr>
							<th scope="row">Agent permissions &amp; MCP</th>
							<td
								>A separate MCP server duplicating auth checks, input schemas, and application
								rules.</td
							>
							<td>
								<code>mountMcpAppRoute</code> enforces authenticated principals, tenant isolation,
								and
								<code>requiredScopes</code> on every allowlisted action.
							</td>
						</tr>
						<tr>
							<th scope="row">AI cost, prompts &amp; fallbacks</th>
							<td>Vendor-locked SDK calls, hardcoded prompts, and scattered log lines.</td>
							<td>
								Automatic <code>_smrt_ai_usage</code> and <code>_smrt_ai_runs</code> rows,
								<code>@happyvertical/smrt-prompts</code> overrides, and
								<code>@happyvertical/smrt-inference</code> spend gates &amp; fallbacks.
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
					<span class="plane-tag">Plane 2 · Server runtime &amp; built-in agents</span>
					<h3>
						App MCP &amp; Assistant (<code>smrt-app-mcp</code>, <code>smrt-chat</code>,
						<code>smrt-harness</code>)
					</h3>
					<p class="boundary">Principal + tenant + <code>requiredScopes</code></p>
					<p>
						<code>mountMcpAppRoute</code>, <code>mountAssistantRoutes</code>, and
						<code>runHeadlessToolTurn</code> bind calls to a verified principal and tenant, failing
						closed on missing auth or scope checks—with opt-in
						<code>createApprovalMcpGate</code> for App MCP, <code>OwnerApprovalAuthority</code> for
						assistant routes, and explicit <code>allowedTools</code> plus live RBAC checks in headless
						workers.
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

	<section class="band" aria-labelledby="six-problems">
		<div class="wrap">
			<div class="head">
				<h2 id="six-problems">Six problems smrt removes in human terms.</h2>
				<p>Every guarantee maps directly to shipped packages and tests in the framework.</p>
			</div>
			<ul class="problems">
				<li>
					<h3>1. Skip months of SaaS plumbing with compatible packages</h3>
					<p>
						Users, roles, customer workspaces, commerce, content, jobs, migrations, and UI shells
						share one model, permissions, forms, AI tables, and agent tools instead of stitching
						incompatible vendors together.
					</p>
				</li>
				<li>
					<h3>2. Stop building screens and AI tools separately</h3>
					<p>
						One <code>SmrtObject</code> updates your database, REST routes, branded CLI, app MCP tools,
						and browser screens together.
					</p>
				</li>
				<li>
					<h3>3. Control what agents can see and touch</h3>
					<p>
						No accidental public endpoints or ambient admin tokens. Opt into actions explicitly,
						bind agents to user or service principals with PostgreSQL RLS, and gate hosted spend.
					</p>
				</li>
				<li>
					<h3>4. Ship a built-in assistant and worker harness without boilerplate</h3>
					<p>
						Mount <code>AssistantDock</code> / <code>FloatingAssistant</code> in your app shell and
						run <code>smrt-harness</code> (<span class="inline-tag">Preview</span>) or
						<code>smrt-agents</code> for background tasks.
					</p>
				</li>
				<li>
					<h3>5. Review edits and approve risky actions before they stick</h3>
					<p>
						Browser forms stage proposed values in <code>&lt;StagedControlReview&gt;</code> for
						Apply, Clear, or Undo; server workflows pause behind <code>smrt-approvals</code>.
					</p>
				</li>
				<li>
					<h3>6. Keep every tracked AI call, prompt version, and evaluation</h3>
					<p>
						Record <code>_smrt_ai_usage</code> and <code>_smrt_ai_runs</code>, compare prompt
						variants with <code>smrt ai:compare</code>, and store evaluations for tuning.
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
		max-width: 42em;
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

	.perm-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
		list-style: none;
	}
	.perm-card {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 22px;
		border: 1px solid var(--site-line);
		border-top: 3px solid var(--site-brass);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.perm-step {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
		font-weight: 700;
	}
	.perm-card h3 {
		font-family: var(--site-font-display);
		font-size: 1.15rem;
		font-weight: 700;
	}
	.perm-card p {
		color: var(--site-muted);
		font-size: 0.94rem;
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
	.prose-card strong {
		color: var(--site-ink);
	}
	.prose-card code,
	.perm-card code,
	table code,
	.planes code,
	.problems code,
	.badges-grid code {
		font-family: var(--site-font-mono);
		font-size: 0.88em;
		color: var(--site-ink);
	}
	.inline-tag {
		display: inline-block;
		padding: 1px 6px;
		border-radius: 999px;
		background: var(--site-warn-soft);
		color: var(--site-warn);
		font-family: var(--site-font-mono);
		font-size: 0.72em;
		font-weight: 700;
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
		.perm-grid,
		.problems {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
