<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import { KITCHEN_COMMAND } from '$lib/commands';

	type SurfaceId = 'db' | 'rest' | 'ui' | 'webmcp' | 'mcp' | 'cli';

	let activeSurface = $state<SurfaceId>('db');

	const surfaces: { id: SurfaceId; label: string }[] = [
		{ id: 'db', label: 'Database & migrations' },
		{ id: 'rest', label: 'REST API' },
		{ id: 'ui', label: 'Browser UI & forms' },
		{ id: 'webmcp', label: 'Browser WebMCP' },
		{ id: 'mcp', label: 'App MCP' },
		{ id: 'cli', label: 'Branded CLI' }
	];

	function handleTabKeydown(event: KeyboardEvent, index: number) {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
		event.preventDefault();
		const nextIndex =
			event.key === 'ArrowRight'
				? (index + 1) % surfaces.length
				: (index - 1 + surfaces.length) % surfaces.length;
		activeSurface = surfaces[nextIndex].id;
		const tabEl = document.getElementById(`tab-${surfaces[nextIndex].id}`);
		tabEl?.focus();
	}
</script>

<SEO
	title="smrt framework"
	description="smrt is an MIT-licensed TypeScript stack for agentic software. One @smrt() model generates storage, REST, CLI, MCP, and browser screens under shared rules."
	url={siteUrl()}
/>

<div class="landing">
	<section class="hero">
		<div class="wrap hero-grid">
			<div class="hero-copy">
				<p class="kicker">TypeScript framework · MIT licensed</p>
				<h1>One typed model for <em>people and agents</em>.</h1>
				<p class="sub">
					Define an application object once with <code>@smrt()</code>. <b>smrt</b> generates the database
					schema, REST routes, CLI commands, MCP tools, and browser screens under one set of permissions.
				</p>
				<p class="cta">
					<a class="btn" href="/start">Start building</a>
					<a class="btn quiet" href="/domains">Explore domains</a>
				</p>
				<div class="install">
					<p class="cmd"><code>{`${KITCHEN_COMMAND}`}</code></p>
					<p class="fine">
						Opens the planner in your browser. Pick your features, then send them to the kitchen.
					</p>
				</div>
			</div>

			<div class="panel">
				<div class="panel-top">
					<p class="file">src/lib/objects/Widget.ts</p>
					<!-- A scrollable region must be focusable (axe scrollable-region-focusable). -->
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<pre tabindex="0" role="group" aria-label="The Widget model"><code
							>{`import { TenantScoped, tenantId } from '@happyvertical/smrt-tenancy';

@TenantScoped({ mode: 'required' })
@smrt({ api: { include: ['list', 'create'] }, mcp: true, cli: true })
export class Widget extends SmrtObject {
  @tenantId()
  tenantId = '';

  name = '';
  inStock = 0;
  leftHanded = false;
}`}</code
						></pre>
				</div>

				<div class="surfaces-bar">
					<span id="surface-label" class="bar-label">Six generated surfaces</span>
					<div class="tabs" role="tablist" aria-labelledby="surface-label">
						<button
							id="tab-db"
							type="button"
							role="tab"
							aria-selected={activeSurface === 'db'}
							aria-controls="panel-db"
							tabindex={activeSurface === 'db' ? 0 : -1}
							onclick={() => (activeSurface = 'db')}
							onkeydown={(e) => handleTabKeydown(e, 0)}
						>
							Database &amp; migrations
						</button>
						<button
							id="tab-rest"
							type="button"
							role="tab"
							aria-selected={activeSurface === 'rest'}
							aria-controls="panel-rest"
							tabindex={activeSurface === 'rest' ? 0 : -1}
							onclick={() => (activeSurface = 'rest')}
							onkeydown={(e) => handleTabKeydown(e, 1)}
						>
							REST API
						</button>
						<button
							id="tab-ui"
							type="button"
							role="tab"
							aria-selected={activeSurface === 'ui'}
							aria-controls="panel-ui"
							tabindex={activeSurface === 'ui' ? 0 : -1}
							onclick={() => (activeSurface = 'ui')}
							onkeydown={(e) => handleTabKeydown(e, 2)}
						>
							Browser UI &amp; forms
						</button>
						<button
							id="tab-webmcp"
							type="button"
							role="tab"
							aria-selected={activeSurface === 'webmcp'}
							aria-controls="panel-webmcp"
							tabindex={activeSurface === 'webmcp' ? 0 : -1}
							onclick={() => (activeSurface = 'webmcp')}
							onkeydown={(e) => handleTabKeydown(e, 3)}
						>
							Browser WebMCP
						</button>
						<button
							id="tab-mcp"
							type="button"
							role="tab"
							aria-selected={activeSurface === 'mcp'}
							aria-controls="panel-mcp"
							tabindex={activeSurface === 'mcp' ? 0 : -1}
							onclick={() => (activeSurface = 'mcp')}
							onkeydown={(e) => handleTabKeydown(e, 4)}
						>
							App MCP
						</button>
						<button
							id="tab-cli"
							type="button"
							role="tab"
							aria-selected={activeSurface === 'cli'}
							aria-controls="panel-cli"
							tabindex={activeSurface === 'cli' ? 0 : -1}
							onclick={() => (activeSurface = 'cli')}
							onkeydown={(e) => handleTabKeydown(e, 5)}
						>
							Branded CLI
						</button>
					</div>
				</div>

				<p class="sr" role="status">
					{#if activeSurface === 'db'}
						Showing Database and migrations surface
					{:else if activeSurface === 'rest'}
						Showing REST API surface
					{:else if activeSurface === 'ui'}
						Showing Browser UI and forms surface
					{:else if activeSurface === 'webmcp'}
						Showing Browser WebMCP surface
					{:else if activeSurface === 'mcp'}
						Showing App MCP surface
					{:else}
						Showing Branded CLI surface
					{/if}
				</p>

				<div class="answer">
					<div
						id="panel-db"
						role="tabpanel"
						aria-labelledby="tab-db"
						hidden={activeSurface !== 'db'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" role="group" aria-label="Generated schema and migration check"><code
								>{`$ smrt db:generate && smrt db:status --parity

-- SQLite / PostgreSQL / DuckDB
CREATE TABLE widgets (
  id TEXT PRIMARY KEY,
  tenant_id TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  in_stock INTEGER NOT NULL DEFAULT 0,
  left_handed BOOLEAN NOT NULL DEFAULT false
);`}</code
							></pre>
					</div>

					<div
						id="panel-rest"
						role="tabpanel"
						aria-labelledby="tab-rest"
						hidden={activeSurface !== 'rest'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" role="group" aria-label="Generated REST API response"><code
								>{`GET /api/widgets
Authorization: Bearer <principal-token>
Scope: widgets.read · Allowlist: ['list', 'create']

200 OK
[
  { "name": "Left-handed doodad", "inStock": 40, "leftHanded": true },
  { "name": "Gizmo, regular", "inStock": 400, "leftHanded": false },
  { "name": "Nick-nack, assorted", "inStock": 12, "leftHanded": false }
]`}</code
							></pre>
					</div>

					<div
						id="panel-ui"
						role="tabpanel"
						aria-labelledby="tab-ui"
						hidden={activeSurface !== 'ui'}
					>
						<div class="screen">
							<table>
								<caption>
									<b>Widgets</b>
									<span>Acme Corp · 3 of 3</span>
								</caption>
								<thead class="sr">
									<tr>
										<th scope="col">Name</th>
										<th scope="col">Kind</th>
										<th scope="col">In stock</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<td>Left-handed doodad</td>
										<td class="kind">left-handed</td>
										<td class="count">40</td>
									</tr>
									<tr>
										<td>Gizmo, regular</td>
										<td class="kind"></td>
										<td class="count">400</td>
									</tr>
									<tr>
										<td>Nick-nack, assorted</td>
										<td class="kind"></td>
										<td class="count">12</td>
									</tr>
								</tbody>
							</table>
							<p class="screen-foot">
								Rendered with <code>&lt;Form enhance&gt;</code> and a reactive
								<code>smrt-web</code> collection.
							</p>
						</div>
					</div>

					<div
						id="panel-webmcp"
						role="tabpanel"
						aria-labelledby="tab-webmcp"
						hidden={activeSurface !== 'webmcp'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" role="group" aria-label="Browser WebMCP staged control flow"><code
								>{`// <Form id="widget-editor" webmcp> registers widget-editor_stage_changes
// Agent proposals stage into ControlInteractionRegistry for human review
→ tool call  widget-editor_stage_changes({ changes: { inStock: 45 } })
← staged for Acme Corp · awaiting person in <StagedControlReview>
   [ Apply ]   [ Clear ]   [ Undo ]`}</code
							></pre>
					</div>

					<div
						id="panel-mcp"
						role="tabpanel"
						aria-labelledby="tab-mcp"
						hidden={activeSurface !== 'mcp'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" role="group" aria-label="App MCP tool call and result"><code
								>{`// mountMcpAppRoute binds principal, tenant, and requiredScopes
→ tool call  widget_list  (widgets.read)

← result
[
  { "name": "Left-handed doodad", "inStock": 40, "leftHanded": true },
  { "name": "Gizmo, regular", "inStock": 400, "leftHanded": false },
  { "name": "Nick-nack, assorted", "inStock": 12, "leftHanded": false }
]`}</code
							></pre>
					</div>

					<div
						id="panel-cli"
						role="tabpanel"
						aria-labelledby="tab-cli"
						hidden={activeSurface !== 'cli'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" role="group" aria-label="Branded CLI output"><code
								>{`$ smrt widget list    # generated with @happyvertical/smrt-app-cli

NAME                   IN STOCK  LEFT HANDED
Left-handed doodad           40  true
Gizmo, regular              400  false
Nick-nack, assorted          12  false`}</code
							></pre>
					</div>
				</div>

				<p class="same">
					<span>Same widgets. Same rules.</span>
					<span>One permission across every surface: <code>widgets.read</code></span>
				</p>
			</div>
		</div>
	</section>

	<section class="band" aria-labelledby="problems-eliminated">
		<div class="wrap">
			<div class="head">
				<h2 id="problems-eliminated">Four problems smrt removes from day one.</h2>
				<p>
					Most teams spend months wiring separate validators, agent wrappers, AI loggers, and tenant
					filters. smrt handles them from one model.
				</p>
			</div>
			<ul class="problems">
				<li class="problem-card">
					<h3>Stop rewriting interfaces per surface</h3>
					<p>
						Change one field on <code>SmrtObject</code> and update your migrations, REST allowlists, CLI
						commands, MCP tools, and browser forms together.
					</p>
				</li>
				<li class="problem-card">
					<h3>Stop flying blind on AI calls and prompts</h3>
					<p>
						Every model call records a <code>_smrt_ai_usage</code> row, links multi-call runs, layers
						tenant prompt overrides, and routes tier fallbacks across providers.
					</p>
				</li>
				<li class="problem-card">
					<h3>Stop letting agents edit UI without review</h3>
					<p>
						Browser WebMCP starts read-only. <code>&lt;Form webmcp&gt;</code> stages proposed edits
						into <code>&lt;StagedControlReview&gt;</code> so a person clicks Apply, Clear, or Undo.
					</p>
				</li>
				<li class="problem-card">
					<h3>Stop fighting tenant leaks and schema drift</h3>
					<p>
						Enforce row-level tenant isolation, Single Table Inheritance, cross-package links, and
						explicit migration parity with zero runtime schema mutations.
					</p>
				</li>
			</ul>
			<p class="more"><a href="/why-smrt">Read the full architecture thesis →</a></p>
		</div>
	</section>

	<section class="band" aria-labelledby="platform-domains">
		<div class="wrap">
			<div class="head">
				<h2 id="platform-domains">Seven platform domains, clearly badged.</h2>
				<p>
					Start with the three core platform layers, then switch on only the capability and
					operations packages your application needs.
				</p>
			</div>
			<ul class="domains">
				<li>
					<a class="domain-card core" href="/domains/core-data">
						<div class="domain-meta">
							<span class="layer-tag">Core platform</span>
							<span class="badge stable">Stable</span>
						</div>
						<h3>Core Model, Tenancy &amp; Storage</h3>
						<p>
							<code>SmrtObject</code>, collections, SQLite/PostgreSQL/DuckDB migrations, row-level
							tenancy, field policies, and local Vitest isolation.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card core" href="/domains/ai-inference">
						<div class="domain-meta">
							<span class="layer-tag">Core platform</span>
							<span class="badge stable">Stable</span>
							<span class="badge preview">Preview</span>
						</div>
						<h3>AI Calls, Prompts, Inference &amp; Learning</h3>
						<p>
							<code>_smrt_ai_*</code> usage and run telemetry, prompt overrides, quality-tier fallback
							chains, fusions, and reviewable persona directives.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card core" href="/domains/agent-integration">
						<div class="domain-meta">
							<span class="layer-tag">Core platform</span>
							<span class="badge stable">Stable</span>
							<span class="badge preview">Preview</span>
						</div>
						<h3>Agent Integration: WebMCP, MCP, CLI &amp; Forms</h3>
						<p>
							Read-only dev MCP, principal-bound app MCP, branded CLI, browser WebMCP staging, and
							governed chat docks.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card" href="/domains/workflows-approvals">
						<div class="domain-meta">
							<span class="layer-tag">Capability &amp; platform</span>
							<span class="badge preview">Preview</span>
							<span class="badge experimental">Experimental</span>
						</div>
						<h3>Workflows, Jobs, Ingestion &amp; Approvals</h3>
						<p>
							Background jobs and workflows alongside experimental ingestion and human-in-the-loop
							approval holds.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card" href="/domains/content-comms">
						<div class="domain-meta">
							<span class="layer-tag">Capability &amp; platform</span>
							<span class="badge stable">Stable</span>
							<span class="badge preview">Preview</span>
						</div>
						<h3>Content, Media &amp; Communications</h3>
						<p>
							Structured content, asset ownership, messaging, events, and notifications built on the
							same tenant and permission model.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card" href="/domains/operations-modules">
						<div class="domain-meta">
							<span class="layer-tag">Capability &amp; platform</span>
							<span class="badge preview">Preview</span>
						</div>
						<h3>Ready-to-Use Operations Modules</h3>
						<p>
							Optional commerce, CRM, ledger, project, and sales models. Switch on only the modules
							your application needs.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card" href="/domains/ui-platforms">
						<div class="domain-meta">
							<span class="layer-tag">Capability &amp; platform</span>
							<span class="badge stable">Stable</span>
							<span class="badge preview">Preview</span>
							<span class="badge experimental">Experimental</span>
						</div>
						<h3>Browser, Desktop &amp; Native Mobile UI</h3>
						<p>
							Svelte components and themes, desktop shells, shared Kotlin Multiplatform mobile
							logic, and experimental Android host support.
						</p>
					</a>
				</li>
			</ul>
			<p class="more"><a href="/domains">Browse all domains and readiness badges →</a></p>
		</div>
	</section>

	<section class="band solid" aria-labelledby="five-minute-start">
		<div class="wrap">
			<div class="head">
				<h2 id="five-minute-start">Start in five minutes.</h2>
				<p>
					Plan your stack in the browser, inspect live components in the playground, or scaffold a
					local project on your machine.
				</p>
			</div>
			<ul class="ways">
				<li class="way">
					<span class="tag">in the browser</span>
					<h3>Plan in build-a-boilerplate</h3>
					<p>
						Pick domains and recipes, preview a working mockup, and export a cookbook file or a
						prompt for your coding agent.
					</p>
					<a class="go" href="/build-a-boilerplate">Open build-a-boilerplate →</a>
				</li>
				<li class="way">
					<span class="tag">one command</span>
					<h3>Start from a cookbook</h3>
					<p>
						Run the kitchen command or apply a library cookbook with the CLI to generate a ready
						SvelteKit project.
					</p>
					<a class="go" href="/docs/getting-started#cookbook">Read the cookbook guide →</a>
				</li>
				<li class="way">
					<span class="tag">from scratch</span>
					<h3>Clone smrt-start</h3>
					<p>
						Begin with the minimal template: local SQLite, one owner, a notes model, an assistant
						dock, and read-only dev MCP.
					</p>
					<a class="go" href="/docs/getting-started/smrt-start">Get smrt-start →</a>
				</li>
			</ul>
			<p class="ways-more"><a href="/start">Compare all evaluation tracks →</a></p>
		</div>
	</section>

	<section class="band" aria-labelledby="agents-welcome">
		<div class="wrap agents">
			<div class="head">
				<h2 id="agents-welcome">Agents are welcome here too.</h2>
				<p>
					Your coding agent should not have to guess how smrt works. Every page ships plain text and
					structured guidance alongside the UI.
				</p>
			</div>
			<ul class="list">
				<li>
					<a href="/llms.txt"><code>llms.txt</code></a>
					<span>A structured directory of the whole site, one line per page.</span>
				</li>
				<li>
					<code>any page + .md</code>
					<span>Every page serves a Markdown sibling at its address plus .md.</span>
				</li>
				<li>
					<a href="/docs/tooling/dev-mcp"><b>Development MCP</b></a>
					<span>Read-only knowledge of your workspace, packages, and system tables.</span>
				</li>
				<li>
					<a href="/docs/tooling/app-mcp"><b>Application MCP</b></a>
					<span>The operations your app permits, exposed to agents with principal auth.</span>
				</li>
			</ul>
		</div>
	</section>
</div>

<style>
	.landing {
		--screen-bg: #fbfcfa;
		--screen-ink: #17201f;
		--screen-muted: #5b6664;
		--screen-line: #e3e7e2;
		--panel-line: rgb(255 255 255 / 10%);
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		font-size: 1rem;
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
		padding-block: 68px 76px;
	}
	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
		gap: 44px;
		align-items: start;
	}
	.hero-copy {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
	.kicker {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
	}
	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2.3rem, 4.9vw, 3.7rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.03;
		text-wrap: balance;
	}
	h1 em {
		color: var(--site-accent);
		font-style: normal;
		text-decoration: underline;
		text-decoration-color: var(--site-brass);
		text-decoration-thickness: 0.09em;
		text-underline-offset: 0.1em;
		text-decoration-skip-ink: none;
	}
	.sub {
		max-width: 33em;
		color: var(--site-muted);
		font-size: 1.08rem;
	}
	.sub b {
		color: var(--site-ink);
		font-weight: 600;
	}
	.sub code {
		font-family: var(--site-font-mono);
		font-size: 0.92em;
	}
	.cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px;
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
		font-size: 0.98rem;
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
	.install {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.cmd {
		max-width: 100%;
		padding: 10px 14px;
		border: 1px solid var(--site-line);
		border-radius: 10px;
		background: var(--site-sunken);
		font-family: var(--site-font-mono);
		font-size: 0.85rem;
		overflow-wrap: anywhere;
	}
	.cmd::before {
		content: '$ ';
		color: var(--site-muted);
	}
	.cmd code {
		font: inherit;
	}
	.fine {
		color: var(--site-muted);
		font-size: 0.85rem;
	}

	/* 6-surface interactive explorer panel */
	.panel {
		min-width: 0;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border: 1px solid var(--panel-line);
		border-radius: 16px;
		background: var(--site-code-bg);
		color: var(--site-code-ink);
	}
	.panel-top {
		padding: 18px 20px 16px;
		border-bottom: 1px solid var(--panel-line);
	}
	.file {
		margin-bottom: 8px;
		color: var(--site-code-dim);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
	}
	pre {
		overflow-x: auto;
		font-family: var(--site-font-mono);
		font-size: 0.81rem;
		line-height: 1.6;
	}
	pre code {
		font: inherit;
	}
	pre:focus-visible,
	.tabs button:focus-visible {
		outline: 2px solid var(--site-brass);
		outline-offset: 2px;
	}
	.surfaces-bar {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 14px 20px;
		border-bottom: 1px solid var(--panel-line);
	}
	.bar-label {
		color: var(--site-code-dim);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}
	.tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.tabs button {
		min-height: 32px;
		padding: 5px 12px;
		border: 1px solid rgb(255 255 255 / 14%);
		border-radius: 999px;
		background: transparent;
		color: var(--site-code-ink);
		cursor: pointer;
		font-size: 0.8rem;
		font-weight: 500;
	}
	.tabs button:hover {
		border-color: var(--site-brass);
	}
	.tabs button[aria-selected='true'] {
		border-color: var(--site-brass);
		background: var(--site-brass);
		color: #171311;
		font-weight: 600;
	}
	.answer {
		min-height: 224px;
		padding: 18px 20px 20px;
	}
	.screen {
		padding: 14px 16px;
		border-radius: 10px;
		background: var(--screen-bg);
		color: var(--screen-ink);
		font-size: 0.85rem;
	}
	table {
		width: 100%;
		border-collapse: collapse;
	}
	caption {
		padding-bottom: 8px;
		text-align: start;
	}
	caption b {
		font-family: var(--site-font-display);
		font-size: 1.05rem;
	}
	caption span {
		float: inline-end;
		padding-top: 0.3em;
		color: var(--screen-muted);
		font-size: 0.78rem;
	}
	td {
		padding: 7px 0;
		border-top: 1px solid var(--screen-line);
	}
	td.kind {
		padding-inline: 16px;
		color: var(--screen-muted);
		text-align: end;
	}
	td.count {
		width: 1%;
		font-variant-numeric: tabular-nums;
		text-align: end;
	}
	.screen-foot {
		margin-top: 10px;
		padding-top: 8px;
		border-top: 1px solid var(--screen-line);
		color: var(--screen-muted);
		font-size: 0.78rem;
	}
	.screen-foot code {
		font-family: var(--site-font-mono);
		color: var(--screen-ink);
	}
	.same {
		display: flex;
		flex-wrap: wrap;
		gap: 6px 14px;
		padding: 12px 20px;
		border-top: 1px solid var(--panel-line);
		color: var(--site-code-dim);
		font-size: 0.82rem;
	}
	.same code {
		color: var(--site-brass);
		font-family: var(--site-font-mono);
	}

	/* bands */
	.band {
		padding-block: 68px;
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
		margin-bottom: 32px;
	}
	h2 {
		font-family: var(--site-font-display);
		font-size: clamp(1.65rem, 3.2vw, 2.35rem);
		font-weight: 700;
		letter-spacing: -0.025em;
		line-height: 1.08;
		text-wrap: balance;
	}
	.head p {
		color: var(--site-muted);
		font-size: 1.02rem;
	}
	.band.solid .head p {
		color: var(--site-on-fill);
	}
	.band.solid .head::before {
		content: '';
		width: 56px;
		height: 6px;
		border-radius: 3px;
		background: var(--site-brass);
	}
	ul {
		list-style: none;
	}

	/* 4 problem cards */
	.problems {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
	}
	.problem-card {
		padding: 20px 22px;
		border: 1px solid var(--site-line);
		border-top: 3px solid var(--site-brass);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.problem-card h3 {
		font-family: var(--site-font-display);
		font-size: 1.18rem;
		font-weight: 700;
		line-height: 1.25;
	}
	.problem-card p {
		margin-top: 8px;
		color: var(--site-muted);
		font-size: 0.94rem;
	}
	.problem-card code {
		font-family: var(--site-font-mono);
		font-size: 0.88em;
		color: var(--site-ink);
	}

	/* 7 domain cards */
	.domains {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.domains li {
		display: flex;
		min-width: 0;
	}
	.domain-card {
		flex: 1;
		min-width: 0;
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
	.domain-card.core {
		border-top: 3px solid var(--site-accent);
	}
	.domain-card:hover {
		border-color: var(--site-accent);
	}
	.domain-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px;
	}
	.layer-tag {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.7rem;
		margin-inline-end: auto;
	}
	.badge {
		display: inline-flex;
		align-items: center;
		padding: 2px 8px;
		border-radius: 999px;
		font-family: var(--site-font-mono);
		font-size: 0.68rem;
		font-weight: 600;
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
		background: var(--site-danger-soft);
		color: var(--site-danger);
	}
	.domain-card h3 {
		font-family: var(--site-font-display);
		font-size: 1.15rem;
		font-weight: 700;
		line-height: 1.25;
	}
	.domain-card p {
		color: var(--site-muted);
		font-size: 0.91rem;
	}
	.domain-card code {
		font-family: var(--site-font-mono);
		font-size: 0.88em;
		color: var(--site-ink);
	}

	.more {
		margin-top: 22px;
		font-weight: 600;
	}
	.more a,
	.list a {
		color: var(--site-accent);
		text-decoration: none;
	}
	.more a:hover,
	.list a:hover,
	.go:hover,
	.ways-more a:hover {
		text-decoration: underline;
	}

	/* 5-minute start */
	.ways {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}
	.way {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 22px;
		border-radius: 14px;
		background: var(--site-surface);
		color: var(--site-ink);
	}
	.way .tag {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
	}
	.way h3 {
		font-family: var(--site-font-display);
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		line-height: 1.2;
	}
	.way p {
		color: var(--site-muted);
		font-size: 0.94rem;
	}
	.go {
		margin-top: auto;
		color: var(--site-accent);
		font-size: 0.93rem;
		font-weight: 600;
		text-decoration: none;
	}
	.ways-more {
		margin-top: 20px;
		font-weight: 600;
	}
	.ways-more a {
		color: var(--site-on-fill);
		text-decoration: none;
	}

	/* agents welcome */
	.agents {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 48px;
		align-items: start;
	}
	.agents .head {
		margin-bottom: 0;
	}
	.list {
		border-top: 1px solid var(--site-line);
	}
	.list li {
		display: grid;
		grid-template-columns: minmax(0, 10em) minmax(0, 1fr);
		gap: 16px;
		padding: 14px 0;
		border-bottom: 1px solid var(--site-line);
		font-size: 0.95rem;
	}
	.list code {
		font-family: var(--site-font-mono);
		font-size: 0.85rem;
	}
	.list span {
		color: var(--site-muted);
	}

	@media (max-width: 960px) {
		.hero-grid,
		.agents {
			grid-template-columns: minmax(0, 1fr);
			gap: 32px;
		}
		.domains {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.ways {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 640px) {
		.hero {
			padding-block: 42px 52px;
		}
		.band {
			padding-block: 48px;
		}
		.problems,
		.domains {
			grid-template-columns: minmax(0, 1fr);
		}
		.list li {
			grid-template-columns: minmax(0, 1fr);
			gap: 4px;
		}
	}
</style>
