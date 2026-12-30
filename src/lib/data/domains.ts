import type { GuideCallout } from '$lib/data/callouts';
import { packages } from '$lib/data/packages';

export type DomainReadiness =
	'Stable' | 'Preview' | 'Experimental' | 'Deprecated' | 'Roadmap / External';

export type DomainPackageReadiness = DomainReadiness | 'Internal';

export type DomainLayer = 'core-platform' | 'capability-platform';

export interface DomainLayerMeta {
	id: DomainLayer;
	label: string;
	summary: string;
}

export interface DomainReadinessMeta {
	status: DomainReadiness;
	summary: string;
}

export interface DomainReadinessGroup {
	status: DomainPackageReadiness;
	summary: string;
}

export interface DomainComparisonRow {
	problem: string;
	solution: string;
}

export interface DomainBoundaryPlane {
	plane: string;
	audience: string;
	packages: string[];
	trustBoundary: string;
}

export interface DomainSection {
	title: string;
	status?: DomainPackageReadiness;
	packages: string[];
	summary: string;
	points: string[];
	note?: string;
}

export interface DomainCodeExample {
	title: string;
	summary: string;
	filename: string;
	lang: string;
	code: string;
}

export interface DomainPackageEntry {
	name: string;
	slug: string;
	href?: string;
	provenance: string;
	status: DomainPackageReadiness;
	role: string;
}

export interface DomainExclusionEntry {
	name: string;
	status: DomainPackageReadiness;
	note: string;
}

export interface DomainDocLink {
	label: string;
	href: string;
	description: string;
}

export interface DomainOverview {
	slug: string;
	layer: DomainLayer;
	layerLabel: string;
	navTitle: string;
	seoTitle: string;
	heroHeading: string;
	lede: string;
	readiness: DomainReadinessGroup[];
	problems: DomainComparisonRow[];
	boundaryPlanes?: DomainBoundaryPlane[];
	sections: DomainSection[];
	example: DomainCodeExample;
	caveats: GuideCallout[];
	exclusions?: DomainExclusionEntry[];
	packageInventory: DomainPackageEntry[];
	relatedDocs: DomainDocLink[];
}

const hasPackageRef = new Set(packages.map((pkg) => pkg.slug));

function packageRefHref(slug: string): string | undefined {
	return hasPackageRef.has(slug) ? `/docs/reference/packages/${slug}` : undefined;
}

export function domainPath(slug: string): string {
	return `/domains/${slug}`;
}

export const domainRedirectAliases: Record<string, string> = {
	workflows: '/domains/workflows-approvals',
	operations: '/domains/operations-modules'
};

export const domainLayers: DomainLayerMeta[] = [
	{
		id: 'core-platform',
		label: 'Core platform',
		summary:
			'Foundational models, tenancy, storage, tracked AI inference, built-in assistant & harness, and role-bound agent permissions.'
	},
	{
		id: 'capability-platform',
		label: 'Capability & platform',
		summary:
			'Durable workflows, content and media pipelines, opt-in operations modules, and browser, desktop, and mobile surfaces.'
	}
];

export const readinessDefinitions: DomainReadinessMeta[] = [
	{
		status: 'Stable',
		summary: 'Core API and schema are settled for production applications.'
	},
	{
		status: 'Preview',
		summary:
			'Public and usable, with an actively evolving contract and explicit caveats where open.'
	},
	{
		status: 'Experimental',
		summary: 'Incomplete or exploratory; always badged inline and evaluated before production use.'
	},
	{
		status: 'Deprecated',
		summary: 'Compatibility shim only; follow its migration path and excluded from showcase cards.'
	},
	{
		status: 'Roadmap / External',
		summary: 'Tracked in open issues or external repositories; never presented as shipped today.'
	}
];

export const domains: DomainOverview[] = [
	{
		slug: 'core-data',
		layer: 'core-platform',
		layerLabel: 'Core platform',
		navTitle: 'Core models, tenancy & storage',
		seoTitle: 'Core models, tenancy, fields and storage',
		heroHeading: 'write one typescript model and deploy safely from sqlite to postgres',
		lede: 'Define application objects once with SmrtObject and @smrt(). smrt compiles manifest metadata via OXC without executing app code, isolates tenants automatically, encrypts tenant secrets, and enforces schema parity from local SQLite, DuckDB, and PGlite tests to production PostgreSQL.',
		readiness: [
			{
				status: 'Stable',
				summary:
					'Model runtime and scanner (smrt-core, smrt-types, smrt-config, smrt-scanner), tenancy and RBAC (smrt-tenancy, smrt-users), envelope secrets (smrt-secrets), and test isolation (smrt-vitest).'
			},
			{
				status: 'Preview',
				summary:
					'Layered field policies (smrt-fields) and code-first feature flags and kill switches (smrt-features).'
			}
		],
		problems: [
			{
				problem: 'Hand-syncing ORM schemas, Zod validators, and migration diffs across packages.',
				solution:
					'@happyvertical/smrt-scanner compiles AST manifests via OXC and keeps SQLite, DuckDB, PGlite, and PostgreSQL schemas aligned.'
			},
			{
				problem: 'Missing tenant_id predicates or fragile cross-module foreign keys.',
				solution:
					'@TenantScoped, AsyncLocalStorage propagation via withTenant(), PostgreSQL RLS handlers, and qualified @crossPackageRef links enforce boundaries.'
			},
			{
				problem: 'Uncontrolled runtime ALTER TABLE surprises in production.',
				solution:
					'Runtime checks table existence and migrate fingerprints only; explicit smrt db:generate, smrt db:migrate, and smrt db:status --parity govern DDL.'
			}
		],
		sections: [
			{
				title: 'Typed models, inheritance & portable relationships',
				status: 'Stable',
				packages: ['smrt-core', 'smrt-scanner', 'smrt-types'],
				summary:
					'Author models with SmrtObject, SmrtCollection, and @smrt() allowlists. Numeric defaults drive schema types (= 0 produces integer columns, = 0.0 produces decimals), and transformJSON() extends serialization safely.',
				points: [
					'Single-table inheritance uses package-qualified discriminators (@scope/pkg:Class) so subclasses across modules share a table without name collisions.',
					"Relationships stay portable with @foreignKey(Target) inside a package and @crossPackageRef('@happyvertical/smrt-users:User') across package boundaries.",
					'Built-in structural base classes cover common patterns: SmrtJunction and SmrtJunctionBase for joins, SmrtHierarchical for parentId trees, and SmrtPolymorphicAssociation for provenance links.'
				]
			},
			{
				title: 'Multi-tenancy, users & RBAC',
				status: 'Stable',
				packages: ['smrt-tenancy', 'smrt-users'],
				summary:
					'Required tenant scoping fails closed without an active context across queries and relationship loads, preventing cross-account leaks.',
				points: [
					"Use enableTenancy(), @TenantScoped({ mode: 'required' }), @tenantId(), and withTenant() AsyncLocalStorage context propagation across server handlers and background jobs.",
					"In @TenantScoped({ mode: 'optional' }) mode, reads with no bound tenant context pass through unfiltered unless wrapped in withTenant(); cross-tenant reads on required models need an explicit reviewed allowCrossTenant path.",
					'Mount OIDC, password, device PIN, and terminal device-code auth flows through createSessionHandler() with PostgreSQL RLS session variables.'
				]
			},
			{
				title: 'Field policies, encrypted secrets, config & feature flags',
				status: 'Preview',
				packages: ['smrt-fields', 'smrt-secrets', 'smrt-config', 'smrt-features'],
				summary:
					'Layer tenant and user behavior on top of core models without scattering ad-hoc tables or plaintext keys.',
				points: [
					'@happyvertical/smrt-fields (Preview): layered org and user overrides for form defaults, labels, help text, order, visibility, and locks, backed by FieldUsageCounter.',
					'@happyvertical/smrt-secrets (Stable): per-tenant envelope encryption from SMRT_SECRET_MASTER_KEY or masterKeyProvider to tenant data encryption keys and audited secret rows.',
					'@happyvertical/smrt-config (Stable) and @happyvertical/smrt-features (Preview): typed configuration with secret redaction, code-first feature flags, and KillSwitchService.'
				]
			},
			{
				title: 'Local-to-Postgres storage, migrations & testing',
				status: 'Stable',
				packages: ['smrt-vitest', 'smrt-cli'],
				summary:
					'Run fast isolated tests locally against SQLite, DuckDB, or PGlite, then validate production PostgreSQL parity before release.',
				points: [
					'@happyvertical/smrt-vitest provisions isolated in-process databases per test file with zero shared state leaks.',
					'Generate and inspect schema changes with smrt db:generate, smrt db:diff, and smrt db:migrate.',
					'Verify live schema alignment with smrt db:status --parity and smrt doctor --db prior to rollout.'
				]
			}
		],
		example: {
			title: 'Model definition with tenant scoping and cross-package references',
			summary:
				'One SmrtObject declaration drives migrations, REST/MCP allowlists, and tenant-isolated queries.',
			filename: 'src/models/ProjectBrief.ts',
			lang: 'typescript',
			code: `import { SmrtObject, smrt, foreignKey, crossPackageRef } from '@happyvertical/smrt-core';
import { TenantScoped, tenantId } from '@happyvertical/smrt-tenancy';

@TenantScoped({ mode: 'required' })
@smrt({ api: { include: ['list', 'get', 'create'] } })
export class ProjectBrief extends SmrtObject {
  @tenantId()
  tenantId = '';

  title = '';
  budgetMinor = 0; // integer minor units
  confidence = 0.0; // decimal column

  @crossPackageRef('@happyvertical/smrt-users:User')
  ownerId = '';

  @foreignKey(() => ProjectBrief)
  parentId = '';
}`
		},
		caveats: [
			{
				variant: 'note',
				title: 'Runtime schema verification only',
				body: 'Runtime checks table existence and the migration fingerprint on startup and never executes application DDL. Run migrations explicitly with smrt db:migrate and verify with smrt doctor --db or smrt db:status --parity.'
			},
			{
				variant: 'warning',
				title: 'Integer precision & adapter limits',
				body: 'PostgreSQL and DuckDB integer columns materialize as BIGINT, and hydrated values must remain JavaScript-safe integers. Adapter visibility caveats also apply to specific downstream packages—for example, smrt-reactions refuses DuckDB.'
			}
		],
		packageInventory: [
			{
				name: '@happyvertical/smrt-core',
				slug: 'smrt-core',
				href: packageRefHref('smrt-core'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'SmrtObject, SmrtCollection, STI discriminators, relationships, migrations, REST & MCP generators'
			},
			{
				name: '@happyvertical/smrt-scanner',
				slug: 'smrt-scanner',
				href: packageRefHref('smrt-scanner'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'OXC static manifest compilation without executing application code'
			},
			{
				name: '@happyvertical/smrt-types',
				slug: 'smrt-types',
				href: packageRefHref('smrt-types'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Shared runtime interfaces and manifest schemas'
			},
			{
				name: '@happyvertical/smrt-tenancy',
				slug: 'smrt-tenancy',
				href: packageRefHref('smrt-tenancy'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'enableTenancy(), @TenantScoped, withTenant(), and tenant isolation'
			},
			{
				name: '@happyvertical/smrt-users',
				slug: 'smrt-users',
				href: packageRefHref('smrt-users'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Users, RBAC, OIDC, sessions, and PostgreSQL RLS handlers'
			},
			{
				name: '@happyvertical/smrt-secrets',
				slug: 'smrt-secrets',
				href: packageRefHref('smrt-secrets'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Per-tenant envelope encryption, rotation, and audit logs'
			},
			{
				name: '@happyvertical/smrt-config',
				slug: 'smrt-config',
				href: packageRefHref('smrt-config'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Typed configuration loading and secret redaction'
			},
			{
				name: '@happyvertical/smrt-vitest',
				slug: 'smrt-vitest',
				href: packageRefHref('smrt-vitest'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Isolated SQLite, DuckDB, and PGlite database testing helpers'
			},
			{
				name: '@happyvertical/smrt-fields',
				slug: 'smrt-fields',
				href: packageRefHref('smrt-fields'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Layered org/user field policy overrides and FieldUsageCounter'
			},
			{
				name: '@happyvertical/smrt-features',
				slug: 'smrt-features',
				href: packageRefHref('smrt-features'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Code-first feature flags and KillSwitchService'
			}
		],
		relatedDocs: [
			{
				label: 'Objects and collections',
				href: '/docs/foundations/objects-and-collections',
				description: 'How SmrtObject classes map to schemas, collections, and STI tables.'
			},
			{
				label: 'Tenants',
				href: '/docs/foundations/tenants',
				description: 'Tenant scoping, AsyncLocalStorage propagation, and RLS rules.'
			},
			{
				label: 'Authorization model',
				href: '/docs/reference/authorization',
				description: 'Default-deny permissions, roles, and session principals.'
			},
			{
				label: 'Field policies reference',
				href: '/docs/reference/field-policies',
				description: 'Layered defaults, locks, visibility rules, and usage tracking.'
			}
		]
	},
	{
		slug: 'ai-inference',
		layer: 'core-platform',
		layerLabel: 'Core platform',
		navTitle: 'AI calls, prompts & inference',
		seoTitle: 'AI calls, prompts, inference, telemetry and learning',
		heroHeading: 'ai calls with memory, routing, and human-approved learning',
		lede: 'Every AI call in smrt writes to the same application database—recording cost, latency, prompt version, fallback path, and human labels—so you can route across providers safely, compare prompt changes on real traffic, and improve agent instructions without losing control.',
		readiness: [
			{
				status: 'Stable',
				summary:
					'Call telemetry, multi-call runs, transcripts, and evaluations (smrt-core), layered prompt overrides and A/B arena (smrt-prompts), and AI diagnostics (smrt-cli).'
			},
			{
				status: 'Preview',
				summary:
					'Inference fallback chains, fusions, and hosted spend gates (smrt-inference), persona reflection loop (smrt-personas), and field usage counters (smrt-fields).'
			},
			{
				status: 'Experimental',
				summary:
					'Zero-token-when-green daily introspection, 4-rung triage ladder, audited Training Studio v1 dataset export, and canary-guarded multi-track promotion/rollback (@happyvertical/smrter).'
			},
			{
				status: 'Roadmap / External',
				summary:
					'External GPU weight and LoRA adapter fine-tuning runner (companion smrt-training-studio workshop repository).'
			}
		],
		problems: [
			{
				problem:
					'AI costs and failures disappear into vendor dashboards with no link to your tenant, object, or prompt version.',
				solution:
					'Every tracked call writes a row in _smrt_ai_usage keyed by prompt_key, template_hash, tier_requested, tier_resolved, substitutions, tenant_id, and run_id.'
			},
			{
				problem:
					'Hardcoded vendor model IDs break features during rate limits, expired keys, or model deprecations.',
				solution:
					'Callers request a tier (cheap, good, great, best, or auto) and @happyvertical/smrt-inference walks ordered alias chains with 6-class failure recovery.'
			},
			{
				problem:
					'Prompt tweaks ship blind with no way to compare version A against version B on labeled runs.',
				solution:
					'definePrompt() and resolvePrompt() layer overrides in _smrt_prompt_overrides while recordAiEvaluation() and smrt ai:compare inspect labeled examples.'
			},
			{
				problem:
					'Autonomous self-improving agents silently rewrite their own behavior in production.',
				solution:
					'@happyvertical/smrt-personas turns Feedback signals into pending DirectiveProposal rows waiting in DirectiveReviewQueue for human approval.'
			}
		],
		sections: [
			{
				title: 'Call telemetry, multi-call runs & evaluations',
				status: 'Stable',
				packages: ['smrt-core', 'smrt-cli'],
				summary:
					'Tracked calls persist accounting, multi-step run checkpoints, opt-in redacted transcripts, and quality labels into core system tables guarded by createTrackedAiClient.',
				points: [
					'Per-call usage ledger (_smrt_ai_usage) records tokens, estimated cost, duration, prompt_key, template_hash, tier_requested, tier_resolved, substitutions, tenant_id, run_id, and entry_call_id.',
					'Multi-call run lifecycle (_smrt_ai_runs, _smrt_ai_run_events, _smrt_ai_run_checkpoints, _smrt_ai_run_ids) tracks typed call/check/approval events, step checkpoints, budget reservations, and SHA-256 run IDs.',
					'Opt-in transcripts (_smrt_ai_transcripts) are redacted and tenant-scoped with audited reads, while recordAiEvaluation() records human, app, or grader:<name>@<version> labels in _smrt_ai_evaluations.',
					'CLI observability includes smrt ai:usage, smrt ai:compare, smrt ai:transcript <callId>, and smrt doctor --ai [--probe].'
				]
			},
			{
				title: 'Layered prompts & tenant overrides',
				status: 'Stable',
				packages: ['smrt-prompts'],
				summary:
					'Declare typed prompts in code with definePrompt() and let resolvePrompt() merge code, config, app, and tenant overrides stored in _smrt_prompt_overrides.',
				points: [
					'trackedPromptCall() stamps every call with its prompt_key and resolved template_hash; smrt prompts:history <key> lists seen hashes for direct comparison in smrt ai:compare.',
					'PromptOverrideService and PromptSettingsService supply data for PromptSettingsPanel (@happyvertical/smrt-prompts/svelte) while the host enforces authorization.',
					'Latest upstream release adds PromptArenaPanel, prompt-arena.ts, and prompt-arena-transports.ts to run side-by-side A/B prompt variants against JSON inputs and record recordAiEvaluation() scores directly.'
				]
			},
			{
				title: 'Inference routing, tier fallbacks, fusions & spend gates',
				status: 'Preview',
				packages: ['smrt-inference'],
				summary:
					'Route calls through quality tiers (cheap | good | great | best plus auto), ordered alias fallbacks, multi-seat fusions, and fail-closed hosted spend gates.',
				points: [
					'classifyInferenceFailure() maps HTTP/SDK errors into 6 failure classes (quota, credential, missing-model, transient, refusal, missing-capability), retrying transient errors once and recording every hop on _smrt_ai_usage.substitutions.',
					'defineFusion() and runFusion() execute single (1 call), pair (3 calls), or handoff (2 calls) seat pipelines inside one _smrt_ai_runs row.',
					'@happyvertical/smrt-inference/gate enforces a fail-closed four-step check for hosted calls: global/tenant kill switch (smrt inference:hosted disable [--tenant <id>]), tenant presence, smrt-subscriptions entitlement, and fresh spend caps (ai.hosted.spend_micros and ai.hosted.user_spend_micros).',
					'Embeddable diagnostics UI (@happyvertical/smrt-inference/svelte) provides InferenceSettingsPanel, InferenceUsageTable, and InferencePromptHistory (latest upstream release).',
					'Supports local/CLI engines (claude-code, codex), ./local-apple (createAppleFoundationModelsProvider() in latest upstream release for trusted macOS Node hosts), and createChatGPTModel / createChatGPTPlanConnection (local OSS preview only).'
				]
			},
			{
				title: 'Governed instruction & field learning',
				status: 'Preview',
				packages: ['smrt-personas', 'smrt-fields'],
				summary:
					'Evaluation labels and structured feedback guide prompt tuning, human-reviewed persona directive proposals, and field usage counters without silent self-modification.',
				points: [
					'@happyvertical/smrt-personas turns Feedback records into candidate DirectiveProposal rows via ReflectionRunner (reflection-runner.ts) with rationale and evidence.',
					'DirectiveReviewQueue (@happyvertical/smrt-personas/svelte) requires a human to approve, edit, or reject proposals before persona instructions change.',
					'@happyvertical/smrt-fields tracks tenant-bucketed submission counts in FieldUsageCounter (pruned via pruneFieldUsageCounters) to inform form defaults and visibility.'
				]
			},
			{
				title: 'Periodic introspection, 4-rung triage, dataset export & multi-track canaries',
				status: 'Experimental',
				packages: ['smrter', 'smrt-cli'],
				summary:
					'@happyvertical/smrter closes the tuning loop in-repo with zero-token-when-green daily logs, cheapest-fix-first triage, deterministic Training Studio v1 bundles, and artifact-verified learning tracks.',
				points: [
					'DailyLogService and SmrterDailyLogView (@happyvertical/smrter/svelte) summarize per-project windows via monotonic SmrterWatermark cursors with 0 LLM and 0 embedding calls when green, resolving contributing references live against viewer permissions.',
					'TriageService buckets anomalies across 4 rungs (bug → instruction → tier-drift → model-gap), drafting unprivileged Rung-2 proposals and side-effect-free QuickCheckService receipts while stripping PII on platform-level smrt-internals.',
					'EvidenceEngine and TrainingStudioExporter harvest audited SmrterCuratedCase rows (@field({ sensitive: true })), reject raw PII/secrets and cross-split near-duplicates, lock sourceGroup -> split permanently, and export deterministic Training Studio v1 datasets (full or training-only).',
					'ArtifactVerifier, LearningTrackService, and CanaryMonitor enforce separate permissions (smrter.evidence.review, smrter.evidence.export, smrter.tracks.manage), held-out regression gates (pairedRegressions === 0, permissionViolations === 0), separate generation/decision track bindings, and canary watch alerts (autoRollback: false default, or atomic single-track revert when autoRollback: true) via smrt smrter logs | triage | dataset | tracks.'
				]
			}
		],
		example: {
			title: 'Prompt resolution, tracked call, evaluation, and CLI comparison',
			summary:
				'Resolve a registered prompt by key, invoke core tracked AI inside a run, finish the run, and record an evaluation by usage id.',
			filename: 'src/ai/summarize-note.ts',
			lang: 'typescript',
			code: `import {
  createTrackedAiClient,
  finishAiRun,
  getRunTrajectory,
  recordAiEvaluation
} from '@happyvertical/smrt-core';
import {
  definePrompt,
  promptMessageOptions,
  resolvePrompt,
  trackedPromptCall
} from '@happyvertical/smrt-prompts';
import type { DatabaseInterface } from '@happyvertical/sql';

export const summarizeNote = definePrompt({
  key: 'notes.summarize',
  template: 'Summarize the following operational note in two sentences:\\n{{body}}',
  ai: { profile: 'good' }
});

export async function runSummary(db: DatabaseInterface, tenantId: string, body: string) {
  const tracked = createTrackedAiClient({ db, tenantId });
  const { run, context } = await tracked.openRun({ type: 'note-summary' });
  try {
    const resolved = await resolvePrompt(summarizeNote.key, {
      db,
      tenantId,
      variables: { body }
    });
    const client = await tracked.client(trackedPromptCall(resolved), { runContext: context });
    const reply = await client.chat(
      [{ role: 'user', content: resolved.text }],
      promptMessageOptions(resolved.ai, { routeTier: false })
    );
    await finishAiRun(db, run.id, { status: 'done' });

    const trajectory = await getRunTrajectory(db, { runId: run.id });
    const callId = trajectory?.entries[0]?.usage?.id;
    if (callId) {
      await recordAiEvaluation(db, {
        callId,
        evaluator: 'app',
        metric: 'length',
        value: reply.content.length <= 280,
        label: reply.content.length <= 280 ? 'within-budget' : 'too-long'
      });
    }

    return { runId: run.id, callId, reply };
  } catch (error) {
    await finishAiRun(db, run.id, { status: 'failed', stopReason: 'error' });
    throw error;
  }
}

export async function recordHumanReview(db: DatabaseInterface, callId: string, label: string) {
  return recordAiEvaluation(db, { callId, evaluator: 'human', label });
}
// Compare prompt hashes on real traffic:
// smrt prompts:history notes.summarize
// smrt ai:compare hash:<old> hash:<new> --transcripts 5`
		},
		caveats: [
			{
				variant: 'warning',
				title: 'Boundary between @happyvertical/smrter (Experimental) and external GPU training',
				body: '@happyvertical/smrter ships in happyvertical/smrt today (Experimental) for daily introspection, 4-rung triage, audited evidence curation, deterministic Training Studio v1 dataset export, artifact verification, and canary-guarded multi-track promotion/rollback. Actual GPU weight and LoRA adapter training runs externally in the companion smrt-training-studio workshop.'
			},
			{
				variant: 'note',
				title: 'createChatGPTModel scope',
				body: 'createChatGPTModel and createChatGPTPlanConnection (@happyvertical/smrt-inference/server) are supported as a local OSS preview for Sign in with ChatGPT only—never as a production server default or multi-tenant fallback.'
			}
		],
		packageInventory: [
			{
				name: '@happyvertical/smrt-core',
				slug: 'smrt-core',
				href: packageRefHref('smrt-core'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: '_smrt_ai_usage, _smrt_ai_runs, _smrt_ai_run_events, _smrt_ai_run_checkpoints, _smrt_ai_run_ids, _smrt_ai_transcripts, _smrt_ai_evaluations, recordAiEvaluation()'
			},
			{
				name: '@happyvertical/smrt-prompts',
				slug: 'smrt-prompts',
				href: packageRefHref('smrt-prompts'),
				provenance: 'Core & upstream (PromptArenaPanel in latest upstream release)',
				status: 'Stable',
				role: 'definePrompt, resolvePrompt, _smrt_prompt_overrides, PromptSettingsPanel, PromptArenaPanel'
			},
			{
				name: '@happyvertical/smrt-cli',
				slug: 'smrt-cli',
				href: packageRefHref('smrt-cli'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'smrt ai:usage, smrt ai:compare, smrt ai:transcript, smrt prompts:history, smrt doctor --ai [--probe], smrt smrter logs|triage|dataset|tracks'
			},
			{
				name: '@happyvertical/smrt-inference',
				slug: 'smrt-inference',
				href: packageRefHref('smrt-inference'),
				provenance:
					'Core & upstream (./local-apple & InferencePromptHistory in latest upstream release)',
				status: 'Preview',
				role: '4 tiers + auto, alias fallbacks, 6 failure classes, fusions, ./gate spend caps, ./local-apple, createChatGPTModel (local OSS preview)'
			},
			{
				name: '@happyvertical/smrt-personas',
				slug: 'smrt-personas',
				href: packageRefHref('smrt-personas'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Feedback, ReflectionRunner, DirectiveProposal, DirectiveReviewQueue'
			},
			{
				name: '@happyvertical/smrt-fields',
				slug: 'smrt-fields',
				href: packageRefHref('smrt-fields'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'FieldUsageCounter tenant-bucketed field submission tracking'
			},
			{
				name: '@happyvertical/smrter',
				slug: 'smrter',
				href: packageRefHref('smrter'),
				provenance: 'Core & upstream',
				status: 'Experimental',
				role: 'DailyLogService, SmrterDailyLogView, 4-rung TriageService, EvidenceEngine, TrainingStudioExporter, ArtifactVerifier, LearningTrackService, CanaryMonitor'
			},
			{
				name: 'smrt-training-studio',
				slug: 'smrt-training-studio',
				provenance: 'Companion tuning workshop repository',
				status: 'Roadmap / External',
				role: 'External GPU weight and LoRA adapter training consuming smrter Training Studio v1 dataset bundles'
			}
		],
		relatedDocs: [
			{
				label: 'AI usage and telemetry',
				href: '/docs/capabilities/ai-usage',
				description: 'Usage tables, runs, opt-in transcripts, and CLI reports.'
			},
			{
				label: 'Inference tuning',
				href: '/docs/capabilities/inference-tuning',
				description: 'Quality tiers, alias fallback chains, fusions, and hosted spend gates.'
			},
			{
				label: 'Learning agents',
				href: '/docs/capabilities/learning-agents',
				description: 'Human-approved persona reflection and directive review workflows.'
			},
			{
				label: 'AI and retrieval reference',
				href: '/docs/reference/ai-and-retrieval',
				description: 'Configuration, tracked client APIs, and retrieval seams.'
			}
		]
	},
	{
		slug: 'agent-integration',
		layer: 'core-platform',
		layerLabel: 'Core platform',
		navTitle: 'Agent integration',
		seoTitle: 'Built-in assistant, harness, agent permissions, WebMCP and MCP',
		heroHeading: 'ship a built-in assistant, background harness, and vetted external agent doors',
		lede: 'smrt gives you an in-app assistant (AssistantDock in smrt-chat), bounded background agent orchestration (smrt-harness), and external WebMCP/MCP/CLI connections—all bound by opt-in actions, user roles, workspace isolation, staged UI review, and human approvals.',
		readiness: [
			{
				status: 'Stable',
				summary:
					'Built-in in-app assistant (smrt-chat AssistantDock / FloatingAssistant / mountAssistantRoutes), scheduled agents (smrt-agents), role and tenant permissions (smrt-users, smrt-tenancy), allowlist REST (smrt-core), read-only dev MCP (smrt-dev-mcp), CLI (smrt-cli), and staged forms (smrt-ui, smrt-svelte).'
			},
			{
				status: 'Preview',
				summary:
					'Background job harness (smrt-harness), persona reflection (smrt-personas), AI spend gates (smrt-inference/gate), browser WebMCP (smrt-web, smrt-svelte), app server MCP (smrt-app-mcp), branded app CLI (smrt-app-cli), embedded MCP Apps (smrt-mcp-apps), and OpenAI adapter (smrt-mcp-openai with M8 host caveat).'
			},
			{
				status: 'Experimental',
				summary:
					'Revision-bound approval ledgers for server tools and outbound mail (smrt-approvals).'
			},
			{
				status: 'Internal',
				summary: 'MCP server conformance test rail (smrt-mcp-conformance-fixture).'
			}
		],
		problems: [
			{
				problem:
					'Worrying that an AI agent will call admin endpoints, leak another customer’s data, or act without user permission.',
				solution:
					'Every surface fails closed by default. @smrt({ mcp, api, cli }) opts into exact actions, smrt-users/smrt-tenancy enforce role permissions and row-level tenancy, and mounted MCP/assistant routes require a verified principal.'
			},
			{
				problem:
					'Having to build an in-app assistant UI, tool loop, and background worker harness from scratch.',
				solution:
					'smrt-chat ships AssistantDock, FloatingAssistant, and mountAssistantRoutes (agent id smrt-assistant), while smrt-harness (Preview) coordinates bounded headless and CLI/ACP worker turns.'
			},
			{
				problem:
					'Rewriting separate REST controllers, OpenAPI specs, CLI subcommands, MCP schemas, and browser tool handlers whenever a field changes.',
				solution:
					'One @smrt() model definition generates allowlisted REST, OpenAPI metadata, app MCP tools, branded CLI commands, and browser WebMCP definitions.'
			},
			{
				problem:
					'Letting an agent silently overwrite form fields or run sensitive actions with no human review or spend cap.',
				solution:
					'<Form webmcp> stages edits into <StagedControlReview> for human Apply/Clear/Undo, smrt-approvals (Experimental) holds sensitive server calls for sign-off, and smrt-inference/gate caps hosted AI spend.'
			}
		],
		boundaryPlanes: [
			{
				plane: '1. Dev plane',
				audience: 'Coding agents (Claude Code, Codex, IDE assistants) during development',
				packages: ['smrt-dev-mcp'],
				trustBoundary:
					'Read-only static manifest and code introspection, knowledge graph lookup, and scaffolding. Never boots live production write paths or mixes projects (runtime_project_mismatch).'
			},
			{
				plane: '2. Runtime server plane',
				audience: 'External MCP clients, automated workers, CLI operators, HTTP clients',
				packages: ['smrt-app-mcp', 'smrt-app-cli', 'smrt-core', 'smrt-mcp-apps', 'smrt-mcp-openai'],
				trustBoundary:
					'Principal- and tenant-bound. Requires explicit models allowlists, requiredScopes, and verified session/JWT principals (runtime.runAsPrincipal); URL tenant headers and bodies never grant identity.'
			},
			{
				plane: '3. Browser human-supervised plane',
				audience:
					'Browser-hosted agents (navigator.modelContext / document.modelContext) acting alongside a person',
				packages: ['smrt-web', 'smrt-svelte', 'smrt-ui'],
				trustBoundary:
					"Read-only by default (effects: ['read']). Synchronous document-global tool-name lock (#2613) prevents silent overrides; form mutations only stage proposals for explicit human Apply, Clear, or Undo via StagedControlReview."
			}
		],
		sections: [
			{
				title: 'Built-in in-app assistant & background agent harness',
				status: 'Preview',
				packages: ['smrt-chat', 'smrt-harness', 'smrt-agents', 'smrt-personas'],
				summary:
					'Ship a built-in conversational assistant inside your app shell alongside bounded background agent orchestration and reviewable persona learning.',
				points: [
					'@happyvertical/smrt-chat (Stable): AssistantDock, FloatingAssistant, and mountAssistantRoutes serve the built-in assistant (agent id smrt-assistant), seeing mounted DataSurfaceRegistry controls, streaming SSE turns (runAssistantTurn), and supporting AssistantConversationTools (@happyvertical/smrt-svelte/assistant-tools).',
					'@happyvertical/smrt-chat/headless (Stable): runHeadlessToolTurn executes one principal-bound tool loop requiring an explicit runAsUserId, tenantId, allowedTools list, and live operation RBAC checks.',
					'@happyvertical/smrt-harness (Preview): Node-only HarnessOrchestrator, HeadlessForeman, FixedWorkerForeman, and HarnessRegistry coordinate CLI and ACP workers over ExternalCodingAgentRuns, runHeadlessToolTurn, and runAgentTurn—checking outputs independently and publishing only after live authorize().',
					'@happyvertical/smrt-agents (Stable) and @happyvertical/smrt-personas (Preview): run scheduled tenant agents (executeAsPrincipal) and hold ReflectionRunner directive edits in DirectiveReviewQueue for human approval.'
				]
			},
			{
				title: 'Four-layer agent permissions, staged review & spend gates',
				status: 'Stable',
				packages: [
					'smrt-core',
					'smrt-users',
					'smrt-tenancy',
					'smrt-ui',
					'smrt-approvals',
					'smrt-inference'
				],
				summary:
					'Every agent—built-in or external—passes through explicit surface opt-ins, real principal and tenant boundaries, human review, and AI spend limits.',
				points: [
					'1. Opt-in surfaces & hidden fields (@happyvertical/smrt-core Stable): @smrt({ api, mcp, cli }) stays fail-closed unless opted in; @field({ sensitive: true, readonly: true, readPermission }) removes private fields from AI inputs, serialization, and filter clauses; ObjectRegistry.registerOverride narrows surfaces monotonically.',
					'2. Principal, role & workspace isolation (@happyvertical/smrt-users & @happyvertical/smrt-tenancy Stable): PermissionResolver, assertOperationPermission, non-login ServicePrincipalService bot accounts, and PostgreSQL RLS bind every read and write to an authenticated user and tenant.',
					'3. Browser staging & server approval holds (@happyvertical/smrt-ui Stable & @happyvertical/smrt-approvals Experimental): <Form webmcp> stages browser edits into <StagedControlReview> for human Apply/Clear/Undo, while ApprovalService / defineApprovalKind gates sensitive server MCP or outbound mail calls by revision hash.',
					'4. Hosted AI spend gates (@happyvertical/smrt-inference/gate Preview): registerHostedInferenceGate enforces kill switches, subscription entitlements, and per-tenant/per-user spend caps before hosted calls run.'
				]
			},
			{
				title: 'Browser WebMCP: four tool sources & collision lock',
				status: 'Preview',
				packages: ['smrt-web', 'smrt-svelte'],
				summary:
					'Four distinct browser tool sources compose onto document.modelContext under a synchronous document-global name lock (#2613).',
				points: [
					"1. Generated model tools: pass webMcpToolDefinitions into <Provider webmcp={{ definitions, basePath: '/api', effects: ['read'] }}> or call registerWebMcpTools(). Read-only by default; write/destructive effects require opt-in and hit authenticated REST endpoints.",
					'2. Mounted UI tools: enable <Provider webmcp={{ ui: { dataSurfaceRegistry } }}> to expose 6 fixed smrt_ui_* tools inspecting mounted Form and DataSurface registries without DOM scraping.',
					'3. Declared view intents (preferred for static UI actions): define module-scope intents with defineIntent() (@happyvertical/smrt-web/intents) and bind them with useViewIntent(intent, { identity }) so the scanner emits them into manifests.',
					'4. Bespoke component tools: useWebMcpTool(() => spec) for dynamic tools derived from fetched data.',
					'Synchronous document-global tool-name lock (#2613) in @happyvertical/smrt-web/webmcp-tool-names claims every tool name before registration and refuses collisions with tool name and owning source.'
				]
			},
			{
				title: 'Form actions & human-in-the-loop staging',
				status: 'Stable',
				packages: ['smrt-svelte', 'smrt-ui'],
				summary:
					'Keep progressive SvelteKit forms and WebMCP agent staging cleanly separated across smrt-ui/forms and smrt-svelte/forms.',
				points: [
					'@happyvertical/smrt-ui/forms exports the domain-agnostic, Provider-free plain <Form> wrapper for lightweight screens alongside ControlInteractionRegistry and <StagedControlReview>.',
					'@happyvertical/smrt-svelte/forms exports the Provider-backed <Form> and <FormScope> surfaces plus useListSurface, useLinkSurface, and useStepSurface.',
					'<Form enhance> forwards SvelteKit progressive enhancement ($app/forms) and works with or without JavaScript or WebMCP.',
					"<Form webmcp> registers one <formId>_stage_changes tool whose calls carry source: 'agent' and stage changes for human Apply, Clear, or Undo in <StagedControlReview>—agent input cannot assert confirmation."
				]
			},
			{
				title: 'ChatGPT & OpenAI integration',
				status: 'Preview',
				packages: ['smrt-mcp-openai', 'smrt-mcp-apps', 'smrt-inference', 'smrt-app-shell'],
				summary:
					'Embedded MCP view bridges and optional OpenAI extension adapters compose over smrt-app-mcp and smrt-mcp-apps without inventing a separate auth policy.',
				points: [
					'@happyvertical/smrt-mcp-apps provides browser view-side McpAppBridge pinning protocol 2026-01-26 (distinct from server MCP 2026-07-28) with strict parent-origin pinning, HTTPS/loopback enforcement, and bounded host messaging (ui/open-link, ui/message, ui/update-model-context).',
					'@happyvertical/smrt-mcp-openai adds server adapters (withOpenAiEntrypoints, bindOpenAiSettings, openAiDisplayMetadata, openAiOnboardingDeclaration, resolveOpenAiNavigationTarget) and ./client helpers (observeOpenAiNavigation, createOpenAiAppLink, updateOpenAiModelContext, sendOpenAiMessage, withOpenAiMentionSearch, resolveOpenAiMentionSelection).',
					'createChatGPTModel and createChatGPTPlanConnection (@happyvertical/smrt-inference/server) pair with ConnectAi / mountConnectAiRoutes for local OSS Sign in with ChatGPT connections.'
				]
			},
			{
				title: 'Branded & developer CLI',
				status: 'Stable',
				packages: ['smrt-cli', 'smrt-app-cli'],
				summary:
					'Separate framework developer commands from branded end-user application CLIs and stdio MCP bridges.',
				points: [
					'@happyvertical/smrt-cli (Stable): framework smrt commands for migrations (db:migrate, db:status --parity, doctor --db), AI reports (ai:usage, ai:compare, ai:transcript, prompts:history, doctor --ai), and scaffolding (kitchen, cookbook, workbench).',
					'@happyvertical/smrt-app-cli (Preview): branded app CLI generated from @smrt({ cli }) via createAppCli() or zero-wrapper smrt-app binary driven by non-secret SMRT_APP_* variables (SMRT_APP_NAME, SMRT_APP_ENV_PREFIX, SMRT_APP_CONFIG_DIR, SMRT_APP_DEFAULT_SERVER_URL), supporting device-code auth, HTTPS/loopback checks, and --stdio-mcp.'
				]
			},
			{
				title: 'Server MCP & read-only Dev MCP',
				status: 'Preview',
				packages: ['smrt-app-mcp', 'smrt-dev-mcp', 'smrt-core'],
				summary:
					'Runtime app MCP serves authenticated tenant-scoped tools over Streamable HTTP, while Dev MCP gives coding agents read-only workspace insight.',
				points: [
					'@happyvertical/smrt-app-mcp (Preview): createMcpAppServer() and mountMcpAppRoute({ runtime, models, requiredScopes, effects }) expose stateless Streamable HTTP MCP targeting protocol 2026-07-28, enforcing principalFromSessionLocals and runtime.runAsPrincipal.',
					'@happyvertical/smrt-mcp-conformance-fixture (Internal): private CI conformance fixture verifying MCPGenerator output against the pinned official MCP server conformance suite.',
					'@happyvertical/smrt-dev-mcp (Stable): exposes 22 read-only tools from tool-catalog.ts (note packages/smrt-dev-mcp/README.md still lags at 21) and ships as an Agent Plugins 1.0.0 bundle (plugin.json, mcp.json, skills/smrt-code-review/SKILL.md) alongside .agents/plugins/, .claude-plugin/, and plugins/smrt-kitchen.'
				]
			},
			{
				title: 'Allowlist-driven REST API',
				status: 'Stable',
				packages: ['smrt-core'],
				summary:
					'Model allowlists generate least-privilege REST routes, Swagger/OpenAPI metadata, and typed browser clients from the same authorization rules as MCP and WebMCP.',
				points: [
					"@smrt({ api: { include: ['list', 'get', 'create'] } }) generates REST handlers (@happyvertical/smrt-core/generators/rest) and OpenAPI specs (./generators/swagger).",
					'Default-deny enforcement strips excluded actions and hidden fields across route-authz, request-principal, and tenant-gate.'
				]
			}
		],
		example: {
			title: 'Mounting authenticated app MCP and human-staged WebMCP forms',
			summary:
				'Expose allowlisted runtime MCP routes on the server while keeping browser mutations staged for human review.',
			filename: 'src/routes/api/mcp/+server.ts',
			lang: 'typescript',
			code: `import { mountMcpAppRoute } from '@happyvertical/smrt-app-mcp/sveltekit';
import { runtime } from '$lib/server/runtime';
import { ProjectBrief } from '$lib/models/ProjectBrief';

export const POST = mountMcpAppRoute({
  runtime,
  models: [ProjectBrief],
  requiredScopes: ['briefs:read'],
  effects: ['read']
});

// In Svelte browser UI (@happyvertical/smrt-svelte/forms + @happyvertical/smrt-ui/forms):
// <Form webmcp id="brief-form" enhance>
//   ...fields...
//   <StagedControlReview /> <!-- human clicks Apply, Clear, or Undo -->
// </Form>`
		},
		caveats: [
			{
				variant: 'warning',
				title: 'OpenAI MCP host compatibility remains open (M8)',
				body: 'No actual OpenAI host compatibility is claimed for @happyvertical/smrt-mcp-openai. Actual host acceptance remains open for M8; tests currently run against a synthetic host suite over loopback sockets, and files/forms remain planned M6 children.'
			},
			{
				variant: 'note',
				title: 'createChatGPTModel is local OSS preview only',
				body: 'Sign in with ChatGPT inference connections (createChatGPTModel / createChatGPTPlanConnection) are supported strictly as a preview for local OSS desktop and app-shell usage—never as a production server default or multi-tenant fallback.'
			},
			{
				variant: 'note',
				title: 'Dev MCP tool catalog count vs README',
				body: '@happyvertical/smrt-dev-mcp serves 22 read-only tools directly from tool-catalog.ts; its README prose currently lags at 21.'
			}
		],
		packageInventory: [
			{
				name: '@happyvertical/smrt-chat',
				slug: 'smrt-chat',
				href: packageRefHref('smrt-chat'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Built-in AssistantDock, FloatingAssistant, mountAssistantRoutes (smrt-assistant), ./headless, and ./assistant-conversations'
			},
			{
				name: '@happyvertical/smrt-agents',
				slug: 'smrt-agents',
				href: packageRefHref('smrt-agents'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Scheduled agents, executeAsPrincipal, PrincipalRun, and ExternalCodingAgentRuns'
			},
			{
				name: '@happyvertical/smrt-users',
				slug: 'smrt-users',
				href: packageRefHref('smrt-users'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'PermissionResolver, assertOperationPermission, ServicePrincipalService, and PostgreSQL RLS'
			},
			{
				name: '@happyvertical/smrt-tenancy',
				slug: 'smrt-tenancy',
				href: packageRefHref('smrt-tenancy'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'TenantScoped row isolation, @tenantId(), and AsyncLocalStorage tenant context'
			},
			{
				name: '@happyvertical/smrt-core',
				slug: 'smrt-core',
				href: packageRefHref('smrt-core'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Allowlist REST (generators/rest), OpenAPI (generators/swagger), MCP synthesis, @field policies, and registerOverride'
			},
			{
				name: '@happyvertical/smrt-dev-mcp',
				slug: 'smrt-dev-mcp',
				href: packageRefHref('smrt-dev-mcp'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: '22 read-only developer tools in tool-catalog.ts and Agent Plugins 1.0.0 bundle (.agents/plugins/, .claude-plugin/)'
			},
			{
				name: '@happyvertical/smrt-cli',
				slug: 'smrt-cli',
				href: packageRefHref('smrt-cli'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Developer CLI (db:*, ai:*, doctor, kitchen, workbench)'
			},
			{
				name: '@happyvertical/smrt-ui',
				slug: 'smrt-ui',
				href: packageRefHref('smrt-ui'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Provider-free plain <Form> (./forms), ControlInteractionRegistry, and <StagedControlReview>'
			},
			{
				name: '@happyvertical/smrt-svelte',
				slug: 'smrt-svelte',
				href: packageRefHref('smrt-svelte'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Provider-backed <Form enhance> / <Form webmcp>, <FormScope>, AssistantConversationTools, 6 smrt_ui_* tools, useViewIntent, useWebMcpTool'
			},
			{
				name: '@happyvertical/smrt-harness',
				slug: 'smrt-harness',
				href: packageRefHref('smrt-harness'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Node-only HarnessOrchestrator, HeadlessForeman, CLI/ACP worker orchestration, and authorize() publish gate'
			},
			{
				name: '@happyvertical/smrt-personas',
				slug: 'smrt-personas',
				href: packageRefHref('smrt-personas'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'AgentPersona, ReflectionRunner, and human-approved DirectiveReviewQueue'
			},
			{
				name: '@happyvertical/smrt-inference',
				slug: 'smrt-inference',
				href: packageRefHref('smrt-inference'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: './gate kill switches and per-tenant/per-user hosted spend limits alongside tier routing'
			},
			{
				name: '@happyvertical/smrt-web',
				slug: 'smrt-web',
				href: packageRefHref('smrt-web'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'webMcpToolDefinitions, defineIntent(), and #2613 synchronous tool-name lock (webmcp-tool-names)'
			},
			{
				name: '@happyvertical/smrt-app-cli',
				slug: 'smrt-app-cli',
				href: packageRefHref('smrt-app-cli'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Branded <app> CLI, smrt-app binary (SMRT_APP_*), and --stdio-mcp bridge'
			},
			{
				name: '@happyvertical/smrt-app-mcp',
				slug: 'smrt-app-mcp',
				href: packageRefHref('smrt-app-mcp'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'createMcpAppServer, mountMcpAppRoute (2026-07-28), principalFromSessionLocals, runtime.runAsPrincipal'
			},
			{
				name: '@happyvertical/smrt-mcp-apps',
				slug: 'smrt-mcp-apps',
				href: packageRefHref('smrt-mcp-apps'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Browser view-side McpAppBridge (protocol 2026-01-26)'
			},
			{
				name: '@happyvertical/smrt-mcp-openai',
				slug: 'smrt-mcp-openai',
				href: packageRefHref('smrt-mcp-openai'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Optional OpenAI navigation, settings, context, and mention adapters (M8 host acceptance open)'
			},
			{
				name: '@happyvertical/smrt-approvals',
				slug: 'smrt-approvals',
				href: packageRefHref('smrt-approvals'),
				provenance: 'Core & upstream',
				status: 'Experimental',
				role: 'ApprovalService, defineApprovalKind, createApprovalMailSendGate, and createApprovalMcpGate'
			},
			{
				name: '@happyvertical/smrt-mcp-conformance-fixture',
				slug: 'smrt-mcp-conformance-fixture',
				provenance: 'Core & upstream',
				status: 'Internal',
				role: 'Private CI conformance gate for MCP protocol 2026-07-28'
			}
		],
		relatedDocs: [
			{
				label: 'Agents overview',
				href: '/docs/framework/agents',
				description: 'How agents connect across dev, server, and browser boundaries.'
			},
			{
				label: 'Application MCP',
				href: '/docs/tooling/app-mcp',
				description: 'Mounting authenticated Streamable HTTP MCP endpoints with principal checks.'
			},
			{
				label: 'Development MCP',
				href: '/docs/tooling/dev-mcp',
				description: 'Read-only workspace and package inspection for coding agents.'
			},
			{
				label: 'WebMCP integration',
				href: '/docs/capabilities/webmcp',
				description: 'Composing generated, UI, intent, and bespoke browser tools safely.'
			},
			{
				label: 'Agent-assisted forms',
				href: '/docs/capabilities/agent-assisted-forms',
				description: 'Staged form proposals and human confirmation in StagedControlReview.'
			}
		]
	},
	{
		slug: 'workflows-approvals',
		layer: 'capability-platform',
		layerLabel: 'Capability & platform',
		navTitle: 'Workflows, jobs, webhooks & approvals',
		seoTitle: 'Workflows, background jobs, webhooks and approvals',
		heroHeading: 'durable background execution with checkpoints, retries, and human gates',
		lede: 'Run scheduled jobs, multi-step AI workflows with schema repair, outbound signed webhooks, and agent work orchestration on top of durable database queues—while keeping experimental approval ledgers and ingestion pipelines explicitly badged until their contracts freeze.',
		readiness: [
			{
				status: 'Stable',
				summary:
					'Durable background jobs and forge deliveries (smrt-jobs) and agent scheduling and admin panels (smrt-agents).'
			},
			{
				status: 'Preview',
				summary:
					'Checkpointed AI workflows (smrt-workflows), layered playbooks (smrt-playbooks), signed outbound webhooks (smrt-webhooks), and scoped orchestration (smrt-harness in latest upstream release).'
			},
			{
				status: 'Experimental',
				summary:
					'Revision-bound approval ledgers (smrt-approvals), intake receipts (smrt-ingestion), polls and reactions (smrt-reactions), and attention projections (smrt-attention in latest upstream release).'
			}
		],
		problems: [
			{
				problem:
					'Fire-and-forget async scripts that lose state mid-run or duplicate webhook deliveries.',
				solution:
					'TaskRunner persists schedules and bounded exponential retries while ForgeDeliveryCollection enforces idempotent (tenantId, provider, deliveryId) handling.'
			},
			{
				problem:
					'AI pipelines that fail permanently on one malformed JSON response instead of repairing within a step budget.',
				solution:
					'@happyvertical/smrt-workflows checkpoints steps onto _smrt_ai_runs and _smrt_ai_run_checkpoints with bounded repairRetries and resumable budget stops.'
			},
			{
				problem:
					'Promoting incomplete approval or ingestion primitives as production-ready without warning teams.',
				solution:
					'smrt-approvals, smrt-ingestion, smrt-reactions, and smrt-attention always carry explicit Experimental badges and adapter limits.'
			}
		],
		sections: [
			{
				title: 'Durable background jobs & forge projections',
				status: 'Stable',
				packages: ['smrt-jobs'],
				summary:
					'Schedule recurring work and process webhooks reliably through database-backed queues with dead-letter replay.',
				points: [
					'TaskRunner executes scheduled and queued tasks with bounded exponential retries and dead-letter recovery.',
					'ForgeDeliveryCollection and ForgeProjectionRuntime provide idempotent webhook inbox handling keyed by (tenantId, provider, deliveryId).'
				]
			},
			{
				title: 'Checkpointed AI workflows & playbooks',
				status: 'Preview',
				packages: ['smrt-workflows', 'smrt-playbooks'],
				summary:
					'Chain ordered prompt steps through resolvePrompt and tracked AI runs with automatic schema repair and resumable holds.',
				points: [
					'@happyvertical/smrt-workflows writes runs, events, and checkpoints into smrt-core tables (_smrt_ai_runs, _smrt_ai_run_checkpoints) with configurable repairRetries.',
					'Host check callbacks can reject output, request a retry, pause for human approval, or resume cleanly from a budget stop.',
					'@happyvertical/smrt-playbooks layers reusable operational playbooks and plan resolution.'
				]
			},
			{
				title: 'Agent lifecycle & scoped work orchestration',
				status: 'Stable',
				packages: ['smrt-agents', 'smrt-harness'],
				summary:
					'Discover, dispatch, and administer application agents alongside headless orchestration harnesses.',
				points: [
					'@happyvertical/smrt-agents (Stable) manages agent discovery, scheduling, dispatch, and Svelte admin screens (AgentAdminPanel, AgentAdminTabs, AgentSettingsShell).',
					'@happyvertical/smrt-harness (Preview, latest upstream release) adds scoped job orchestration, headless foreman execution, CLI workers, and validation.'
				]
			},
			{
				title: 'Signed outbound webhooks',
				status: 'Preview',
				packages: ['smrt-webhooks'],
				summary:
					'Deliver tenant-scoped create, update, delete, and custom events to HTTPS endpoints with HMAC signatures and durable retries.',
				points: [
					'WebhookDispatcher, WebhookChangeFeed, and WebhookAdminService publish signed payloads backed by smrt-jobs retries.',
					'Note: @happyvertical/smrt-events models hierarchical calendar and schedule events under Operations modules rather than acting as an internal pubsub bus.'
				]
			},
			{
				title: 'Experimental human gates, intake & participation',
				status: 'Experimental',
				packages: ['smrt-approvals', 'smrt-ingestion', 'smrt-reactions', 'smrt-attention'],
				summary:
					'Exploratory human-gate, intake, reaction, and attention primitives whose schemas and adapter support remain under active iteration.',
				points: [
					'@happyvertical/smrt-approvals (Experimental): ApprovalRequest, append-only ApprovalEvent ledger, and ApprovalPolicy quorum/expiry—single-use revision-bound gates, not a workflow engine.',
					'@happyvertical/smrt-ingestion (Experimental): durable intake receipts, evidence revisions, and cursor-paged IngestionService (/server) for SQLite and PostgreSQL with generated REST, CLI, and MCP disabled.',
					'@happyvertical/smrt-reactions (Experimental): Reaction, Poll, PollVote, and ParticipationRuntime (/server) supporting SQLite and PostgreSQL only (DuckDB and PGlite explicitly refused).',
					'@happyvertical/smrt-attention (Experimental, latest upstream release): tenant- and recipient-scoped attention projection and Svelte components.'
				]
			}
		],
		example: {
			title: 'Checkpointed workflow step with schema repair',
			summary:
				'Register a versioned workflow definition with a strict JSON Schema validator and repair variables, then start an owner run.',
			filename: 'src/workflows/triage-intake.ts',
			lang: 'typescript',
			code: `import { createTrackedAiClient } from '@happyvertical/smrt-core';
import type { SmrtJobCollection } from '@happyvertical/smrt-jobs';
import { definePrompt } from '@happyvertical/smrt-prompts';
import { createWorkflowRunJobs, type WorkflowDefinition } from '@happyvertical/smrt-workflows';
import type { DatabaseInterface } from '@happyvertical/sql';

export const classifyIntake = definePrompt({
  key: 'intake.classify',
  template:
    'Classify this intake request as JSON matching {{schema}}:\\n{{input}}\\nPrevious output: {{repairOutput}}\\nValidation errors: {{repairErrors}}',
  ai: { profile: 'cheap' }
});

const triageDefinition: WorkflowDefinition = {
  key: 'triage-intake',
  version: '1',
  steps: [
    {
      name: 'classify',
      promptKey: classifyIntake.key,
      schema: {
        type: 'object',
        properties: { category: { type: 'string' } },
        required: ['category'],
        additionalProperties: false
      }
    }
  ]
};

export function registerTriageWorkflow(db: DatabaseInterface, jobs: SmrtJobCollection) {
  return createWorkflowRunJobs<{ payload: string }>({
    db,
    jobs,
    definition: triageDefinition,
    configure: (owner) => ({
      ai: createTrackedAiClient({ db, tenantId: owner.tenantId }),
      validate: (_schema, output) => {
        if (typeof output !== 'object' || output === null || Array.isArray(output)) {
          return ['Expected JSON object'];
        }
        const record = output as Record<string, unknown>;
        const extra = Object.keys(record).filter((k) => k !== 'category');
        if (extra.length > 0) return [\`Unexpected fields: \${extra.join(', ')}\`];
        return typeof record.category === 'string' && record.category.length > 0
          ? []
          : ['category must be a non-empty string'];
      }
    })
  });
}

// Start a run with schema-repair attempts budgeted on the run:
// await kit.forOwner(ownerId, tenantId).start({ key: reqId, input: { payload }, budget: { repairRetries: 2 } });`
		},
		caveats: [
			{
				variant: 'warning',
				title: 'Experimental readiness boundaries',
				body: 'smrt-approvals, smrt-ingestion, smrt-reactions, and smrt-attention are Experimental. smrt-approvals implements single-use revision-bound gates (not a general workflow engine), smrt-ingestion disables generated REST/CLI/MCP, and smrt-reactions supports SQLite and PostgreSQL only (refusing DuckDB and PGlite).'
			}
		],
		packageInventory: [
			{
				name: '@happyvertical/smrt-jobs',
				slug: 'smrt-jobs',
				href: packageRefHref('smrt-jobs'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'TaskRunner, schedules, exponential retries, dead-letter replay, ForgeDeliveryCollection'
			},
			{
				name: '@happyvertical/smrt-agents',
				slug: 'smrt-agents',
				href: packageRefHref('smrt-agents'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Agent discovery, scheduling, dispatch, and AgentAdminPanel / AgentSettingsShell UI'
			},
			{
				name: '@happyvertical/smrt-workflows',
				slug: 'smrt-workflows',
				href: packageRefHref('smrt-workflows'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Ordered AI prompt steps on _smrt_ai_runs with checkpoints, repairRetries, and approval holds'
			},
			{
				name: '@happyvertical/smrt-playbooks',
				slug: 'smrt-playbooks',
				href: packageRefHref('smrt-playbooks'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Layered playbook registry and plan resolution'
			},
			{
				name: '@happyvertical/smrt-webhooks',
				slug: 'smrt-webhooks',
				href: packageRefHref('smrt-webhooks'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'WebhookDispatcher, WebhookChangeFeed, and HMAC-signed outbound HTTPS delivery'
			},
			{
				name: '@happyvertical/smrt-harness',
				slug: 'smrt-harness',
				provenance: 'Latest upstream release',
				status: 'Preview',
				role: 'Scoped job orchestration, headless foreman, CLI workers, and validation'
			},
			{
				name: '@happyvertical/smrt-approvals',
				slug: 'smrt-approvals',
				href: packageRefHref('smrt-approvals'),
				provenance: 'Core & upstream',
				status: 'Experimental',
				role: 'ApprovalRequest, append-only ApprovalEvent ledger, and quorum ApprovalPolicy'
			},
			{
				name: '@happyvertical/smrt-ingestion',
				slug: 'smrt-ingestion',
				href: packageRefHref('smrt-ingestion'),
				provenance: 'Core & upstream',
				status: 'Experimental',
				role: 'Durable intake receipts, evidence revisions, and cursor-paged IngestionService'
			},
			{
				name: '@happyvertical/smrt-reactions',
				slug: 'smrt-reactions',
				href: packageRefHref('smrt-reactions'),
				provenance: 'Core & upstream',
				status: 'Experimental',
				role: 'Reaction, Poll, PollVote, and ParticipationRuntime (SQLite/PostgreSQL only)'
			},
			{
				name: '@happyvertical/smrt-attention',
				slug: 'smrt-attention',
				provenance: 'Latest upstream release',
				status: 'Experimental',
				role: 'Tenant- and recipient-scoped attention projection and Svelte components'
			}
		],
		relatedDocs: [
			{
				label: 'Ingestion capability',
				href: '/docs/capabilities/ingestion',
				description: 'Intake receipts, evidence revisions, and cursor-paged inbox reads.'
			},
			{
				label: 'Agents overview',
				href: '/docs/framework/agents',
				description: 'Agent architecture, scheduling, and boundary rules.'
			},
			{
				label: 'Collection reads',
				href: '/docs/capabilities/collection-reads',
				description: 'Querying durable collections safely with pagination and tenant filters.'
			}
		]
	},
	{
		slug: 'content-comms',
		layer: 'capability-platform',
		layerLabel: 'Capability & platform',
		navTitle: 'Content, media & comms',
		seoTitle: 'Content, media, chat and communications',
		heroHeading: 'versioned content, media pipelines, and multi-channel messaging on one graph',
		lede: 'Optional composable packages for publishing, digital assets, video and voice production, chat rooms, multi-channel messaging, identity profiles, knowledge facts, and localization—sharing your app’s tenant isolation, assets, and agent tools instead of running separate content microservices.',
		readiness: [
			{
				status: 'Stable',
				summary:
					'smrt-content, smrt-assets, smrt-images, smrt-video, smrt-voice, smrt-messages, smrt-chat, smrt-social, smrt-sites, smrt-properties, smrt-facts, smrt-tags, smrt-profiles, smrt-ads, and smrt-analytics.'
			},
			{
				status: 'Preview',
				summary:
					'Local image variants (smrt-assets-local), Ergot asset adapter (smrt-assets-ergot), record comments (smrt-comments), and localization (smrt-languages).'
			}
		],
		problems: [
			{
				problem:
					'Stitching together disconnected CMS, DAM, chat thread, and localization databases that lack shared tenant permissions.',
				solution:
					'Every module stores tenant-scoped SmrtObject records in the same database and links across packages via @crossPackageRef.'
			},
			{
				problem:
					'Losing asset lineage or citation provenance across AI-generated summaries, images, and videos.',
				solution:
					'smrt-assets tracks asset versions and lineage, smrt-content keeps mirrors and citations, and smrt-facts preserves provenance and confidence.'
			}
		],
		sections: [
			{
				title: 'Documents, knowledge facts & taxonomy',
				status: 'Stable',
				packages: ['smrt-content', 'smrt-facts', 'smrt-tags', 'smrt-languages'],
				summary:
					'Publish versioned documents, track provenance-linked facts, organize hierarchical tags, and manage translations.',
				points: [
					'@happyvertical/smrt-content (Stable): versioned content, documents, mirrors, thumbnails, and citations.',
					'@happyvertical/smrt-facts (Stable): provenance-linked knowledge facts with confidence scores and evolution history.',
					'@happyvertical/smrt-tags (Stable) and @happyvertical/smrt-languages (Preview): hierarchical tags/aliases plus language strings, overrides, and translation jobs.'
				]
			},
			{
				title: 'Assets, images, video & voice',
				status: 'Stable',
				packages: [
					'smrt-assets',
					'smrt-assets-local',
					'smrt-assets-ergot',
					'smrt-images',
					'smrt-video',
					'smrt-voice'
				],
				summary:
					'Unify provider-neutral digital assets with image editing, video production workflows, and voice synthesis.',
				points: [
					'@happyvertical/smrt-assets (Stable): provider-neutral asset identity, versions, metadata, and lineage.',
					'@happyvertical/smrt-assets-local (Preview) and @happyvertical/smrt-assets-ergot (Preview): deterministic local image variants and Ergot storage integration.',
					'@happyvertical/smrt-images, @happyvertical/smrt-video, and @happyvertical/smrt-voice (Stable): image search/editing, video scenes/performers/workflows, and voice profiles, synthesis, cloning, and word timing.'
				]
			},
			{
				title: 'Chat, messaging, comments & social',
				status: 'Stable',
				packages: ['smrt-chat', 'smrt-messages', 'smrt-comments', 'smrt-social', 'smrt-profiles'],
				summary:
					'Combine real-time rooms and agent conversations with multi-channel messages, record comments, social publishing, and identity profiles.',
				points: [
					'@happyvertical/smrt-chat (Stable): rooms, DMs, threads, sessions, and agent conversations composed on smrt-ui chat primitives.',
					'@happyvertical/smrt-messages (Stable): provider-neutral multi-channel messages and encrypted credential bindings.',
					'@happyvertical/smrt-comments (Preview), @happyvertical/smrt-social (Stable), and @happyvertical/smrt-profiles (Stable): record comments with mention hooks, OAuth social scheduling, and identity profiles.'
				]
			},
			{
				title: 'Sites, digital properties, ads & analytics',
				status: 'Stable',
				packages: ['smrt-sites', 'smrt-properties', 'smrt-ads', 'smrt-analytics'],
				summary:
					'Manage digital properties, site agent bindings, variation-tested ad placements, and analytics streams.',
				points: [
					'@happyvertical/smrt-sites and @happyvertical/smrt-properties (Stable): site lifecycle, agent bindings, and property/ad-zone hierarchies.',
					'@happyvertical/smrt-ads and @happyvertical/smrt-analytics (Stable): ad selection, variation testing, immutable delivery events, and analytics reports.'
				]
			}
		],
		example: {
			title: 'Composing content with provenance-linked assets',
			summary:
				'Link articles, assets, and knowledge facts across packages with standard @crossPackageRef fields.',
			filename: 'src/models/EditorialBrief.ts',
			lang: 'typescript',
			code: `import { SmrtObject, smrt, crossPackageRef } from '@happyvertical/smrt-core';

@smrt({ api: { include: ['list', 'get', 'create'] } })
export class EditorialBrief extends SmrtObject {
  headline = '';

  @crossPackageRef('@happyvertical/smrt-content:Content')
  articleId = '';

  @crossPackageRef('@happyvertical/smrt-assets:Asset')
  heroAssetId = '';

  @crossPackageRef('@happyvertical/smrt-profiles:Profile')
  authorProfileId = '';
}`
		},
		caveats: [
			{
				variant: 'note',
				title: 'Optional modules & companion SDK drivers',
				body: 'Content and communications packages are optional recipes composed via @crossPackageRef—none are mandatory dependencies of smrt-core. Lower-level transport drivers (email, SMS, filesystem, and storage adapters) live in the companion @happyvertical/sdk.'
			}
		],
		packageInventory: [
			{
				name: '@happyvertical/smrt-content',
				slug: 'smrt-content',
				href: packageRefHref('smrt-content'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Versioned content, documents, mirrors, thumbnails, and citations'
			},
			{
				name: '@happyvertical/smrt-assets',
				slug: 'smrt-assets',
				href: packageRefHref('smrt-assets'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Provider-neutral asset identity, versions, metadata, and lineage'
			},
			{
				name: '@happyvertical/smrt-assets-local',
				slug: 'smrt-assets-local',
				href: packageRefHref('smrt-assets-local'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Deterministic local image variant generation and caching'
			},
			{
				name: '@happyvertical/smrt-assets-ergot',
				slug: 'smrt-assets-ergot',
				href: packageRefHref('smrt-assets-ergot'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Ergot asset storage adapter'
			},
			{
				name: '@happyvertical/smrt-images',
				slug: 'smrt-images',
				href: packageRefHref('smrt-images'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Image search, transforms, and derivative tracking'
			},
			{
				name: '@happyvertical/smrt-video',
				slug: 'smrt-video',
				href: packageRefHref('smrt-video'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Video scenes, performers, and production workflows'
			},
			{
				name: '@happyvertical/smrt-voice',
				slug: 'smrt-voice',
				href: packageRefHref('smrt-voice'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Voice profiles, synthesis, cloning, and word timing'
			},
			{
				name: '@happyvertical/smrt-chat',
				slug: 'smrt-chat',
				href: packageRefHref('smrt-chat'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Chat rooms, DMs, threads, sessions, and agent conversations'
			},
			{
				name: '@happyvertical/smrt-messages',
				slug: 'smrt-messages',
				href: packageRefHref('smrt-messages'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Multi-channel messages and provider credential bindings'
			},
			{
				name: '@happyvertical/smrt-comments',
				slug: 'smrt-comments',
				href: packageRefHref('smrt-comments'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Record comments and mention hooks'
			},
			{
				name: '@happyvertical/smrt-social',
				slug: 'smrt-social',
				href: packageRefHref('smrt-social'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Social OAuth publishing and post scheduling'
			},
			{
				name: '@happyvertical/smrt-profiles',
				slug: 'smrt-profiles',
				href: packageRefHref('smrt-profiles'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Identity profiles and auth bindings'
			},
			{
				name: '@happyvertical/smrt-facts',
				slug: 'smrt-facts',
				href: packageRefHref('smrt-facts'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Provenance-linked knowledge facts with confidence and evolution'
			},
			{
				name: '@happyvertical/smrt-tags',
				slug: 'smrt-tags',
				href: packageRefHref('smrt-tags'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Hierarchical tags and aliases'
			},
			{
				name: '@happyvertical/smrt-languages',
				slug: 'smrt-languages',
				href: packageRefHref('smrt-languages'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Language strings, overrides, and translation jobs'
			},
			{
				name: '@happyvertical/smrt-sites',
				slug: 'smrt-sites',
				href: packageRefHref('smrt-sites'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Site lifecycle and agent bindings'
			},
			{
				name: '@happyvertical/smrt-properties',
				slug: 'smrt-properties',
				href: packageRefHref('smrt-properties'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Digital property and ad-zone hierarchies'
			},
			{
				name: '@happyvertical/smrt-ads',
				slug: 'smrt-ads',
				href: packageRefHref('smrt-ads'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Ad selection, variation testing, and immutable delivery events'
			},
			{
				name: '@happyvertical/smrt-analytics',
				slug: 'smrt-analytics',
				href: packageRefHref('smrt-analytics'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Analytics streams and reports'
			}
		],
		relatedDocs: [
			{
				label: 'Companion SDK',
				href: '/docs/reference/have-sdk',
				description: 'Lower-level email, SMS, filesystem, and AI drivers in @happyvertical/sdk.'
			},
			{
				label: 'Profile relationships',
				href: '/docs/reference/profile-relationships',
				description: 'Connecting identity profiles cleanly across content and chat packages.'
			},
			{
				label: 'Semantic search guide',
				href: '/docs/guides/semantic-search',
				description: 'Indexing content and knowledge records for retrieval.'
			}
		]
	},
	{
		slug: 'operations-modules',
		layer: 'capability-platform',
		layerLabel: 'Capability & platform',
		navTitle: 'Operations modules',
		seoTitle: 'Operations modules: commerce, work, finance and inventory',
		heroHeading: 'optional domain models you can extend, instead of rewriting standard records',
		lede: 'Turn on typed models and Svelte screens for commerce, accounting, projects, bookings, support, inventory, or manufacturing only when your app needs them. Every module uses integer minor-unit money, @crossPackageRef boundaries, and the same @smrt() surfaces as your custom classes.',
		readiness: [
			{
				status: 'Stable',
				summary: 'smrt-commerce, smrt-products, smrt-ledgers, smrt-events, and smrt-places.'
			},
			{
				status: 'Preview',
				summary:
					'smrt-sales, smrt-subscriptions, smrt-expenses, smrt-bookings, smrt-projects, smrt-support, smrt-timesheets, smrt-human-resources, smrt-education, smrt-inventory, smrt-manufacturing, smrt-marketing, smrt-reports, and smrt-spreadsheets.'
			},
			{
				status: 'Experimental',
				summary: 'smrt-budgets and smrt-roadmaps (latest upstream release).'
			}
		],
		problems: [
			{
				problem: 'Treating optional modules like a mandatory 41-screen SaaS monolith.',
				solution:
					'Each module is an opt-in recipe you install and extend via @crossPackageRef only when your application calls for it.'
			},
			{
				problem:
					'Floating-point currency rounding bugs across invoices, ledgers, expenses, and subscriptions.',
				solution:
					'Monetary fields use integer minor units (= 0 defaults) across commerce, accounting, expenses, and subscription entitlements.'
			},
			{
				problem: 'Advertising deprecated shims or stub-only packages alongside production models.',
				solution:
					'Deprecated smrt-affiliates and stub-only smrt-gnode are excluded from active showcase cards with explicit migration notes.'
			}
		],
		sections: [
			{
				title: 'Commerce, sales, subscriptions & finance',
				status: 'Stable',
				packages: [
					'smrt-commerce',
					'smrt-products',
					'smrt-ledgers',
					'smrt-sales',
					'smrt-subscriptions',
					'smrt-expenses',
					'smrt-marketing',
					'smrt-budgets'
				],
				summary:
					'Handle customers, invoices, double-entry ledgers, CRM pipelines, subscription entitlements, reviewed expenses, and revision-bound budgets.',
				points: [
					'Stable core commerce: @happyvertical/smrt-commerce (customers, vendors, contracts, invoices, fulfillment), @happyvertical/smrt-products (product catalog), and @happyvertical/smrt-ledgers (double-entry accounting).',
					'Preview commercial workflows: @happyvertical/smrt-sales (agreements, CRM, referrals, commissions), @happyvertical/smrt-subscriptions (plans, entitlements, usage, hosted AI spend policies), @happyvertical/smrt-expenses (reviewed expenses and receipt deduplication), and @happyvertical/smrt-marketing (campaigns and evidence).',
					'Experimental spend control: @happyvertical/smrt-budgets (latest upstream release) adds revision-bound planned budgets with a deny-by-default maySpend check for agents.'
				]
			},
			{
				title: 'Work delivery, support, people, bookings & learning',
				status: 'Preview',
				packages: [
					'smrt-projects',
					'smrt-support',
					'smrt-timesheets',
					'smrt-human-resources',
					'smrt-bookings',
					'smrt-education',
					'smrt-roadmaps'
				],
				summary:
					'Coordinate projects, SLA support cases, billable time, qualifications, bookings, courses, and sign-off roadmaps.',
				points: [
					'Work & support: @happyvertical/smrt-projects, @happyvertical/smrt-support (case intake, routing, SLA), and @happyvertical/smrt-timesheets (shared time entries and immutable charge snapshots).',
					'People, scheduling & learning: @happyvertical/smrt-human-resources (employment terms and qualifications), @happyvertical/smrt-bookings (reservations and capacity), and @happyvertical/smrt-education (courses, curricula, private learning materials).',
					'Experimental planning: @happyvertical/smrt-roadmaps (latest upstream release) models grouped roadmap items, blocked-by links, and owner sign-off.'
				]
			},
			{
				title: 'Supply chain, events, places & reporting',
				status: 'Preview',
				packages: [
					'smrt-inventory',
					'smrt-manufacturing',
					'smrt-events',
					'smrt-places',
					'smrt-reports',
					'smrt-spreadsheets'
				],
				summary:
					'Track SKUs, assemblies, nested calendar events, geocoded places, materialized reports, and validated spreadsheet imports.',
				points: [
					'@happyvertical/smrt-inventory (Preview: SKUs, locations, stock movements) and @happyvertical/smrt-manufacturing (Preview: BOMs, cost rollups, production runs).',
					'@happyvertical/smrt-events (Stable: nested event series and participants) and @happyvertical/smrt-places (Stable: geocoded place hierarchies).',
					'@happyvertical/smrt-reports (Preview: materialized aggregates) and @happyvertical/smrt-spreadsheets (Preview: validated workbook import plans).'
				]
			}
		],
		example: {
			title: 'Extending commerce invoices with integer minor units',
			summary:
				'Reference stable operations packages via @crossPackageRef while keeping monetary values in integer minor units.',
			filename: 'src/models/ServiceOrder.ts',
			lang: 'typescript',
			code: `import { SmrtObject, smrt, crossPackageRef } from '@happyvertical/smrt-core';

@smrt({ api: { include: ['list', 'get', 'create'] } })
export class ServiceOrder extends SmrtObject {
  @crossPackageRef('@happyvertical/smrt-commerce:Customer')
  customerId = '';

  @crossPackageRef('@happyvertical/smrt-projects:Project')
  projectId = '';

  depositMinor = 0; // integer cents, never floating point
}`
		},
		caveats: [
			{
				variant: 'deprecated',
				title: 'Excluded from showcase: smrt-affiliates & smrt-gnode',
				body: '@happyvertical/smrt-affiliates (Deprecated) is a compatibility shim over @happyvertical/smrt-sales with zero models or persistence and is excluded from showcase cards. @happyvertical/smrt-gnode (Experimental stub) returns empty arrays or null only and is excluded from operations highlights.'
			}
		],
		exclusions: [
			{
				name: '@happyvertical/smrt-affiliates',
				status: 'Deprecated',
				note: 'Compatibility shim over @happyvertical/smrt-sales with zero models or persistence. Migrate directly to smrt-sales.'
			},
			{
				name: '@happyvertical/smrt-gnode',
				status: 'Experimental',
				note: 'Stub-only package returning empty arrays or null; excluded from operations module highlights.'
			}
		],
		packageInventory: [
			{
				name: '@happyvertical/smrt-commerce',
				slug: 'smrt-commerce',
				href: packageRefHref('smrt-commerce'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Customers, vendors, contracts, invoices, and fulfillment'
			},
			{
				name: '@happyvertical/smrt-products',
				slug: 'smrt-products',
				href: packageRefHref('smrt-products'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Product catalog and variants'
			},
			{
				name: '@happyvertical/smrt-ledgers',
				slug: 'smrt-ledgers',
				href: packageRefHref('smrt-ledgers'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Double-entry accounting ledgers'
			},
			{
				name: '@happyvertical/smrt-events',
				slug: 'smrt-events',
				href: packageRefHref('smrt-events'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Nested calendar event series and participants'
			},
			{
				name: '@happyvertical/smrt-places',
				slug: 'smrt-places',
				href: packageRefHref('smrt-places'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Geocoded place hierarchies'
			},
			{
				name: '@happyvertical/smrt-sales',
				slug: 'smrt-sales',
				href: packageRefHref('smrt-sales'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Agreements, CRM, referrals, and commissions'
			},
			{
				name: '@happyvertical/smrt-subscriptions',
				slug: 'smrt-subscriptions',
				href: packageRefHref('smrt-subscriptions'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Plans, entitlements, usage, and hosted AI spend policies'
			},
			{
				name: '@happyvertical/smrt-expenses',
				slug: 'smrt-expenses',
				href: packageRefHref('smrt-expenses'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Reviewed expenses and receipt deduplication'
			},
			{
				name: '@happyvertical/smrt-bookings',
				slug: 'smrt-bookings',
				href: packageRefHref('smrt-bookings'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Reservations and capacity scheduling'
			},
			{
				name: '@happyvertical/smrt-projects',
				slug: 'smrt-projects',
				href: packageRefHref('smrt-projects'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Project delivery tracking'
			},
			{
				name: '@happyvertical/smrt-support',
				slug: 'smrt-support',
				href: packageRefHref('smrt-support'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Support case intake, routing, and SLAs'
			},
			{
				name: '@happyvertical/smrt-timesheets',
				slug: 'smrt-timesheets',
				href: packageRefHref('smrt-timesheets'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Shared time entries and immutable charge snapshots'
			},
			{
				name: '@happyvertical/smrt-human-resources',
				slug: 'smrt-human-resources',
				href: packageRefHref('smrt-human-resources'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Employment terms and qualifications'
			},
			{
				name: '@happyvertical/smrt-education',
				slug: 'smrt-education',
				href: packageRefHref('smrt-education'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Courses, curricula, and private learning materials'
			},
			{
				name: '@happyvertical/smrt-inventory',
				slug: 'smrt-inventory',
				href: packageRefHref('smrt-inventory'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'SKUs, locations, and stock movements'
			},
			{
				name: '@happyvertical/smrt-manufacturing',
				slug: 'smrt-manufacturing',
				href: packageRefHref('smrt-manufacturing'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Bills of materials, cost rollups, and production runs'
			},
			{
				name: '@happyvertical/smrt-marketing',
				slug: 'smrt-marketing',
				href: packageRefHref('smrt-marketing'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Campaigns and marketing evidence'
			},
			{
				name: '@happyvertical/smrt-reports',
				slug: 'smrt-reports',
				href: packageRefHref('smrt-reports'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Materialized aggregates and reporting'
			},
			{
				name: '@happyvertical/smrt-spreadsheets',
				slug: 'smrt-spreadsheets',
				href: packageRefHref('smrt-spreadsheets'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Validated workbook import plans'
			},
			{
				name: '@happyvertical/smrt-budgets',
				slug: 'smrt-budgets',
				provenance: 'Latest upstream release',
				status: 'Experimental',
				role: 'Revision-bound planned budgets with deny-by-default maySpend check for agents'
			},
			{
				name: '@happyvertical/smrt-roadmaps',
				slug: 'smrt-roadmaps',
				provenance: 'Latest upstream release',
				status: 'Experimental',
				role: 'Grouped roadmap items, blocked-by links, and owner sign-off'
			}
		],
		relatedDocs: [
			{
				label: 'Package reference',
				href: '/docs/reference/packages',
				description: 'Full generated index of all packages, models, and exports.'
			},
			{
				label: 'Reports capability',
				href: '/docs/capabilities/reports',
				description: 'Materialized aggregates and tenant-safe reporting queries.'
			},
			{
				label: 'Relationships reference',
				href: '/docs/reference/relationships',
				description: 'Connecting optional operations modules with @crossPackageRef.'
			}
		]
	},
	{
		slug: 'ui-platforms',
		layer: 'capability-platform',
		layerLabel: 'Capability & platform',
		navTitle: 'UI, app shells, desktop & mobile',
		seoTitle: 'UI, app shells, desktop and mobile platforms',
		heroHeading: 'svelte 5 components, validated app runtimes, desktop bundles, and mobile bridges',
		lede: 'Build Svelte 5 interfaces on domain-neutral --smrt-* primitives (smrt-ui), wire reactive collections and offline-ready stores (smrt-web), deploy across local, self-hosted, and cloud runtime profiles (smrt-app-runtime), and package the same application for desktop or mobile without duplicating contracts.',
		readiness: [
			{
				status: 'Stable',
				summary:
					'smrt-ui, smrt-svelte, smrt-template-sveltekit, and smrt-template-site-static-json.'
			},
			{
				status: 'Preview',
				summary:
					'smrt-web, smrt-app-runtime, smrt-app-shell, smrt-planner, smrt-playground, smrt-workbench, smrt-desktop, smrt-preferences, smrt-mobile-contract, smrt-capacitor-session, plus smrt-product-kit, smrt-connection-ticket, smrt-manual, smrt-support-contract, and smrt-ios-cloud-session (latest upstream release).'
			},
			{
				status: 'Experimental',
				summary:
					'Encrypted backup relay (smrt-vault-relay), blind phone-to-desktop relay (smrt-access-relay), and debug Android APK host (smrt-android-host).'
			},
			{
				status: 'Internal',
				summary: 'smrt-android, smrt-ios, smrt-workbench-host, and smrt-playground-host.'
			}
		],
		problems: [
			{
				problem:
					'Confusion over whether to import smrt-ui, smrt-svelte, smrt-web, smrt-app-runtime, or smrt-app-shell.',
				solution:
					'Clear layered boundaries separate domain-neutral primitives (smrt-ui), Provider-backed app shells (smrt-svelte), reactive stores (smrt-web), and deployment profiles (smrt-app-runtime).'
			},
			{
				problem:
					'Hand-writing Kotlin/Swift DTOs or ad-hoc desktop sidecar manifests that drift from server schemas.',
				solution:
					'smrt-mobile-contract generates Kotlin/Swift contracts from scanned manifests while smrt-desktop bundles versioned sidecar manifests.'
			}
		],
		sections: [
			{
				title: 'Layered web UI stack: smrt-ui vs smrt-svelte vs smrt-web',
				status: 'Stable',
				packages: ['smrt-ui', 'smrt-svelte', 'smrt-web'],
				summary:
					'Import from the layer that matches your surface: domain-neutral primitives, app-context Svelte components, or reactive data collections.',
				points: [
					'@happyvertical/smrt-ui (Stable): domain-neutral Svelte 5 primitives, --smrt-* theme presets (separate from smrt’s charcoal-gold marketing brand), i18n client, ModuleUIRegistry, and Provider-free plain <Form> (./forms).',
					'@happyvertical/smrt-svelte (Stable): app <Provider>, auth/AI hooks, <Board>, <AssistantDock>, <Form enhance> / <Form webmcp>, SectionPage / SectionBar, and <OwnerSetupForm>.',
					'@happyvertical/smrt-web (Preview): TanStack DB-backed SmrtWebCollection engine-absorption boundary with stale-while-revalidate reads, relationship-derived cache invalidation, SSR hydration seeding, and bounded DataQuery transport.'
				]
			},
			{
				title: 'App runtimes, templates, planners & product kits',
				status: 'Preview',
				packages: [
					'smrt-app-runtime',
					'smrt-template-sveltekit',
					'smrt-template-site-static-json',
					'smrt-app-shell',
					'smrt-planner',
					'smrt-playground',
					'smrt-workbench',
					'smrt-preferences',
					'smrt-product-kit',
					'smrt-support-contract',
					'smrt-manual',
					'smrt-connection-ticket'
				],
				summary:
					'Compose validated local, self-hosted, or cloud deployment runtimes alongside discovery galleries and product support kits.',
				points: [
					'@happyvertical/smrt-app-runtime (Preview): validated local, self-hosted, and cloud runtime profiles, safe bootstrap, and provider diagnostics. Latest upstream release bumps the @sveltejs/kit peer dependency to ^3.4.1 (requiring Node 22.17+ or 26, Vite 8, and sveltekit() in vite.config.ts).',
					'@happyvertical/smrt-template-sveltekit and @happyvertical/smrt-template-site-static-json (Stable): minimal starter templates.',
					'@happyvertical/smrt-app-shell (Preview): self-hosted app builder/runner with versioned schema changes, undo, OwnerApprovalAuthority, sandboxed methods, and ConnectAi.',
					'Discovery & composition tools: @happyvertical/smrt-planner (recipe picker and cookbook export), @happyvertical/smrt-playground (component gallery), @happyvertical/smrt-workbench (CWD-scoped dev workbench), and @happyvertical/smrt-preferences (layout defaults).',
					'Product delivery & support kits (latest upstream release): @happyvertical/smrt-product-kit (/support proxy & guest session), @happyvertical/smrt-support-contract (signed support intake wire contract), @happyvertical/smrt-manual (help chapters + createManualSearchTool), and @happyvertical/smrt-connection-ticket (Ed25519 signed JWS pairing tickets).'
				]
			},
			{
				title: 'Desktop, mobile & encrypted relays',
				status: 'Preview',
				packages: [
					'smrt-desktop',
					'smrt-mobile-contract',
					'smrt-mobile',
					'smrt-capacitor-session',
					'smrt-ios-cloud-session',
					'smrt-vault-relay',
					'smrt-access-relay',
					'smrt-android-host',
					'smrt-android',
					'smrt-ios'
				],
				summary:
					'Package applications for desktop Tauri wrappers, Android/iOS mobile sessions, and experimental zero-knowledge relays.',
				points: [
					'Desktop (@happyvertical/smrt-desktop, Preview): versioned sidecar manifest, runtime bundler, assistant-plugin launcher, and Tauri wrapper.',
					'Mobile (@happyvertical/smrt-mobile-contract, @happyvertical/smrt-capacitor-session Preview; @happyvertical/smrt-ios-cloud-session / SmrtCloudBrowser Preview in latest upstream release): manifest-to-Kotlin/Swift generation, Android Capacitor session plugin, and SwiftPM iOS 17+ persistent WKWebView session (smrt-mobile, smrt-android, and smrt-ios are Internal source distributions).',
					'Experimental relays & standalone Android host: @happyvertical/smrt-vault-relay (Experimental: blind Ed25519 encrypted snapshot relay gated by backup.vault), @happyvertical/smrt-access-relay (Experimental, latest upstream release: blind TLS-pinned phone-to-desktop relay), and @happyvertical/smrt-android-host (Experimental, latest upstream release: test debug APK wrapper around smrt-desktop).'
				]
			}
		],
		example: {
			title: 'App shell layout with Provider, ThemeProvider, and AssistantDock',
			summary:
				'Compose @happyvertical/smrt-ui data surfaces and @happyvertical/smrt-svelte Provider with AssistantDock from @happyvertical/smrt-chat/svelte.',
			filename: 'src/routes/+layout.svelte',
			lang: 'svelte',
			code: `<script lang="ts">
  import { AssistantDock } from '@happyvertical/smrt-chat/svelte';
  import { Provider } from '@happyvertical/smrt-svelte';
  import { createDataSurfaceRegistry } from '@happyvertical/smrt-ui/data-surface';
  import { ThemeProvider } from '@happyvertical/smrt-ui/themes';
  import { assistantTransport } from '$lib/chat/transport';

  let { children } = $props();
  const registry = createDataSurfaceRegistry();
</script>

<ThemeProvider preset="studio">
  <Provider webmcp={{ ui: { dataSurfaceRegistry: registry } }}>
    {@render children()}
    <AssistantDock transport={assistantTransport} {registry} />
  </Provider>
</ThemeProvider>`
		},
		caveats: [
			{
				variant: 'note',
				title: 'Application themes vs charcoal-gold brand theme',
				body: 'Charcoal-gold belongs strictly to smrt brand surfaces. Applications built on @happyvertical/smrt-ui use their own --smrt-* theme presets.'
			},
			{
				variant: 'warning',
				title: 'Experimental relays, debug APKs & SvelteKit 3 upgrade',
				body: 'smrt-vault-relay and smrt-access-relay are Experimental. smrt-android-host produces debug APKs only with no release signing, store distribution, or iOS support. In the latest upstream release, smrt-app-runtime updates its @sveltejs/kit peer dependency to ^3.4.1 (Node 22.17+ or 26, Vite 8).'
			}
		],
		packageInventory: [
			{
				name: '@happyvertical/smrt-ui',
				slug: 'smrt-ui',
				href: packageRefHref('smrt-ui'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Domain-neutral Svelte 5 primitives, --smrt-* themes, i18n, ModuleUIRegistry, and plain <Form>'
			},
			{
				name: '@happyvertical/smrt-svelte',
				slug: 'smrt-svelte',
				href: packageRefHref('smrt-svelte'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'App <Provider>, auth/AI hooks, <Board>, <AssistantDock>, <Form enhance> / <Form webmcp>, <OwnerSetupForm>'
			},
			{
				name: '@happyvertical/smrt-template-sveltekit',
				slug: 'smrt-template-sveltekit',
				href: packageRefHref('smrt-template-sveltekit'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Minimal SvelteKit starter template'
			},
			{
				name: '@happyvertical/smrt-template-site-static-json',
				slug: 'smrt-template-site-static-json',
				href: packageRefHref('smrt-template-site-static-json'),
				provenance: 'Core & upstream',
				status: 'Stable',
				role: 'Static JSON site starter template'
			},
			{
				name: '@happyvertical/smrt-web',
				slug: 'smrt-web',
				href: packageRefHref('smrt-web'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'TanStack DB-backed SmrtWebCollection, SSR hydration, and bounded DataQuery transport'
			},
			{
				name: '@happyvertical/smrt-app-runtime',
				slug: 'smrt-app-runtime',
				href: packageRefHref('smrt-app-runtime'),
				provenance: 'Core & upstream (@sveltejs/kit ^3.4.1 in latest upstream release)',
				status: 'Preview',
				role: 'Validated local, self-hosted, and cloud runtime profiles and safe bootstrap'
			},
			{
				name: '@happyvertical/smrt-app-shell',
				slug: 'smrt-app-shell',
				href: packageRefHref('smrt-app-shell'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Self-hosted app builder/runner, OwnerApprovalAuthority, sandboxed methods, and ConnectAi'
			},
			{
				name: '@happyvertical/smrt-desktop',
				slug: 'smrt-desktop',
				href: packageRefHref('smrt-desktop'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Versioned sidecar manifest, runtime bundler, assistant launcher, and Tauri wrapper'
			},
			{
				name: '@happyvertical/smrt-mobile',
				slug: 'smrt-mobile',
				href: packageRefHref('smrt-mobile'),
				provenance: 'Source distribution',
				status: 'Internal',
				role: 'KMP offline/sync seams and mobile bridge contracts (source distribution, not published to npm)'
			},
			{
				name: '@happyvertical/smrt-mobile-contract',
				slug: 'smrt-mobile-contract',
				href: packageRefHref('smrt-mobile-contract'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Manifest-to-Kotlin and Swift DTO/contract generation'
			},
			{
				name: '@happyvertical/smrt-capacitor-session',
				slug: 'smrt-capacitor-session',
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Durable Android Capacitor session plugin'
			},
			{
				name: '@happyvertical/smrt-ios-cloud-session',
				slug: 'smrt-ios-cloud-session',
				provenance: 'Latest upstream release',
				status: 'Preview',
				role: 'SmrtCloudBrowser SwiftPM iOS 17+ persistent WKWebView session'
			},
			{
				name: '@happyvertical/smrt-product-kit',
				slug: 'smrt-product-kit',
				provenance: 'Latest upstream release',
				status: 'Preview',
				role: 'Config-driven /support proxy and guest session kit'
			},
			{
				name: '@happyvertical/smrt-support-contract',
				slug: 'smrt-support-contract',
				provenance: 'Latest upstream release',
				status: 'Preview',
				role: 'Signed support intake wire contract'
			},
			{
				name: '@happyvertical/smrt-manual',
				slug: 'smrt-manual',
				provenance: 'Latest upstream release',
				status: 'Preview',
				role: 'Product help chapters and createManualSearchTool'
			},
			{
				name: '@happyvertical/smrt-connection-ticket',
				slug: 'smrt-connection-ticket',
				provenance: 'Latest upstream release',
				status: 'Preview',
				role: 'Ed25519 signed JWS pairing tickets'
			},
			{
				name: '@happyvertical/smrt-planner',
				slug: 'smrt-planner',
				href: packageRefHref('smrt-planner'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Recipe picker and cookbook export'
			},
			{
				name: '@happyvertical/smrt-playground',
				slug: 'smrt-playground',
				href: packageRefHref('smrt-playground'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Interactive component and view gallery'
			},
			{
				name: '@happyvertical/smrt-workbench',
				slug: 'smrt-workbench',
				href: packageRefHref('smrt-workbench'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'CWD-scoped developer workbench'
			},
			{
				name: '@happyvertical/smrt-preferences',
				slug: 'smrt-preferences',
				href: packageRefHref('smrt-preferences'),
				provenance: 'Core & upstream',
				status: 'Preview',
				role: 'Persisted user and workspace layout defaults'
			},
			{
				name: '@happyvertical/smrt-vault-relay',
				slug: 'smrt-vault-relay',
				href: packageRefHref('smrt-vault-relay'),
				provenance: 'Core & upstream',
				status: 'Experimental',
				role: 'Blind Ed25519-authenticated encrypted snapshot relay gated by backup.vault'
			},
			{
				name: '@happyvertical/smrt-access-relay',
				slug: 'smrt-access-relay',
				provenance: 'Latest upstream release',
				status: 'Experimental',
				role: 'Blind TLS-pinned phone-to-desktop relay'
			},
			{
				name: '@happyvertical/smrt-android-host',
				slug: 'smrt-android-host',
				provenance: 'Latest upstream release',
				status: 'Experimental',
				role: 'Test debug APK wrapper around smrt-desktop (debug APKs only)'
			},
			{
				name: '@happyvertical/smrt-android & @happyvertical/smrt-ios',
				slug: 'smrt-android',
				href: packageRefHref('smrt-android'),
				provenance: 'Core & upstream',
				status: 'Internal',
				role: 'Internal native mobile foundation targets'
			}
		],
		relatedDocs: [
			{
				label: 'UI overview',
				href: '/docs/ui',
				description: 'Component layers, themes, and governed interaction surfaces.'
			},
			{
				label: 'Application shell',
				href: '/docs/ui/application-shell',
				description: 'Self-hosted runner, owner approval authority, and schema edits.'
			},
			{
				label: 'UI component reference',
				href: '/docs/reference/components',
				description: 'Interactive component reference across smrt-ui and packages.'
			},
			{
				label: 'Mobile capability',
				href: '/docs/capabilities/mobile',
				description: 'Kotlin/Swift contract generation and offline mobile seams.'
			}
		]
	}
];

export function getDomain(slug: string): DomainOverview | undefined {
	return domains.find((domain) => domain.slug === slug);
}
