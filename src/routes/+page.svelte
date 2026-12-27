<script lang="ts">
	import { siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';
	import { KITCHEN_COMMAND } from '$lib/commands';

	type SurfaceId = 'model' | 'assistant' | 'harness' | 'mcp' | 'webmcp' | 'approvals';

	let activeSurface = $state<SurfaceId>('model');

	const surfaces: { id: SurfaceId; label: string }[] = [
		{ id: 'model', label: 'Opt-in model & fields' },
		{ id: 'assistant', label: 'Built-in assistant' },
		{ id: 'harness', label: 'Background harness' },
		{ id: 'mcp', label: 'App MCP' },
		{ id: 'webmcp', label: 'Browser review' },
		{ id: 'approvals', label: 'Approvals & spend gate' }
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
	description="smrt is an MIT-licensed TypeScript framework for agentic software—giving you compatible building blocks for accounts, permissions, commerce, content, chat, workflows, and UI that work for people and agents under the same rules."
	url={siteUrl()}
/>

<div class="landing">
	<section class="hero">
		<div class="wrap">
			<div class="hero-top">
				<div class="hero-copy">
					<p class="kicker">TypeScript framework for agentic software · MIT licensed</p>
					<h1>Build <em>agentic software</em> where people and agents share the same app.</h1>
					<p class="sub">
						Skip months of wiring together logins, permissions, commerce, content, chat, workflows,
						and UI across web, desktop, and mobile. <b>smrt</b> gives you building blocks that already
						fit together—so the screens people use, your built-in assistant, and outside agents all play
						by the same rules.
					</p>
				</div>
				<div class="hero-actions">
					<p class="cta">
						<a class="btn" href="/start">Start building</a>
						<a class="btn quiet" href="/domains">Explore domains</a>
					</p>
					<div class="install">
						<p class="cmd"><code>{`${KITCHEN_COMMAND}`}</code></p>
						<p class="fine">
							Opens the visual planner in your browser. Pick the parts you want, then generate a
							real project.
						</p>
					</div>
				</div>
			</div>

			<div class="lead-problems" aria-labelledby="problems-eliminated">
				<div class="lead-head">
					<h2 id="problems-eliminated">Six headaches smrt takes off your plate.</h2>
					<a class="lead-link" href="/why-smrt">Why smrt is built this way →</a>
				</div>
				<ul class="problems">
					<li class="problem-card">
						<h3>Months of plumbing before you start the part that's yours</h3>
						<p>
							Accounts, roles, workspaces, orders, invoices, pages, media, email, chat, background
							jobs, and web, desktop, or mobile apps are already built to fit together—instead of
							gluing half a dozen separate libraries, services, and schemas together.
						</p>
					</li>
					<li class="problem-card">
						<h3>Building everything twice — once for screens, once for agents</h3>
						<p>
							Describe a feature once. <b>smrt</b> turns it into your database table, the screens and
							forms people use, terminal commands, and the tools agents call—and every form comes with
							real actions so nothing drifts apart.
						</p>
					</li>
					<li class="problem-card">
						<h3>"How do we control what an agent is allowed to do?"</h3>
						<p>
							An agent never gets free rein. Requests require sign-in by default, you choose which
							actions are exposed, every agent works as a real user or scoped bot account inside one
							workspace, and private fields stay hidden from AI prompts.
						</p>
					</li>
					<li class="problem-card">
						<h3>Agents changing data behind a person's back</h3>
						<p>
							On a web page, an agent fills in the actual form on screen and stops so a person can
							look it over, click Apply, or Undo. On the server, sensitive actions can wait for
							someone to say yes—and every answer leaves a record.
						</p>
					</li>
					<li class="problem-card">
						<h3>Building your own assistant and agent runner from scratch</h3>
						<p>
							<b>smrt</b> includes a chat assistant that docks into your app and works with the page you're
							on, plus a background runner for multi-step agent work—while Claude, ChatGPT, browser agents,
							and CLIs connect through the same doors.
						</p>
					</li>
					<li class="problem-card">
						<h3>AI calls vanishing into logs you can't learn from</h3>
						<p>
							Every prompt version, model call, multi-step run, token count, cost, and quality score
							is saved in your database—so you can set spend limits, compare models, and use real
							runs from your software to tune smaller, task-specific models.
						</p>
					</li>
				</ul>
			</div>
		</div>
	</section>

	<section class="band" aria-labelledby="building-blocks">
		<div class="wrap">
			<div class="head">
				<h2 id="building-blocks">
					The everyday parts are already built — and they all share the same wiring.
				</h2>
				<p>
					Switch on only what your software needs. Because every module is built the same way, each
					one—and every feature you add yourself—inherits the same screens, tools, and guardrails.
				</p>
			</div>

			<div class="agent-grid">
				<div class="agent-pillar">
					<div class="pillar-top">
						<h3>Ready-to-compose building blocks</h3>
					</div>
					<ul class="stack-list">
						<li>
							<strong><a href="/domains/core-data">Accounts, roles &amp; workspaces</a></strong>
							<span>
								Sign-in, role permissions, scoped bot accounts, encrypted secrets, and isolated
								workspaces.
							</span>
						</li>
						<li>
							<strong
								><a href="/domains/operations-modules">Orders, invoices, sales &amp; projects</a
								></strong
							>
							<span>
								Product catalogs, checkout, ledgers, pipelines, project tracking, and support cases.
							</span>
						</li>
						<li>
							<strong><a href="/domains/content-comms">Pages, media, email &amp; chat</a></strong>
							<span>
								Structured documents, image and video assets, shared inboxes, threads, and live chat
								rooms.
							</span>
						</li>
						<li>
							<strong
								><a href="/domains/workflows-approvals">Schedules, jobs &amp; approvals</a></strong
							>
							<span>
								Background queues, webhooks, incoming file and email intake, and human sign-off
								queues.
							</span>
						</li>
						<li>
							<strong><a href="/domains/ui-platforms">Web, desktop &amp; mobile shells</a></strong>
							<span>
								Shared components, themes, and app shells for browser apps, local-first desktop
								apps, and native mobile clients.
							</span>
						</li>
					</ul>
				</div>

				<div class="agent-pillar">
					<div class="pillar-top">
						<h3>Wired into every feature automatically</h3>
					</div>
					<ol class="layers-list">
						<li>
							<span class="layer-num">01</span>
							<div>
								<strong>Database tables &amp; explicit migrations</strong>
								<p>
									Work locally on SQLite or DuckDB for fast dev and desktop apps; run PostgreSQL in
									production with explicit schema checks.
								</p>
							</div>
						</li>
						<li>
							<span class="layer-num">02</span>
							<div>
								<strong>Human screens &amp; forms with staged review</strong>
								<p>
									Forms built for people that also stage agent-proposed edits on screen so the user
									can inspect, Apply, or Undo.
								</p>
							</div>
						</li>
						<li>
							<span class="layer-num">03</span>
							<div>
								<strong>Built-in page assistant &amp; background runner</strong>
								<p>
									An in-app chat dock and a supervised background agent runner that already know the
									actions your software allows.
								</p>
							</div>
						</li>
						<li>
							<span class="layer-num">04</span>
							<div>
								<strong>API, CLI, MCP &amp; browser page tools</strong>
								<p>
									Serve web screens, terminal commands, server MCP clients, and browser page tools
									without maintaining a second backend.
								</p>
							</div>
						</li>
						<li>
							<span class="layer-num">05</span>
							<div>
								<strong>One permission check &amp; recorded AI history</strong>
								<p>
									Enforce the same user and workspace rules everywhere, cap hosted model spend, and
									store prompt and run data in your own database.
								</p>
							</div>
						</li>
					</ol>
				</div>
			</div>
		</div>
	</section>

	<section class="band" aria-labelledby="platform-domains">
		<div class="wrap">
			<div class="head">
				<h2 id="platform-domains">Seven domains, one click deeper.</h2>
				<p>
					Each domain page explains what the area solves in plain language, then lists the exact
					packages, architecture, and release readiness badges.
				</p>
			</div>
			<ul class="domains">
				<li>
					<a class="domain-card core" href="/domains/core-data">
						<span class="layer-tag">Foundation</span>
						<h3>Core Data, Accounts &amp; Workspaces</h3>
						<p>
							Define your data once in TypeScript with SQLite, DuckDB, and PostgreSQL migrations,
							workspace isolation, field privacy rules, and fast local tests.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card core" href="/domains/ai-inference">
						<span class="layer-tag">AI &amp; learning</span>
						<h3>AI Calls, Prompts, Inference &amp; Tuning Data</h3>
						<p>
							Record every model call, prompt override, multi-step run, cost, and evaluation in your
							database—with model fallback tiers, spend caps, and data ready for model tuning.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card core" href="/domains/agent-integration">
						<span class="layer-tag">Agents &amp; permissions</span>
						<h3>Built-in Assistant, Agent Runner &amp; MCP</h3>
						<p>
							Ship an in-app assistant and supervised background runner alongside browser page
							tools, staged form review, CLI commands, and external MCP servers under one permission
							model.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card" href="/domains/workflows-approvals">
						<span class="layer-tag">Automation &amp; control</span>
						<h3>Workflows, Background Jobs &amp; Approvals</h3>
						<p>
							Run scheduled jobs, process incoming files and emails as reviewable suggestions, and
							hold sensitive actions until a person approves.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card" href="/domains/content-comms">
						<span class="layer-tag">Publishing &amp; messaging</span>
						<h3>Content, Media, Email &amp; Chat</h3>
						<p>
							Manage structured pages, images, video, voice, shared email inboxes, and chat rooms on
							the same user and workspace model.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card" href="/domains/operations-modules">
						<span class="layer-tag">Ready-made modules</span>
						<h3>Commerce, Invoicing, Sales &amp; Projects</h3>
						<p>
							Turn on optional catalogs, orders, double-entry ledgers, customer pipelines, and
							project tracking without starting from a blank database.
						</p>
					</a>
				</li>
				<li>
					<a class="domain-card" href="/domains/ui-platforms">
						<span class="layer-tag">Every screen</span>
						<h3>Browser, Desktop &amp; Mobile Apps</h3>
						<p>
							Build responsive Svelte web apps, packaged local-first desktop apps, and native mobile
							clients from shared components and themes.
						</p>
					</a>
				</li>
			</ul>
			<p class="more"><a href="/domains">Browse all seven domain overviews →</a></p>
		</div>
	</section>

	<section class="band" aria-labelledby="code-showcase">
		<div class="wrap">
			<div class="head">
				<h2 id="code-showcase">See how it looks in TypeScript.</h2>
				<p>
					When you want the technical proof: here is one <code>SupportCase</code> model connected to the
					built-in assistant, background harness, external MCP, staged browser forms, server approvals,
					and spend caps.
				</p>
			</div>

			<div class="panel">
				<div class="panel-top">
					<p class="file">src/lib/objects/SupportCase.ts</p>
					<!-- A scrollable region must be focusable (axe scrollable-region-focusable). -->
					<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
					<pre
						tabindex="0"
						role="group"
						aria-label="The SupportCase model with opt-in agent rules"><code
							>{`import { field, smrt, SmrtObject } from '@happyvertical/smrt-core';
import { TenantScoped, tenantId } from '@happyvertical/smrt-tenancy';

@TenantScoped({ mode: 'required' })
@smrt({
  api: { include: ['list', 'get', 'update', 'triage'] },
  mcp: { include: ['list', 'get', 'triage'] },
  cli: { include: ['list', 'triage'] }
})
export class SupportCase extends SmrtObject {
  @tenantId()
  tenantId = '';

  summary = '';
  priority = 'normal';

  @field({ sensitive: true })
  internalNotes = '';

  async triage(priority: 'normal' | 'urgent') {
    this.priority = priority;
    await this.save();
  }
}`}</code
						></pre>
				</div>

				<div class="surfaces-bar">
					<span id="surface-label" class="bar-label">Six agent &amp; permission layers</span>
					<div class="tabs" role="tablist" aria-labelledby="surface-label">
						{#each surfaces as surface, index (surface.id)}
							<button
								id={`tab-${surface.id}`}
								type="button"
								role="tab"
								aria-selected={activeSurface === surface.id}
								aria-controls={`panel-${surface.id}`}
								tabindex={activeSurface === surface.id ? 0 : -1}
								onclick={() => (activeSurface = surface.id)}
								onkeydown={(e) => handleTabKeydown(e, index)}
							>
								{surface.label}
							</button>
						{/each}
					</div>
				</div>

				<p class="sr" role="status">
					{#if activeSurface === 'model'}
						Showing Opt-in model and fields layer
					{:else if activeSurface === 'assistant'}
						Showing Built-in assistant layer
					{:else if activeSurface === 'harness'}
						Showing Background harness layer
					{:else if activeSurface === 'mcp'}
						Showing App MCP layer
					{:else if activeSurface === 'webmcp'}
						Showing Browser review layer
					{:else}
						Showing Approvals and spend gate layer
					{/if}
				</p>

				<div class="answer">
					<div
						id="panel-model"
						role="tabpanel"
						aria-labelledby="tab-model"
						hidden={activeSurface !== 'model'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre
							tabindex="0"
							role="group"
							aria-label="Default-closed opt-in and sensitive field"><code
								>{`// Fail-closed requests & narrowed surfaces (@happyvertical/smrt-core + @happyvertical/smrt-tenancy):
// 1. Explicit include lists restrict generated API/MCP/CLI operations (delete/create stay off).
// 2. Generated API routes require auth unless public is set; @field({ sensitive: true }) omits
//    internalNotes from API, MCP, and AI serialization and rejects where-clause filters.
// 3. @TenantScoped({ mode: 'required' }) blocks any query without an active tenant context.`}</code
							></pre>
					</div>

					<div
						id="panel-assistant"
						role="tabpanel"
						aria-labelledby="tab-assistant"
						hidden={activeSurface !== 'assistant'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre
							tabindex="0"
							role="group"
							aria-label="Built-in in-app assistant routes and UI"><code
								>{`// src/routes/api/assistant/[...path]/+server.ts (@happyvertical/smrt-chat/sveltekit)
import { mountAssistantRoutes } from '@happyvertical/smrt-chat/sveltekit';
import { runtime } from '$lib/server/smrt';

export const { GET, POST } = mountAssistantRoutes({
  allowedTools: ['support_cases.read', 'support_cases.triage'],
  runtime
});

// +layout.svelte: <FloatingAssistant {transport} {registry} contextMode="server" />`}</code
							></pre>
					</div>

					<div
						id="panel-harness"
						role="tabpanel"
						aria-labelledby="tab-harness"
						hidden={activeSurface !== 'harness'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre
							tabindex="0"
							role="group"
							aria-label="Background harness and headless tool turn"><code
								>{`// Worker tool turn (@happyvertical/smrt-chat/headless) + @happyvertical/smrt-harness (Preview)
import { runHeadlessToolTurn } from '@happyvertical/smrt-chat/headless';
import { HarnessOrchestrator } from '@happyvertical/smrt-harness';

const turn = await runHeadlessToolTurn({
  ai,
  db,
  messages: [{ role: 'user', content: 'Triage urgent billing tickets.' }],
  principal: { runAsUserId: serviceUserId, tenantId, allowedTools: ['triage_case'] },
  tools: [{ ...triageTool, operation: { collection: 'support_cases', action: 'triage' } }]
});
// HarnessOrchestrator checks authorize(job, 'dispatch' | 'publish') before acting or publishing`}</code
							></pre>
					</div>

					<div
						id="panel-mcp"
						role="tabpanel"
						aria-labelledby="tab-mcp"
						hidden={activeSurface !== 'mcp'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" role="group" aria-label="Principal-bound App MCP route"><code
								>{`// src/routes/api/mcp/+server.ts (@happyvertical/smrt-app-mcp/sveltekit)
import { mountMcpAppRoute } from '@happyvertical/smrt-app-mcp/sveltekit';
import { runtime } from '$lib/server/smrt';
import { SupportCase } from '$lib/objects/SupportCase';

export const POST = mountMcpAppRoute({
  runtime,
  models: [SupportCase],
  requiredScopes: ['support_cases.read', 'support_cases.triage'],
  effects: ['read', 'write', 'destructive']
});`}</code
							></pre>
					</div>

					<div
						id="panel-webmcp"
						role="tabpanel"
						aria-labelledby="tab-webmcp"
						hidden={activeSurface !== 'webmcp'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" role="group" aria-label="Browser WebMCP staged form review"><code
								>{`<!-- @happyvertical/smrt-svelte/forms + @happyvertical/smrt-ui/forms -->
<Form formId="case-editor" webmcp method="POST" action="?/save" {enhance} stagedReview>
  <TextInput name="summary" label="Summary" />
  <TextInput name="priority" label="Priority" />
</Form>

<!-- Tool call stages changes for Acme Corp; never auto-submits: -->
<!-- <StagedControlReview /> renders [ Apply ] [ Clear ] [ Undo ] for the person -->`}</code
							></pre>
					</div>

					<div
						id="panel-approvals"
						role="tabpanel"
						aria-labelledby="tab-approvals"
						hidden={activeSurface !== 'approvals'}
					>
						<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
						<pre tabindex="0" role="group" aria-label="Server approval hold and AI spend gate"><code
								>{`import { ApprovalService, createApprovalMcpGate } from '@happyvertical/smrt-approvals';
import { createMcpAppServer } from '@happyvertical/smrt-app-mcp';
import { mountMcpRoute } from '@happyvertical/smrt-app-mcp/sveltekit';
import { registerHostedInferenceGate } from '@happyvertical/smrt-inference/gate';

const approvals = createApprovalMcpGate({ service: new ApprovalService({ db }) });
const mcpServer = createMcpAppServer({
  smrtOptions: () => ({ db }),
  allowedClassNames: ['SupportCase'],
  confirmTools: ['supportcase_triage'],
  approvals // holds confirmed tool calls as pending until a human approves
});
export const POST = mountMcpRoute(mcpServer);
registerHostedInferenceGate({ killSwitch, spend }); // enforces kill switch + tenant/user spend caps`}</code
							></pre>
					</div>
				</div>

				<p class="same">
					<span>Same SupportCase. Same rules.</span>
					<span
						>Every door checks <code>@TenantScoped</code> plus explicit scopes like
						<code>support_cases.read</code> and <code>support_cases.triage</code></span
					>
				</p>
			</div>
		</div>
	</section>

	<section class="band solid" aria-labelledby="five-minute-start">
		<div class="wrap">
			<div class="head">
				<h2 id="five-minute-start">Three ways to a running app.</h2>
				<p>
					Plan your features visually in the browser, start from a ready cookbook, or clone a
					minimal project on your machine.
				</p>
			</div>
			<ul class="ways">
				<li class="way">
					<span class="tag">in the browser</span>
					<h3>Plan in build-a-boilerplate</h3>
					<p>
						Tick the capabilities you want, poke at a working mockup, and export a cookbook file or
						a prompt for your coding agent.
					</p>
					<a class="go" href="/build-a-boilerplate">Open build-a-boilerplate →</a>
				</li>
				<li class="way">
					<span class="tag">one command</span>
					<h3>Start from a cookbook</h3>
					<p>
						Run the kitchen command or apply a library cookbook with the CLI to generate a ready
						project.
					</p>
					<a class="go" href="/docs/getting-started#cookbook">Read the cookbook guide →</a>
				</li>
				<li class="way">
					<span class="tag">from scratch</span>
					<h3>Clone smrt-start</h3>
					<p>
						Begin with the minimal starter: local SQLite, one owner, a notes model, read-only dev
						MCP, and browser page-tool wiring.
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
					Your coding agent shouldn't have to guess how smrt works. Every page ships plain text and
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
					<span>The operations your software permits, exposed to agents with user auth.</span>
				</li>
			</ul>
		</div>
	</section>
</div>

<style>
	.landing {
		--panel-line: rgb(255 255 255 / 10%);
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		font-size: 1rem;
		line-height: 1.6;
	}

	.wrap {
		width: min(1140px, 100% - 32px);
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
		padding-block: 44px 64px;
	}
	.hero-top {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(280px, 0.85fr);
		gap: 36px;
		align-items: end;
		padding-bottom: 36px;
		border-bottom: 1px solid var(--site-line);
	}
	.hero-copy {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.hero-actions {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.kicker {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
	}
	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2.15rem, 4.2vw, 3.35rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.05;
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
		max-width: 44em;
		color: var(--site-muted);
		font-size: 1.06rem;
		line-height: 1.58;
	}
	.sub b {
		color: var(--site-ink);
		font-weight: 600;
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
		font-size: 0.82rem;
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
		font-size: 0.83rem;
		line-height: 1.45;
	}

	/* Above-the-fold lead problem cards */
	.lead-problems {
		padding-top: 28px;
	}
	.lead-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 12px 24px;
		margin-bottom: 18px;
	}
	.lead-head h2 {
		font-size: clamp(1.25rem, 2.2vw, 1.55rem);
	}
	.lead-link {
		color: var(--site-accent);
		font-size: 0.93rem;
		font-weight: 600;
		text-decoration: none;
	}
	.lead-link:hover {
		text-decoration: underline;
	}

	/* bands */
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
	.head code {
		font-family: var(--site-font-mono);
		font-size: 0.9em;
		color: var(--site-ink);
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

	/* 6 human-word problem cards — 3x2 grid on wide screens so all 6 read right at the fold */
	.problems {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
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
		font-size: 1.1rem;
		font-weight: 700;
		line-height: 1.26;
	}
	.problem-card p {
		margin-top: 8px;
		color: var(--site-muted);
		font-size: 0.92rem;
		line-height: 1.54;
	}

	/* Building blocks & shared wiring two-column section */
	.agent-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 18px;
	}
	.agent-pillar {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding: 24px;
		border: 1px solid var(--site-line);
		border-radius: 14px;
		background: var(--site-surface);
	}
	.pillar-top h3 {
		font-family: var(--site-font-display);
		font-size: 1.24rem;
		font-weight: 700;
		letter-spacing: -0.015em;
	}
	.stack-list,
	.layers-list {
		display: flex;
		flex-direction: column;
		gap: 14px;
		list-style: none;
	}
	.stack-list li {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding-top: 12px;
		border-top: 1px solid var(--site-line);
	}
	.stack-list li:first-child {
		padding-top: 0;
		border-top: 0;
	}
	.stack-list strong,
	.layers-list strong {
		font-size: 0.96rem;
		font-weight: 700;
		color: var(--site-ink);
	}
	.stack-list strong a {
		color: var(--site-ink);
		text-decoration: none;
	}
	.stack-list strong a:hover {
		color: var(--site-accent);
		text-decoration: underline;
	}
	.stack-list span,
	.layers-list p {
		color: var(--site-muted);
		font-size: 0.9rem;
		line-height: 1.55;
	}
	.layers-list li {
		display: grid;
		grid-template-columns: 2.2rem minmax(0, 1fr);
		gap: 12px;
		align-items: start;
		padding-top: 12px;
		border-top: 1px solid var(--site-line);
	}
	.layers-list li:first-child {
		padding-top: 0;
		border-top: 0;
	}
	.layer-num {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2rem;
		height: 2rem;
		border-radius: 8px;
		background: var(--site-sunken);
		border: 1px solid var(--site-line-strong);
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		font-weight: 700;
	}

	/* Below-the-fold agentic & permission code explorer */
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
		flex-wrap: wrap;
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
		min-height: 170px;
		padding: 18px 20px 20px;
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
	.layer-tag {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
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
		.hero-top,
		.agent-grid,
		.agents {
			grid-template-columns: minmax(0, 1fr);
			gap: 24px;
		}
		.problems,
		.domains {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.ways {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 640px) {
		.hero {
			padding-block: 32px 48px;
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
