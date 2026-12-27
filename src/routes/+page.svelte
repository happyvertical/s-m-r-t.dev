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
	description="smrt is an MIT-licensed full-stack TypeScript and SaaS framework of compatible domain packages—auth, workspaces, commerce, content, chat, jobs, UI, AI tracking, and built-in or external agents under one permission model."
	url={siteUrl()}
/>

<div class="landing">
	<section class="hero">
		<div class="wrap hero-grid">
			<div class="hero-copy">
				<p class="kicker">Full-stack TypeScript &amp; SaaS framework · MIT licensed</p>
				<h1>Ship full-stack apps where <em>people and agents</em> share the same product.</h1>
				<p class="sub">
					<b>smrt</b> gives you mutually compatible SaaS and product packages—auth, customer workspaces,
					commerce, content, messaging, jobs, and UI—already wired for human screens, a built-in assistant,
					and external agents under one permission model.
				</p>
				<p class="cta">
					<a class="btn" href="/start">Start building</a>
					<a class="btn quiet" href="/domains">Explore domains</a>
				</p>
				<div class="install">
					<p class="cmd"><code>{`${KITCHEN_COMMAND}`}</code></p>
					<p class="fine">
						Pick the SaaS and AI packages you need in the browser planner, then generate a working
						app.
					</p>
				</div>
			</div>

			<aside class="hero-map" aria-label="Compatible smrt packages already wired together">
				<p class="map-eyebrow">Compatible packages, already wired together</p>
				<ul class="map-lanes">
					<li>
						<div class="lane-head">
							<strong><a href="/domains/core-data">SaaS Foundations</a></strong>
							<span class="badge stable">Stable</span>
						</div>
						<p>
							<code>smrt-users</code> · <code>smrt-tenancy</code> · <code>smrt-jobs</code> ·
							<code>smrt-events</code> · <code>smrt-config</code>
						</p>
					</li>
					<li>
						<div class="lane-head">
							<strong
								><a href="/domains/operations-modules">Product &amp; Business Modules</a></strong
							>
							<span class="badge preview">Stable + Preview</span>
						</div>
						<p>
							<code>smrt-commerce</code> · <code>smrt-sales</code> · <code>smrt-ledgers</code> ·
							<code>smrt-products</code> · <code>smrt-projects</code> ·
							<code>smrt-approvals</code> <span class="status-note">(Experimental)</span>
						</p>
					</li>
					<li>
						<div class="lane-head">
							<strong><a href="/domains/content-comms">Content, Support &amp; Comms</a></strong>
							<span class="badge stable">Stable</span>
						</div>
						<p>
							<code>smrt-content</code> · <code>smrt-assets</code> · <code>smrt-messages</code> ·
							<code>smrt-chat</code> <span class="status-note">(email, threads, chat)</span>
						</p>
					</li>
					<li>
						<div class="lane-head">
							<strong><a href="/domains/agent-integration">AI &amp; Built-in Teammates</a></strong>
							<span class="badge preview">Stable + Preview</span>
						</div>
						<p>
							<code>smrt-inference</code> · <code>smrt-prompts</code> · <code>smrt-personas</code> ·
							<code>smrt-agents</code> · <code>smrt-harness</code>
							<span class="status-note">(Preview)</span> · built-in <code>smrt-chat</code> assistant
						</p>
					</li>
					<li>
						<div class="lane-head">
							<strong><a href="/domains/ui-platforms">Every App Surface</a></strong>
							<span class="badge neutral">Web · Desktop · Mobile</span>
						</div>
						<p>
							<span class="status-note">Stable:</span> <code>smrt-svelte</code>,
							<code>smrt-ui</code> · <span class="status-note">Preview:</span>
							<code>smrt-app-shell</code>, <code>smrt-desktop</code> ·
							<span class="status-note">Internal:</span> <code>smrt-mobile</code>
							<span class="status-note">(KMP source)</span>
						</p>
					</li>
				</ul>
				<div class="map-rule">
					<span>Shared <code>@smrt()</code> wiring across compatible packages:</span>
					<strong
						>Database migrations · Opted-in REST, CLI &amp; MCP · Host-mounted assistant &amp;
						WebMCP · Shared permissions &amp; AI run tables</strong
					>
				</div>
			</aside>
		</div>
	</section>

	<section class="band" aria-labelledby="problems-eliminated">
		<div class="wrap">
			<div class="head">
				<h2 id="problems-eliminated">Six problems smrt takes off your plate.</h2>
				<p>
					Building a modern SaaS product usually means stitching together incompatible auth,
					billing, UI, and AI tools. Here is what smrt removes from day one.
				</p>
			</div>
			<ul class="problems">
				<li class="problem-card">
					<h3>Months of SaaS plumbing before you build your actual product</h3>
					<p>
						Users, logins, roles, customer workspaces, billing, background jobs, migrations, email
						and chat channels, and web or desktop shells come as mutually compatible
						packages—already sharing the same permissions, forms, AI tables, and agent tools instead
						of wiring six separate vendors together.
					</p>
				</li>
				<li class="problem-card">
					<h3>Building every feature twice — once for screens, once for AI</h3>
					<p>
						Usually teams build forms for users and then hand-wire separate APIs, tool schemas, and
						prompts for AI that break whenever a field changes. In <b>smrt</b>, one definition
						powers your database, screens, CLI, and agent tools together.
					</p>
				</li>
				<li class="problem-card">
					<h3>How do we control what an agent is allowed to do?</h3>
					<p>
						Requests fail closed by default, and allowlists choose which actions are generated.
						Every call runs as a real user or scoped service account inside one customer workspace,
						browser edits stop for review, and sensitive tools can pause for human approval.
					</p>
				</li>
				<li class="problem-card">
					<h3>Do we have to build our own in-app assistant from scratch?</h3>
					<p>
						No. <b>smrt</b> includes a built-in assistant (<code>AssistantDock</code> and
						<code>FloatingAssistant</code> in <code>smrt-chat</code>) that already understands your
						screens and permitted actions, plus <code>smrt-harness</code> (<span
							class="inline-badge">Preview</span
						>) for background agent runs and <code>smrt-agents</code> /
						<code>smrt-personas</code> for scheduled agents.
					</p>
				</li>
				<li class="problem-card">
					<h3>Agents changing data silently with no review or undo</h3>
					<p>
						In the browser, agents fill and stage form changes into
						<code>&lt;StagedControlReview&gt;</code> so a person sees what changed and clicks Apply,
						Clear, or Undo. On the server, sensitive actions route through
						<code>smrt-approvals</code> (<span class="inline-badge">Experimental</span>) with a
						clear audit trail.
					</p>
				</li>
				<li class="problem-card">
					<h3>Every AI call disappears into logs you can't learn from</h3>
					<p>
						Stop scattering hardcoded prompts and losing track of spend. Tracked AI clients record
						call usage and costs in your database, tracked run lifecycles link multi-step jobs,
						<code>smrt-prompts</code> layers versioned overrides, and
						<code>recordAiEvaluation()</code> saves quality scores for model tuning.
					</p>
				</li>
			</ul>
			<p class="more"><a href="/why-smrt">Read the full guide on architecture and safety →</a></p>
		</div>
	</section>

	<section class="band" aria-labelledby="agent-permissions">
		<div class="wrap">
			<div class="head">
				<h2 id="agent-permissions">One built-in agent stack. Clear permissions everywhere.</h2>
				<p>
					Whether an action comes from your built-in assistant, a background harness, an external
					MCP client, or a browser tab, it passes through the same rules.
				</p>
			</div>

			<div class="agent-grid">
				<div class="agent-pillar">
					<div class="pillar-top">
						<h3>Built-in assistant vs external agents</h3>
					</div>
					<ul class="stack-list">
						<li>
							<strong>In-app assistant (<code>smrt-chat</code> · Stable)</strong>
							<span>
								<code>AssistantDock</code>, <code>FloatingAssistant</code>, and
								<code>mountAssistantRoutes</code> ship a conversational assistant (agent id
								<code>smrt-assistant</code>) wired directly to mounted page surfaces and user
								sessions.
							</span>
						</li>
						<li>
							<strong>Background harness (<code>smrt-harness</code> · Preview)</strong>
							<span>
								<code>HarnessOrchestrator</code> and <code>HeadlessForeman</code> run bounded
								headless tool turns (<code>runHeadlessToolTurn</code>) and CLI/ACP workers, checking
								outputs before publishing.
							</span>
						</li>
						<li>
							<strong
								>Scheduled &amp; learning agents (<code>smrt-agents</code> /
								<code>smrt-personas</code>)</strong
							>
							<span>
								Run scheduled tenant agents (<code>Stable</code>) and review proposed instruction
								changes in <code>DirectiveReviewQueue</code> (<code>Preview</code>) before anything
								changes.
							</span>
						</li>
						<li>
							<strong
								>External agents (<code>smrt-app-mcp</code>, <code>smrt-web</code>,
								<code>smrt-app-cli</code>)</strong
							>
							<span>
								Offer the same vetted tools to Claude, ChatGPT (<code>Preview</code>), browser
								WebMCP, and terminal CLIs without building a second backend.
							</span>
						</li>
					</ul>
				</div>

				<div class="agent-pillar">
					<div class="pillar-top">
						<h3>The four layers of agent permissions</h3>
					</div>
					<ol class="layers-list">
						<li>
							<span class="layer-num">01</span>
							<div>
								<strong>Opt-in actions &amp; hidden fields (<code>smrt-core</code>)</strong>
								<p>
									API and MCP requests require authentication by default, while
									<code>@smrt({`{ api: false }`})</code> or <code>include</code> lists narrow which
									routes and tools are generated. <code>@field({`{ sensitive: true }`})</code> stays out
									of AI inputs and filters.
								</p>
							</div>
						</li>
						<li>
							<span class="layer-num">02</span>
							<div>
								<strong
									>Real user, role &amp; workspace checks (<code>smrt-users</code>,
									<code>smrt-tenancy</code>)</strong
								>
								<p>
									Agents act as the signed-in person or a non-login service account, checked by role
									permissions, <code>requiredScopes</code>, and PostgreSQL row-level isolation.
								</p>
							</div>
						</li>
						<li>
							<span class="layer-num">03</span>
							<div>
								<strong>Human review in browser &amp; approvals on server</strong>
								<p>
									<code>&lt;Form webmcp&gt;</code> stages edits in
									<code>&lt;StagedControlReview&gt;</code>
									for Apply/Undo, while <code>smrt-approvals</code> (<span class="inline-badge"
										>Experimental</span
									>) holds sensitive server actions for sign-off.
								</p>
							</div>
						</li>
						<li>
							<span class="layer-num">04</span>
							<div>
								<strong
									>AI spend limits &amp; full run audit (<code>smrt-inference/gate</code>)</strong
								>
								<p>
									<code>registerHostedInferenceGate</code> enforces kill switches and
									per-user/workspace spend caps before a hosted model call runs, while
									<code>_smrt_ai_runs</code> logs every step.
								</p>
							</div>
						</li>
					</ol>
				</div>
			</div>
		</div>
	</section>

	<section class="band" aria-labelledby="code-showcase">
		<div class="wrap">
			<div class="head">
				<h2 id="code-showcase">See the built-in agent and permission wiring in real code.</h2>
				<p>
					Here is how one <code>SupportCase</code> model connects to the built-in assistant, background
					harness, external MCP, staged browser forms, server approvals, and spend caps—using shipped
					APIs.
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
							chains, spend gates, and reviewable persona directives.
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
						<h3>Built-in Assistant, Harness, Permissions &amp; MCP</h3>
						<p>
							Built-in <code>AssistantDock</code>, <code>smrt-harness</code> orchestration, role/tenant
							agent permissions, browser WebMCP staging, and principal-bound MCP/CLI.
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
							Background jobs and workflows alongside <code>smrt-harness</code> orchestration and experimental
							human-in-the-loop approval ledgers.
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
						Begin with the minimal template: local SQLite, one owner, a notes model, read-only dev
						MCP, and WebMCP starter wiring.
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
		padding-block: 68px 72px;
	}
	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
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
		font-size: clamp(2.3rem, 4.9vw, 3.65rem);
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
		max-width: 34em;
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

	/* Above-the-fold built-in + external agent summary card */
	.hero-map {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 22px;
		border: 1px solid var(--panel-line);
		border-radius: 16px;
		background: var(--site-code-bg);
		color: var(--site-code-ink);
	}
	.map-eyebrow {
		color: var(--site-brass);
		font-family: var(--site-font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	.map-lanes {
		display: flex;
		flex-direction: column;
		gap: 10px;
		list-style: none;
	}
	.map-lanes li {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 14px 16px;
		border: 1px solid rgb(255 255 255 / 12%);
		border-radius: 12px;
		background: rgb(255 255 255 / 4%);
	}
	.lane-head {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}
	.lane-head strong {
		font-family: var(--site-font-display);
		font-size: 0.98rem;
		font-weight: 700;
	}
	.lane-head a {
		color: var(--site-code-ink);
		text-decoration: none;
	}
	.lane-head a:hover {
		color: var(--site-brass);
		text-decoration: underline;
	}
	.map-lanes p {
		color: var(--site-code-dim);
		font-size: 0.85rem;
		line-height: 1.5;
	}
	.map-lanes code {
		font-family: var(--site-font-mono);
		font-size: 0.88em;
		color: var(--site-code-ink);
	}
	.status-note {
		color: var(--site-brass);
		font-size: 0.85em;
	}
	.map-rule {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding-top: 12px;
		border-top: 1px solid var(--panel-line);
		font-size: 0.84rem;
	}
	.map-rule span {
		color: var(--site-code-dim);
	}
	.map-rule span code {
		font-family: var(--site-font-mono);
		color: var(--site-code-ink);
	}
	.map-rule strong {
		color: var(--site-brass);
		font-family: var(--site-font-mono);
		font-size: 0.8rem;
		font-weight: 600;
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

	/* 6 human-word problem cards */
	.problems {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px;
	}
	.problem-card {
		padding: 22px 24px;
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
		font-size: 0.95rem;
	}
	.problem-card code,
	.agent-pillar code {
		font-family: var(--site-font-mono);
		font-size: 0.87em;
		color: var(--site-ink);
	}
	.inline-badge {
		display: inline-block;
		padding: 1px 6px;
		border-radius: 999px;
		background: var(--site-warn-soft);
		color: var(--site-warn);
		font-family: var(--site-font-mono);
		font-size: 0.72em;
		font-weight: 700;
		vertical-align: baseline;
	}

	/* Built-in agent & 4-layer permissions section */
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
	.badge.neutral {
		background: rgb(255 255 255 / 12%);
		color: var(--site-code-ink);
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
		.agent-grid,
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
