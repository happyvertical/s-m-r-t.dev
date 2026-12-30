export interface WhyScreenshot {
	src: string;
	alt: string;
	chromeTitle: string;
	badge: string;
	caption: string;
	/** File pixels per CSS pixel; see ModalShot. */
	pixelRatio?: number;
}

export interface WhyStage {
	step: string;
	title: string;
	plain: string;
	bullets: string[];
	filename?: string;
	code?: string;
	note?: string;
}

export interface WhyRelatedLink {
	label: string;
	href: string;
	description: string;
}

export interface WhyNavEntry {
	number: string;
	shortTitle: string;
	cardTitle: string;
	href: string;
	summary: string;
}

export interface WhyTopic {
	slug: 'one-model' | 'agent-permissions' | 'human-review' | 'built-in-agents' | 'ai-tuning';
	number: string;
	shortTitle: string;
	eyebrow: string;
	title: string;
	lede: string;
	usualPain: string;
	smrtFix: string;
	screenshots: WhyScreenshot[];
	interactiveDemo?: 'agent-form' | 'directive-queue';
	stages: WhyStage[];
	related: WhyRelatedLink[];
}

export const whyNavEntries: readonly WhyNavEntry[] = [
	{
		number: '01',
		shortTitle: 'Building blocks',
		cardTitle: "Months of plumbing before you start the part that's yours",
		href: '/why/building-blocks',
		summary:
			'Six families of ready-to-compose building blocks—accounts, commerce, content, messaging, workflows, AI, and UI—with component previews and links to build-a-boilerplate and /packages.'
	},
	{
		number: '02',
		shortTitle: 'One model, every door',
		cardTitle: 'Building everything twice — once for screens, once for agents',
		href: '/why/one-model',
		summary:
			'One TypeScript class compiles into database migrations, UI screens, forms with actions, API routes, CLI commands, and MCP/WebMCP tools.'
	},
	{
		number: '03',
		shortTitle: 'Agent permissions',
		cardTitle: '"How do we control what an agent is allowed to do?"',
		href: '/why/agent-permissions',
		summary:
			'Closed-by-default auth, explicit action allowlists, hidden sensitive fields, real user or bot principals, workspace walls, and three trust planes.'
	},
	{
		number: '04',
		shortTitle: 'Staged forms & approvals',
		cardTitle: "Agents changing data behind a person's back",
		href: '/why/human-review',
		summary:
			'Browser agents fill forms into a visual review bar requiring a real human click to Apply or Undo; server actions pause in single-use approval holds.'
	},
	{
		number: '05',
		shortTitle: 'Built-in brain & agents',
		cardTitle: 'Building your own assistant and agent runner from scratch',
		href: '/why/built-in-agents',
		summary:
			'A built-in brain for your application: a docked assistant that knows your data and procedures, turns screens into dashboards you can talk to, and operates every form—plus a supervised background runner.'
	},
	{
		number: '06',
		shortTitle: 'AI calls & model tuning',
		cardTitle: "AI calls vanishing into logs you can't learn from",
		href: '/why/ai-tuning',
		summary:
			'Capture every model call, prompt override, run, cost, and evaluation in your database—then let smrter run zero-token daily checks, four-rung triage, dataset export, and canary-guarded model tracks.'
	}
];

export const whyTopics: readonly WhyTopic[] = [
	{
		slug: 'one-model',
		number: '02',
		shortTitle: 'One model, every door',
		eyebrow: 'Headache 02 · Eliminating duplicate glue',
		title: 'Write a feature once. Get the screen, the form, the CLI, and the agent tools.',
		lede: 'In most stacks, adding one feature means writing a database table, an ORM model, an API handler, a validation schema, a UI form, a CLI command, and a separate MCP tool definition—and fixing all six whenever one field changes. In smrt, one TypeScript class owns the description and every door derives from it.',
		usualPain:
			'Teams build forms and API routes for people first, then bolt on parallel tool schemas and prompt wrappers for agents. Within weeks, validation rules, field privacy, and permissions drift apart.',
		smrtFix:
			'Build-time manifest compilation reads your TypeScript class once (without executing app code) and drives migrations, UI forms, REST routes, CLI commands, server MCP tools, and browser page tools from that single contract.',
		screenshots: [
			{
				src: '/screenshots/why/one-model-surfaces.png',
				alt: 'Generated ObjectForm in smrt-fields beside the derived SupportCase MCP tool schema and CLI command',
				chromeTitle: 'Generated UI form (ObjectForm) + SupportCase MCP & CLI surfaces',
				badge: 'Shipped UI & generated interfaces',
				caption:
					'Left: the live Generated ObjectForm component from @happyvertical/smrt-fields rendered for a Product record in the playground. Right: the MCP tool schema and CLI command generated from a SupportCase class manifest.'
			}
		],
		stages: [
			{
				step: 'Step 01',
				title: 'Describe your record and its actions in plain TypeScript',
				plain:
					'Fields and default values define the schema (`= 0` for integers and minor-unit money, `= 0.0` for decimals, typed strings and relationships), while methods on the class become callable actions when you allow them.',
				bullets: [
					'Static OXC scanning compiles a manifest at build time without booting your server or touching secrets.',
					'Relationships, workspace scoping, and field privacy decorators live right on the properties they protect.',
					'No separate GraphQL SDL, OpenAPI YAML, or duplicate JSON Schema files to keep synchronized by hand.'
				],
				filename: 'src/lib/objects/SupportCase.ts',
				code: `import { field, smrt, SmrtObject } from '@happyvertical/smrt-core';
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
}`
			},
			{
				step: 'Step 02',
				title: 'Database tables and explicit migrations across SQLite, DuckDB, and PostgreSQL',
				plain:
					'The compiled manifest drives schema generation and parity checks so local tests, desktop apps, and production PostgreSQL clusters agree on every column and index.',
				bullets: [
					'Runtime code verifies table existence and migration fingerprints—never mutating production schemas behind your back.',
					'Run `smrt db:migrate` and `smrt db:status --parity` to catch drift before deployment.',
					'Develop and test in-process on SQLite, DuckDB, or PGlite with zero external containers required.'
				]
			},
			{
				step: 'Step 03',
				title: 'Every form has real actions for people and browser agents',
				plain:
					'In SvelteKit, `<Form>` and policy-aware inputs share the exact constraints and sensitivity rules declared on your model—and when you add `webmcp`, browser agents can propose changes into that same form without bypassing validation.',
				bullets: [
					'Progressive enhancement works with standard SvelteKit form actions (`enhance`).',
					'Field policies hide or lock read-only and secret controls for both human viewers and page adapters.',
					'Adding or renaming a field updates your UI forms, API payloads, and agent tool inputs together.'
				]
			},
			{
				step: 'Step 04',
				title: 'Synchronized REST, CLI, server MCP, and browser WebMCP',
				plain:
					'Only the actions you list in `api`, `mcp`, and `cli` appear on each door—and all of them normalize to the same permission scope (such as `support_cases.triage`).',
				bullets: [
					'REST handlers and typed clients serve your web, desktop, and mobile frontends.',
					'Generated CLI commands let operators and scripts run the exact same methods from a terminal.',
					'App MCP and browser WebMCP expose typed tool descriptions so internal and external agents never screen-scrape.'
				]
			}
		],
		related: [
			{
				label: 'Core data, accounts & workspaces domain',
				href: '/domains/core-data',
				description:
					'Exact package inventory and readiness badges for smrt-core, smrt-fields, and smrt-tenancy.'
			},
			{
				label: 'Generated interfaces reference',
				href: '/docs/reference/interfaces',
				description: 'Technical contract for generated REST, MCP, and CLI surfaces.'
			},
			{
				label: 'Try live forms in /playground',
				href: '/playground',
				description: 'Inspect Generated ObjectForm, Policy-Driven Form, and Data Table live.'
			}
		]
	},
	{
		slug: 'agent-permissions',
		number: '03',
		shortTitle: 'Agent permissions',
		eyebrow: 'Headache 03 · Safety without guesswork',
		title: 'How agent permissions work when people and agents share one app.',
		lede: 'The first question almost every engineering team asks about agentic software is simple: "How do we make sure an agent only sees and touches what it is supposed to?" In smrt, awareness is never authority—permissions are enforced at four independent layers below the prompt.',
		usualPain:
			'Many AI integrations hand an agent an internal service key or raw database tool and rely on system-prompt instructions ("only query the current user\'s rows") as their security boundary.',
		smrtFix:
			'smrt binds every agent call to an authenticated user or scoped bot principal, filters actions through explicit allowlists, strips sensitive fields before serialization, and enforces workspace isolation down to PostgreSQL row-level security.',
		screenshots: [
			{
				src: '/screenshots/why/permissions-refusal.png',
				alt: 'Policy refusal in AgentAwareFormDemo refusing access to a secret recovery key control',
				chromeTitle: 'Awareness is not authority · Policy refusal on secret fields',
				badge: 'Released control policy',
				caption:
					'Even when an adapter can see that a Recovery Key control exists on the page, its secret classification strips read and write authority—returning sensitive_control without reading or exposing the value.'
			}
		],
		stages: [
			{
				step: 'Layer 01',
				title: 'Closed-by-default auth, explicit allowlists, and hidden fields',
				plain:
					'Requests require authentication by default (`api.public` defaults to `false`), and explicit `include` lists narrow which actions become API routes, MCP tools, or CLI commands.',
				bullets: [
					"Disable an entire surface with `@smrt({ mcp: false })` or expose only vetted methods like `include: ['list', 'triage']`.",
					'Tighten third-party package models in your own app using `ObjectRegistry.registerOverride()` without forking the package.',
					'Mark private columns with `@field({ sensitive: true })` or `readPermission` so they are omitted from tool responses, AI context, and `WHERE` filter probing.'
				],
				filename: 'src/routes/api/mcp/+server.ts',
				code: `import { mountMcpAppRoute } from '@happyvertical/smrt-app-mcp/sveltekit';
import { runtime } from '$lib/server/smrt';
import { SupportCase } from '$lib/objects/SupportCase';

export const POST = mountMcpAppRoute({
  runtime,
  models: [SupportCase],
  requiredScopes: ['support_cases.read', 'support_cases.triage'],
  effects: ['read', 'write'] // destructive tools excluded at the route boundary
});`
			},
			{
				step: 'Layer 02',
				title: 'Real user and service-account principals — never an ambient admin key',
				plain:
					'Whether a call comes from the docked chat assistant, a scheduled background agent, or an outside MCP client, it runs as a verified principal with resolved role permissions.',
				bullets: [
					"Interactive assistants act as the signed-in person (`event.locals`), inheriting only that person's memberships and scopes.",
					'Unattended background workers use non-login bot principals (`ServicePrincipalService` in `smrt-users`) granted narrow tool scopes.',
					'`PermissionResolver` checks role grants and `requiredScopes` before any collection query or custom action executes.'
				]
			},
			{
				step: 'Layer 03',
				title: 'Workspace walls enforced down to the database row',
				plain:
					'Multi-workspace isolation is enforced by the framework and database rather than asking application code or prompts to remember a `tenantId` filter.',
				bullets: [
					"`@TenantScoped({ mode: 'required' })` refuses queries that lack an active workspace context.",
					'Relationship loads preserve workspace isolation automatically; cross-workspace reads require an explicit reviewed `allowCrossTenant` path.',
					'On PostgreSQL, install the generated policies with `applyPostgresPermissionPolicies(db)`, connect as a non-superuser role without `BYPASSRLS`, and enable `postgresRls: true` on `createSessionHandler` so session context pairs with row-level security (RLS) policies.'
				]
			},
			{
				step: 'Layer 04',
				title: 'Three separate trust planes for coding, server runtime, and browser tabs',
				plain:
					'smrt never mixes coding-time workspace inspection with live customer data or in-browser UI state.',
				bullets: [
					'Plane 1 — Coding agents (`smrt-dev-mcp`): Read-only inspection of workspace packages, manifests, and docs. Never executes app entries or reads live customer records.',
					'Plane 2 — Server runtime (`smrt-app-mcp`, `smrt-chat`, `smrt-harness`): Principal-bound, workspace-isolated execution with optional approval holds and audit stores.',
					'Plane 3 — Browser page (`smrt-web`, `smrt-svelte`): Read-only UI inspection by default; form proposals stage locally and require a human click to apply.'
				]
			}
		],
		related: [
			{
				label: 'Authorization model reference',
				href: '/docs/reference/authorization',
				description: 'Full permission resolution, scope naming, and principal binding rules.'
			},
			{
				label: 'Security defaults reference',
				href: '/docs/reference/security',
				description: 'Default-closed auth, field redaction, and boundary guarantees.'
			},
			{
				label: 'Next: Staged forms, approvals & undo',
				href: '/why/human-review',
				description: 'See how allowed actions still keep a person in the loop when data changes.'
			}
		]
	},
	{
		slug: 'human-review',
		number: '04',
		shortTitle: 'Staged forms & approvals',
		eyebrow: 'Headache 04 · Human review and undo',
		title: 'Agents propose changes in plain sight. People decide what sticks.',
		lede: 'Even when an agent has permission to help with a task, users hate black-box automation that mutates records silently. smrt gives browser agents a staged review bar inside your real forms—and gives server agents single-use approval holds with an audit trail.',
		usualPain:
			'Chat sidebars either paste text the user has to copy into fields by hand, or fire background mutations that overwrite data with no diff, no confirmation, and no undo.',
		smrtFix:
			'In the browser, `<Form webmcp>` holds agent proposals alongside live values in `<StagedControlReview>` until a real human click confirms or undoes them. On the server, high-stakes tool calls pause behind revision-bound approvals.',
		screenshots: [
			{
				src: '/screenshots/why/staged-form-review.png',
				alt: 'Staged proposal in AgentAwareFormDemo comparing live value Willow Reed against proposed value Willow Griffin',
				chromeTitle: 'Browser form staging · Live value untouched until human confirmation',
				badge: 'smrt-ui + smrt-svelte forms',
				caption:
					'The adapter validates "Willow Griffin" against the form\'s own rules and stages it separately from the live value ("Willow Reed"). Applying or undoing requires a trusted human click event.'
			},
			{
				src: '/screenshots/why/assistant-approval-card.png',
				pixelRatio: 2.5,
				alt: 'AssistantApprovalCard in smrt-chat holding a void invoice tool call for owner approval',
				chromeTitle: 'In-chat & server approval hold · AssistantApprovalCard',
				badge: 'smrt-chat + smrt-approvals',
				caption:
					'When the assistant or an MCP client invokes a confirm-gated action, execution suspends and renders an approval hold. Saying yes runs that exact saved request once, as the person who asked.'
			}
		],
		interactiveDemo: 'agent-form',
		stages: [
			{
				step: 'Mechanism 01',
				title: 'Browser forms stage agent edits separately from live state',
				plain:
					'Opting a form into `webmcp` registers its public controls in `ControlInteractionRegistry`. An agent can inspect constraints, validate a candidate value, and stage it—without mutating the bound live variable or auto-submitting the form.',
				bullets: [
					'Proposals run through the exact same client constraints (`required`, `minlength`, `pattern`, custom rules) as human typing.',
					'`<StagedControlReview>` displays a clear review bar (`Apply`, `Clear`, `Undo`) right inside the form.',
					"The registry checks native browser `event.isTrusted` flags on confirmation—an agent call with `source: 'agent'` is always refused if it tries to self-apply."
				],
				filename: 'src/routes/cases/[id]/+page.svelte',
				code: `<script lang="ts">
  import { enhance } from '$app/forms';
  import { Form } from '@happyvertical/smrt-svelte/forms';
  import { FormGroup, Input } from '@happyvertical/smrt-ui/forms';

  let summary = $state('');
</script>

<Form formId="case-editor" webmcp method="POST" action="?/save" {enhance} stagedReview>
  <FormGroup label="Summary" id="summary">
    <Input name="summary" bind:value={summary} required />
  </FormGroup>
</Form>`
			},
			{
				step: 'Mechanism 02',
				title: 'In-chat destructive holds run once, as the original requester',
				plain:
					'Inside `mountAssistantRoutes` (`@happyvertical/smrt-chat/sveltekit`), destructive server tools pause automatically for owner confirmation by default.',
				bullets: [
					'`AssistantApprovalCard` shows what tool was requested, summarizes the impact, and tracks pending/approved/denied state.',
					"Approving executes that single saved tool call once under the original requester's identity—never granting permanent blanket elevation.",
					'Browser tool calls marked destructive also wait for the person on the page before resuming the assistant turn.'
				]
			},
			{
				step: 'Mechanism 03',
				title: 'Server-side approval gates for external MCP and background workflows',
				plain:
					'For sensitive server operations across MCP or background jobs, `@happyvertical/smrt-approvals` (`Experimental`) records revision-bound approval requests in an auditable ledger.',
				bullets: [
					'`createApprovalMcpGate` wraps `confirmTools` on `createMcpAppServer` so external Claude/ChatGPT/MCP clients cannot bypass human sign-off.',
					'Approvals bind to the target record revision so stale approvals fail closed if the underlying data changed while waiting.',
					'Every request, approver, timestamp, and outcome is persisted for compliance and post-incident review.'
				]
			}
		],
		related: [
			{
				label: 'Agent-assisted forms capability guide',
				href: '/docs/capabilities/agent-assisted-forms',
				description:
					'Step-by-step guide to ControlInteractionRegistry, staging, and sensitivity rules.'
			},
			{
				label: 'WebMCP integration guide',
				href: '/docs/capabilities/webmcp',
				description: 'How browser page tools and read-only smrt_ui_* discovery work.'
			},
			{
				label: 'Workflows, background jobs & approvals domain',
				href: '/domains/workflows-approvals',
				description:
					'Package inventory and readiness status for smrt-approvals, smrt-jobs, and smrt-ingestion.'
			}
		]
	},
	{
		slug: 'built-in-agents',
		number: '05',
		shortTitle: 'Built-in brain & agents',
		eyebrow: 'Headache 05 · A brain for your app & dashboards you can talk to',
		title:
			'A built-in brain that knows your data and procedures, operates every form, and turns screens into dashboards you can talk to.',
		lede: 'Most "in-app AI" is just a floating chat box wired to a docs search index—it has no idea what record is on screen, cannot fill out a form, and doesn\'t know your application\'s procedures. Because smrt compiles your models, methods, forms, and permissions from one source, its built-in assistant starts with structured knowledge of your whole application—paired with a supervised background runner for multi-step work.',
		usualPain:
			"Teams spend weeks building custom chat streaming, tool-call UIs, and background worker loops—only to end up with a disconnected chatbot that can't see the active dashboard or operate the forms already on screen.",
		smrtFix:
			'Drop `AssistantDock` or `FloatingAssistant` (`smrt-chat`) into your shell so users get a dashboard they can talk to: it knows your permitted data and procedures, operates any opted-in `<Form>`, and shares the exact same rules with `smrt-harness` background workers and external MCP clients.',
		screenshots: [
			{
				src: '/screenshots/why/assistant-dock-live.png',
				pixelRatio: 2.5,
				alt: 'AssistantDock in smrt-chat docked beside a live Customer Orders table executing a page tool call',
				chromeTitle: 'Built-in page-aware assistant · @happyvertical/smrt-chat',
				badge: 'Stable · AssistantDock & mountAssistantRoutes',
				caption:
					'AssistantDock reads mounted page data surfaces, runs permitted server and browser tools as the signed-in user, and stages mutations for confirmation.'
			},
			{
				src: '/screenshots/why/agent-dashboard-runs.png',
				alt: 'AgentDashboard in smrt-agents displaying scheduled background agents and execution history',
				chromeTitle: 'Scheduled & background agents · @happyvertical/smrt-agents + smrt-harness',
				badge: 'Stable + Preview orchestration',
				caption:
					'Manage scheduled tenant agents, inspect run history, and supervise multi-step headless worker turns through @happyvertical/smrt-agents and @happyvertical/smrt-harness.'
			}
		],
		stages: [
			{
				step: 'Built-in 01',
				title:
					'Full knowledge of your data, procedures, and active dashboard (`smrt-chat` · Stable)',
				plain:
					'`AssistantDock` and `FloatingAssistant` pair with `mountAssistantRoutes` (default agent id `smrt-assistant`) to give your software a real application brain—not a disconnected RAG widget.',
				bullets: [
					'Knows your data and procedures: discovers the typed queries, actions, and input schemas your models allow, scoped automatically to the signed-in user and workspace.',
					'Turns every screen into a dashboard you can talk to: reads mounted `DataSurfaceRegistry` descriptors on the active page so users can ask questions about the table, chart, or record right in front of them.',
					'Operates every opted-in form in the app: connects to browser page tools and `<Form webmcp>` controls so the assistant can fill out, validate, and stage changes on real forms—pausing for the user to click Apply or Undo, and holding destructive server procedures in `AssistantApprovalCard`.'
				],
				filename: 'src/routes/api/assistant/[...path]/+server.ts',
				code: `import { mountAssistantRoutes } from '@happyvertical/smrt-chat/sveltekit';
import { runtime } from '$lib/server/smrt';

export const { GET, POST } = mountAssistantRoutes({
  runtime,
  allowedTools: ['orders.read', 'orders.update_status', 'support_cases.triage']
});`
			},
			{
				step: 'Built-in 02',
				title: 'Supervised background orchestration (`smrt-harness` · Preview)',
				plain:
					'When work takes multiple steps off-screen—triaging a queue, drafting reports, or coordinating CLI/ACP workers—`@happyvertical/smrt-harness` runs bounded headless turns with live authorization checks.',
				bullets: [
					'`runHeadlessToolTurn` (`@happyvertical/smrt-chat/headless`) executes one principal-bound tool loop with explicit `allowedTools`, usage tracking, and live RBAC.',
					'`HarnessOrchestrator`, `HeadlessForeman`, and `FixedWorkerForeman` coordinate worker execution, artifact capture, and verification gates.',
					'Calls `authorize()` before dispatching work and again before publishing outputs so revoked permissions stop in-flight jobs.'
				],
				filename: 'src/lib/server/triage-worker.ts',
				code: `import { runHeadlessToolTurn } from '@happyvertical/smrt-chat/headless';
import { HarnessOrchestrator, HeadlessForeman } from '@happyvertical/smrt-harness';

const turn = await runHeadlessToolTurn({
  ai,
  db,
  messages: [{ role: 'user', content: 'Triage new urgent billing cases.' }],
  principal: { runAsUserId: botUserId, tenantId, allowedTools: ['supportcase_triage'] },
  tools: [triageTool]
});`
			},
			{
				step: 'Built-in 03',
				title: 'Scheduled workspace agents (`smrt-agents` · Stable)',
				plain:
					'Define recurring or event-driven agents with admin UI components (`AgentDashboard`, `AgentScheduleForm`, `AgentRunHistory`) already wired to background job queues.',
				bullets: [
					'Each scheduled agent binds to an explicit workspace and user/service principal—never running with global super-admin rights.',
					'Built-in run history and status badges make background automation observable to workspace admins.'
				]
			},
			{
				step: 'External Doors',
				title: 'Open the exact same tools to Claude, ChatGPT, browser agents, and CLIs',
				plain:
					'Because your built-in assistant uses the same model and permission contracts as external protocols, supporting outside agents takes zero duplicate application logic.',
				bullets: [
					'Server MCP (`smrt-app-mcp`): Expose principal-bound HTTP MCP routes to Claude Desktop, Cursor, and MCP clients.',
					'OpenAI / ChatGPT adapters (`smrt-mcp-openai` · Preview, pending M8 live OpenAI host verification; `smrt-mcp-apps` widget bridge).',
					'Browser WebMCP (`smrt-web` + `smrt-svelte`) and distributable terminal CLIs (`smrt-app-cli`).'
				]
			}
		],
		related: [
			{
				label: 'Built-in assistant, harness & MCP domain',
				href: '/domains/agent-integration',
				description: 'Complete 3-plane boundary map, package readiness table, and caveats.'
			},
			{
				label: 'Application MCP tooling guide',
				href: '/docs/tooling/app-mcp',
				description: 'Mount principal-bound MCP endpoints in SvelteKit or standalone servers.'
			},
			{
				label: 'Development MCP tooling guide',
				href: '/docs/tooling/dev-mcp',
				description:
					'Give coding agents read-only knowledge of your workspace and installed smrt packages.'
			}
		]
	},
	{
		slug: 'ai-tuning',
		number: '06',
		shortTitle: 'AI calls & model tuning',
		eyebrow: 'Headache 06 · Full AI call lifecycle & tuning workshop',
		title:
			'Capture every AI call, govern prompts and spend, and tune smaller models for your own app.',
		lede: 'In most applications, AI calls are fire-and-forget HTTP requests scattered across files: prompts are hardcoded strings, nobody knows which feature burned the budget, and months of real production runs evaporate into plain text logs. smrt stores structured telemetry on every call and run in your own database—turning everyday usage into governed prompt improvements and task-specific tuned models.',
		usualPain:
			'You launch on an expensive frontier model to move fast, scatter prompts across dozens of handlers, and then realize you have zero structured dataset, evaluations, or routing layer when it is time to cut latency and cost.',
		smrtFix:
			"Every call, multi-step run, prompt version, token count, cost, transcript, and evaluation lands in `_smrt_ai_*` tables in your database—powering live prompt arenas, quality-tier routing, spend kill-switches, and `@happyvertical/smrter`'s daily introspection, four-rung triage, Training Studio dataset export, and canary-guarded model promotion.",
		screenshots: [
			{
				src: '/screenshots/why/smrter-daily-log.png',
				alt: 'SmrterDailyLogView showing a daily introspection window, run and token totals, 4-rung triage items, inline reviewer question, and viewer-scoped evidence',
				chromeTitle: 'Daily introspection, 4-rung triage & canary watch · @happyvertical/smrter',
				badge: 'Experimental · 0 LLM calls when green',
				caption:
					'SmrterDailyLogView summarizing a 24-hour workspace window: run counts and spend, cheapest-fix-first 4-rung triage (bug, instruction, tier-drift, model-gap), inline reviewer questions, and live permission-scoped evidence.'
			},
			{
				src: '/screenshots/why/inference-tiers-usage.png',
				alt: 'InferenceUsageTable and InferenceSettingsPanel showing recorded AI call counts, tokens, costs, evaluations, transcripts, and tier routing',
				chromeTitle:
					'Recorded AI usage, transcripts & quality-tier routing · @happyvertical/smrt-inference',
				badge: 'Stable usage ledger + Preview inference UI',
				caption:
					'Top: InferenceUsageTable summarizing 18,420 triage calls on a tuned local cheap-tier model ($0.00) alongside hosted good/great tiers, linked evaluations, and stored transcripts. Bottom: InferenceSettingsPanel routing modes and default tiers.'
			},
			{
				src: '/screenshots/why/prompt-arena-directives.png',
				alt: 'PromptSettingsPanel workspace override editor and DirectiveReviewQueue human-reviewed instruction diff',
				chromeTitle:
					'Live prompt overrides & human-reviewed persona learning · smrt-prompts + smrt-personas',
				badge: 'Preview prompt & persona UIs',
				caption:
					'Top: PromptSettingsPanel layering an Acme Corp workspace override over the application default with one-click revert. Bottom: DirectiveReviewQueue holding a 92%-confidence instruction improvement from reviewer corrections.'
			}
		],
		interactiveDemo: 'directive-queue',
		stages: [
			{
				step: 'Stage 01',
				title: 'Automatic per-call and multi-step run telemetry in your database',
				plain:
					"Every model call made through smrt's tracked AI client writes structured rows into `_smrt_ai_usage`, while multi-call workflows link together under `_smrt_ai_runs`.",
				bullets: [
					'`_smrt_ai_usage` records prompt key and template hash, provider, model, requested quality tier, input/output tokens, latency, estimated cost, user, and workspace.',
					'`_smrt_ai_runs`, `_smrt_ai_run_events`, and `_smrt_ai_run_checkpoints` connect every tool turn, retry, and checkpoint in an assistant conversation or background harness job.',
					'Opt-in `_smrt_ai_transcripts` (controlled app-wide with sampling, byte caps, and retention sweeps) captures full message payloads when you want training and debugging evidence.',
					'Inspect usage from the terminal anytime with `smrt ai:usage`, `smrt ai:transcript`, and `smrt doctor --ai`.'
				],
				filename: 'Terminal — built-in AI diagnostics',
				code: `$ smrt ai:usage --by prompt,tier,model --since 7d
Prompt                 Tier   Model                       Calls   Tokens     Est. Cost
support.triage_case    cheap  acme-support-triage-7b-v3  18,420   6,412,800    $0.0000
support.draft_reply    good   gemini-2.5-flash            4,290   3,891,200    $3.1400
billing.dispute_note   great  claude-sonnet-4.5             615   1,124,500    $6.8200`
			},
			{
				step: 'Stage 02',
				title: 'Typed prompts, layered overrides, and side-by-side Prompt Arena',
				plain:
					'Instead of burying prompt strings inside business methods, `@happyvertical/smrt-prompts` gives each prompt a stable key, typed variables, layered overrides (`default → config → app → tenant`), and comparison tools.',
				bullets: [
					'Tune a prompt for one workspace in `PromptSettingsPanel` (`_smrt_prompt_overrides`) without redeploying your app, with instant revert to the inherited default.',
					'Test a draft template against your current prompt across saved fixtures in `PromptArenaPanel` or `smrt ai:compare`—tracking blind A/B wins, token delta, cost, and latency before promoting.',
					'Audit every template change over time with `smrt prompts:history`.'
				],
				filename: 'src/lib/prompts/triage.ts',
				code: `import { definePrompt, resolvePrompt } from '@happyvertical/smrt-prompts';

export const triagePrompt = definePrompt({
  key: 'support.triage_case',
  description: 'Classify incoming support case urgency and routing queue.',
  template: 'Classify "{{summary}}" for workspace {{tenantName}} into normal or urgent.'
});

// At call time: resolves workspace or app override if present, otherwise code default
const rendered = await resolvePrompt(triagePrompt.key, {
  db,
  tenantId,
  variables: { summary, tenantName }
});`
			},
			{
				step: 'Stage 03',
				title: 'Quality tiers, resilient fallbacks, local models, and spend kill-switches',
				plain:
					'Application code asks `@happyvertical/smrt-inference` for a quality tier (`cheap`, `good`, `great`, `best`, or `auto`) rather than hardcoding one vendor model—so you can swap providers or drop in a tuned model later without touching feature code.',
				bullets: [
					'Alias fallback chains automatically advance to the next candidate across 6 failure classes (quota exhaustion, rate limits, missing model, bad key, timeout, upstream outage).',
					'Multi-model fusions (`single`, `pair`, `handoff`) let a fast model draft and a stronger model verify only when needed.',
					'Supports bring-your-own-key, app-hosted keys, local model servers, and Apple Silicon local discovery (`local-apple`).',
					'`registerHostedInferenceGate` (`@happyvertical/smrt-inference/gate`) enforces global kill switches, entitlements, and per-user/workspace spend caps before any hosted call fires.'
				]
			},
			{
				step: 'Stage 04',
				title: 'Quality evaluations and human-reviewed instruction learning',
				plain:
					"Raw call logs aren't enough for learning unless you know which outputs were actually good. smrt pairs usage rows with explicit evaluations and governed persona reflection.",
				bullets: [
					'`recordAiEvaluation()` writes human thumbs-up/edits, automated grader scores, or outcome labels (`accurate`, `accepted`, `edited`, `escalated`) into `_smrt_ai_evaluations` linked directly to the run and usage row.',
					'In `@happyvertical/smrt-personas`, reviewer corrections feed a reflection runner that drafts concrete `DirectiveProposal` diffs—held in `DirectiveReviewQueue` until a human approves or edits them.'
				]
			},
			{
				step: 'Stage 05',
				title:
					'Zero-token-when-green daily introspection & the 4-rung triage ladder (`@happyvertical/smrter` · Experimental)',
				plain:
					'Most days your software runs fine, so burning AI tokens just to inspect yesterday’s logs is wasted budget. `@happyvertical/smrter` sweeps new runs, usage, outcomes, and feedback with monotonic watermarks—spending zero model calls whenever a window is green—and sorts real problems cheapest-fix-first before anyone reaches for fine-tuning.',
				bullets: [
					'`DailyLogService.runDailyIntrospectionPass()` (`smrt smrter logs`) makes 0 LLM and 0 embedding calls on healthy windows, generating an optional tracked narrative summary only when anomalies appear and rendering viewer-authorized results in `SmrterDailyLogView`.',
					'**Rung 1 — `bug`**: deterministic tool, schema, or retrieval bugs (redacted through a zero-PII `StructuralEnvelope` on platform-level `smrt-internals` signals).',
					'**Rung 2 — `instruction`**: prompt or persona drift—drafting unprivileged `DirectiveProposal` candidates for human approval without permission to self-activate.',
					'**Rung 3 — `tier-drift`**: tasks pointed at the wrong quality tier, verified safely with side-effect-free `QuickCheckService` evaluation receipts.',
					'**Rung 4 — `model-gap`**: genuine capability, latency, or cost gaps where a task-specific tuned model earns its keep (`smrt smrter triage`).'
				],
				filename: 'Terminal — daily introspection & 4-rung triage',
				code: `$ smrt smrter logs --tenant acme --project support-ops --limit 2

smrter daily logs (sqlite (.smrt/app.db))

[2026-12-30] project=support-ops status=green runs=1420 calls=3110 tokens=1284900 outcomes=1396 questions=0 approvals=0 evidence=0 gaps=0 llmCalls=0
[2026-12-29] project=support-ops status=attention runs=1385 calls=3490 tokens=1942600 outcomes=1318 questions=1 approvals=1 evidence=2 gaps=0 llmCalls=1

$ smrt smrter triage --tenant acme --project support-ops --status open

smrter triage (sqlite (.smrt/app.db))

[rung-2:instruction] fp=9b4e10c2a8f1 status=open code=instruction-feedback target=SupportAssistant prompt=support.draft_reply occurrences=14 rate=3.2%
[rung-3:tier-drift] fp=4d7a21e9c03b status=open code=tier-overprovisioned target=BillingReviewer prompt=billing.dispute_note occurrences=38 rate=8.9%
[rung-4:model-gap] fp=c18f552af2bf status=open code=teacher-rescue target=SupportCase prompt=support.triage_case occurrences=112 rate=24.0%`
			},
			{
				step: 'Stage 06',
				title: 'Audited Training Studio v1 dataset export, multi-track promotion & canary rollback',
				plain:
					'When Rung 4 confirms a real model gap, `@happyvertical/smrter` harvests audited `(prompt, chosenOutput, rejectedOutput?)` cases, exports deterministic bundles for HappyVertical’s tuning workshop, and guards live promotion with held-out gates and per-track canaries.',
				bullets: [
					'`EvidenceEngine` reads transcripts exclusively through audited core readers, rejects raw secrets, PII, unverified outputs, and cross-split near-duplicates, and permanently locks each `sourceGroup → split` (`train`, `val`, `test`) across all tracks and tombstones.',
					'`TrainingStudioExporter` (`smrt smrter dataset`) emits SHA-256-verified Training Studio v1 UTF-8 bundles (`full` or `training-only` with zero held-out test rows) for external training in `smrt-training-studio`.',
					'`ArtifactVerifier` and `LearningTrackService` (`smrt smrter tracks`) separate `generation` and `decision` tracks (`prompt-only`, `sft-lora`, `dpo-lora`, `decision-probe`), requiring held-out evaluation proof (`netWins >= minNetWins`, `pairedRegressions === 0`, `permissionViolations === 0`) and forbidding stacked LoRA adapters.',
					'Three distinct permissions (`smrter.evidence.review`, `smrter.evidence.export`, `smrter.tracks.manage`) keep review, export, and promotion separate—while `CanaryMonitor` watches live cohorts and opens an urgent rollback question plus Daily Log alert by default (`autoRollback: false`), or atomically reverts only the breaching track when `autoRollback: true` is opted in.'
				],
				note: "Readiness boundary: All `_smrt_ai_*` telemetry tables, `smrt-prompts`, `smrt-inference` tier routing/spend gates, `smrt-personas`, and `@happyvertical/smrter` (`Experimental`: daily logs, 4-rung triage, audited Training Studio v1 dataset export, artifact-verified multi-track promotion, and canary rollback) ship in the open-source monorepo today. GPU weight and LoRA adapter training runs externally in HappyVertical's companion tuning workshop (`smrt-training-studio`)."
			}
		],
		related: [
			{
				label: 'AI calls, prompts, inference & learning domain',
				href: '/domains/ai-inference',
				description:
					'Full package inventory, system table list, and readiness badges for AI & learning.'
			},
			{
				label: 'AI usage & cost reporting guide',
				href: '/docs/capabilities/ai-usage',
				description: 'Configure usage tracking, CLI reports, and evaluation labels.'
			},
			{
				label: 'Inference routing & tuning guide',
				href: '/docs/capabilities/inference-tuning',
				description: 'Configure tier ladders, fallback aliases, fusions, and spend gates.'
			}
		]
	}
];

export function getWhyTopic(slug: string): WhyTopic | undefined {
	return whyTopics.find((topic) => topic.slug === slug);
}
