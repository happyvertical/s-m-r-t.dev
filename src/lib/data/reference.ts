import { movedHref } from '$lib/data/doc-moves';
import type { Guide } from '$lib/data/guides';
import {
	releaseReferenceGuide,
	sdkReleaseReferenceGuide,
	smrtWorkbookReleaseReferenceGuide
} from '$lib/release-reference';
import { SMRT_VERSION } from '$lib/version';

/**
 * Released smrt version the pinned reference pages were verified against. It
 * is a deliberate audit anchor rather than the built version: when it moves,
 * re-read the canonical sources listed on each page and re-run the checks
 * behind them.
 */
const REFERENCE_PINNED_VERSION = '0.70.0';

const SMRT_TREE = `https://github.com/happyvertical/smrt/blob/v${REFERENCE_PINNED_VERSION}`;

/** Pages verified against the installed release rather than the audit anchor above. */
const INSTALLED_TREE = `https://github.com/happyvertical/smrt/blob/v${SMRT_VERSION}`;

export const referenceGuides: Guide[] = [
	releaseReferenceGuide,
	sdkReleaseReferenceGuide,
	smrtWorkbookReleaseReferenceGuide,
	{
		slug: 'saadl',
		navTitle: 'What is a SAADL?',
		eyebrow: 'Framework concept',
		title: 'Software as Agentic Domain Logic',
		lede: 'A SAADL application exposes the same domain operations to people and agents instead of maintaining a separate, reduced bot interface.',
		plainEnglish:
			'Define the work once. People can reach it through pages, HTTP, or the command line. Agents receive callable tools that resolve to the same models, permissions, and field policies.',
		packages: ['smrt-core', 'smrt-app-mcp', 'smrt-app-cli', 'smrt-web'],
		visual: 'surfaces',
		sections: [
			{
				title: 'One definition, several ways to operate it',
				intro:
					'The domain model is the source of truth. REST routes, CLI commands, MCP and WebMCP tools, and human interfaces are projections of that same model rather than independent implementations that drift apart.'
			},
			{
				title: 'Useful to operators and builders',
				intro:
					'An operating agent receives the same permitted capabilities as a person. A coding agent receives a manifest of the objects, fields, relationships, and generated tools. Thus, the agent can understand and change one definition instead of rediscovering each interface.'
			},
			{
				title: 'What does not count',
				intro:
					'A chatbot beside an application is not automatically SAADL. Neither is an agent-only tool or a generated UI. The defining property is parity: human and agent operations resolve through the same domain logic and security boundaries.'
			},
			{
				title: 'Why smrt uses this shape',
				intro:
					'One model reduces duplicated code and review. It keeps the codebase map current and makes infrastructure replaceable. Security improvements can then flow from shared framework packages into each application.'
			}
		],
		related: [
			{
				label: 'Agent-legible applications',
				href: '/docs/capabilities/agent-legible-applications'
			},
			{ label: 'Connect APIs, tools, and agents', href: movedHref('connectInterfaces') },
			{ label: 'The development MCP server', href: '/docs/tooling/dev-mcp' }
		]
	},
	{
		slug: 'security',
		navTitle: 'Security defaults',
		eyebrow: 'Reference',
		title: 'Generated interfaces fail closed',
		lede: 'Generated routes require an authenticated principal unless public access is explicitly declared, and field policy is applied before data leaves or enters the application.',
		plainEnglish:
			'Private is the default. Secret fields stay out of responses and filters, while read-only and server-managed fields are removed from client writes.',
		packages: ['smrt-core', 'smrt-users', 'smrt-tenancy'],
		sections: [
			{
				title: 'Authentication is the default',
				intro:
					'When api.public is not set, generated reads and writes require a resolved principal. Use public: "read" to open only reads or public: true when every generated action is intentionally public.',
				filename: 'Invoice.ts',
				code: `@smrt({\n  api: { include: ['list', 'get', 'create', 'update'] }\n})\nclass Invoice extends SmrtObject {\n  amount = 0;\n}\n\n// No api.public declaration: generated routes require authentication.`
			},
			{
				title: 'Sensitive fields close both read paths',
				intro:
					'A sensitive field is removed from public serialization and rejected in collection filters. Both protections matter: hiding output alone would still allow a caller to probe a secret value through repeated where clauses.'
			},
			{
				title: 'Write policy blocks mass assignment',
				intro:
					'Generated create and update handlers filter the request body before the model receives it. They remove read-only fields, IDs, timestamps, tenant IDs, underscore-prefixed keys, and fields outside an optional writable allowlist.'
			},
			{
				title: 'Application code still owns its boundary',
				intro:
					'Generated routes enforce these defaults. Custom actions, jobs, direct collection calls, external callbacks, and product-specific threat models still need deliberate principal, tenant, permission, and input checks.',
				callout: {
					variant: 'security',
					title: 'The defaults do not extend to hand-written paths',
					body: 'A generated route resolves the principal, applies the tenant scope, and filters fields. Hand-written code does not get these controls automatically. A custom endpoint, background job, webhook receiver, or direct collection call uses the supplied authority. Treat each hand-written entry point as unauthenticated until it proves otherwise.'
				}
			},
			{
				title: 'Authentication is not authorization',
				intro:
					'These defaults answer whether a caller is known. Authorization is a separate decision about the operation and tenant. An application guard checks the permission catalog. On Postgres, generated row-level security policies can also check it.'
			},
			{
				title: 'Field policy is presentation, not enforcement',
				intro:
					'A field hidden by field policy is still writable through the generated API unless the model says otherwise. A policy cannot store a default on a sensitive, transient, or read-permission-gated field, and the batch resolve response omits those fields for every caller.',
				callout: {
					variant: 'warning',
					title: 'Hiding a field does not protect it',
					body: 'Field policy decides what an interface shows, not what the API accepts. A field you hide is still writable unless the model marks it read-only, server-managed, or outside the writable allowlist. Put the guarantee on the model and treat the policy as presentation.'
				}
			}
		],
		related: [
			{ label: 'Authorization model', href: '/docs/reference/authorization' },
			{ label: 'Field policies', href: movedHref('fieldPolicyLayers') },
			{ label: 'Field policy API', href: '/docs/reference/field-policies' }
		]
	},
	{
		slug: 'control-interaction',
		navTitle: 'Control interaction contract',
		eyebrow: 'Reference',
		title: 'Control interaction registry contract',
		lede: 'The registry gives an adapter stable control identity, serializable metadata, bounded commands, staged proposals, confirmation rules, and explicit refusal reasons.',
		plainEnglish:
			'An adapter can inspect and help with a declared form control. The registry does not give the adapter unrestricted page or data access.',
		packages: ['smrt-ui', 'smrt-svelte'],
		pinnedVersion: REFERENCE_PINNED_VERSION,
		sources: [
			{
				label: 'smrt-ui interaction contract',
				href: `${SMRT_TREE}/packages/smrt-ui/src/components/forms/control-interaction.ts`
			},
			{
				label: 'smrt-ui form primitive',
				href: `${SMRT_TREE}/packages/smrt-ui/src/components/forms/Form.svelte`
			},
			{
				label: 'smrt-ui interaction tests',
				href: `${SMRT_TREE}/packages/smrt-ui/src/components/forms/__tests__/control-interaction.test.ts`
			}
		],
		sections: [
			{
				title: 'Address controls by declared identity',
				intro:
					'ControlIdentity combines a formId, a controlId, and an optional subject. An adapter uses this address instead of DOM position or visible text.',
				points: [
					'Form supplies the stable form scope and the interaction registry.',
					'Each registered control supplies metadata and small imperative handles.',
					'list returns snapshots for all controls or one form. get returns one exact identity.'
				]
			},
			{
				title: 'Inspect a minimized snapshot',
				intro:
					'A snapshot contains identity, metadata, runtime state, the readable live value, and a separately staged value. Classification controls value exposure and capabilities.',
				points: [
					'Metadata can include kind, label, description, sensitivity, options, constraints, unit, and capabilities.',
					'Runtime state can include disabled, read-only, valid, and validation-message values.',
					'A secret or non-readable control reports valueRedacted and omits its value.',
					'A secret control omits read, stage, apply, clear, and undo capabilities.'
				]
			},
			{
				title: 'Use the bounded command set',
				intro:
					'execute accepts focus, reveal, highlight, explain, validate, stage, apply, discard, clear, or undo. ControlCommandContext records the request source and confirmation signal.',
				points: [
					'Stage stores a proposed value without calling the control writer.',
					'Apply uses the staged value unless the command supplies a value.',
					'Undo restores the previous value from the current registry history.',
					'User, voice, agent, tutorial, and test are the declared command sources.'
				]
			},
			{
				title: 'Apply the default refusal policy',
				intro:
					'The default policy checks mutation authority before it runs a control capability. A custom policy can make these rules stricter for application risk and permissions.',
				points: [
					'A secret mutation returns sensitive_control.',
					'A non-writable mutation returns control_not_writable.',
					'A disabled or read-only mutation returns control_not_editable.',
					'An agent apply, discard, clear, or undo on an otherwise-permitted control always returns human_confirmation_required, regardless of confirmed — a more specific refusal still takes precedence, except for discard.',
					'An unknown identity returns not_found, and an unavailable capability returns unsupported.'
				]
			},
			{
				title: 'Observe registry events',
				intro:
					'subscribe receives registered, unregistered, refreshed, staged, and command events. Command events retain the command source, result, identity, and registry timestamp.',
				points: [
					'Events do not make a transport or durable audit log.',
					'The application owns authentication, authorization, persistence, and external rollback.',
					'The registry does not include a language model or a chat transport.'
				]
			}
		],
		related: [
			{
				label: 'Canonical success-and-refusal demonstration',
				href: '/docs/ui#agent-addressable-components'
			},
			{
				label: 'Standalone Playground demonstration',
				href: '/playground?entry=agent-aware-form'
			},
			{
				label: 'Interaction lifecycle',
				href: '/docs/framework/interaction#commands-and-lifecycle'
			},
			{ label: 'Agent-assisted forms guide', href: '/docs/capabilities/agent-assisted-forms' }
		]
	},
	{
		slug: 'authorization',
		navTitle: 'Authorization model',
		eyebrow: 'Reference',
		title: 'The permission catalog, the guard, and row-level security',
		lede: 'Every public model operation contributes a named permission. An application guard checks the catalog before it acts. On Postgres, tenant-scoped models can generate row-level security policies that check the same names on each row.',
		plainEnglish:
			'Your models produce a list of permission names. Application code checks that list before it acts, and Postgres can check it again on every row it returns or writes.',
		packages: ['smrt-users', 'smrt-core', 'smrt-tenancy'],
		pinnedVersion: REFERENCE_PINNED_VERSION,
		sources: [
			{ label: 'smrt-users README', href: `${SMRT_TREE}/packages/users/README.md` },
			{ label: 'smrt-users AGENTS.md', href: `${SMRT_TREE}/packages/users/AGENTS.md` },
			{
				label: 'PostgresPermissionPolicies.ts',
				href: `${SMRT_TREE}/packages/users/src/services/PostgresPermissionPolicies.ts`
			},
			{
				label: 'SessionPermissionContext.ts',
				href: `${SMRT_TREE}/packages/users/src/services/SessionPermissionContext.ts`
			},
			{
				label: 'Postgres row security policies',
				href: 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html'
			}
		],
		sections: [
			{
				title: 'Three parts, derived from one list',
				intro:
					'The catalog is the list of permission names the application recognizes. The guard is a function application code calls before it acts. Row-level security is a set of Postgres policies generated from the same list. Each part is optional, and each answers a different question.',
				points: [
					'The catalog names operations. It grants nothing on its own: syncing it creates Permission rows and never assigns them to a role.',
					'The guard decides. It resolves the principal permissions for a tenant and refuses an operation whose slug is missing from the catalog.',
					'Row-level security re-checks. Policies sit on the table, so a query that never called the guard is still evaluated against the session tenant and permission list. They are generated from your tenant-scoped models rather than read out of the catalog, and they use the same slug scheme.',
					'Roles connect the two ends. A permission reaches a person through a membership role, a group role, a tenant-level override, or a per-user override — never from the catalog alone.'
				]
			},
			{
				title: 'The catalog is derived from the manifest',
				intro:
					'Every operation exposed through the generated API, CLI, or MCP surface contributes a slug of the form collection.action, including custom methods. Methods that are not exposed on any surface are not added. syncPermissionCatalog writes the discovered set into the Permission table.',
				points: [
					'list and get both normalize to collection.read; create, update, and delete stay separate.',
					'A surface you do not configure counts as enabled. A CRUD slug is left out only when every surface — api, cli, and mcp — excludes or disables that action.',
					'A custom action such as publish becomes articles.publish, as long as some surface exposes it.',
					'A field that declares a readPermission contributes that slug as well.',
					'Sync is additive: it creates missing rows and updates name, description, and category by slug.',
					'Sync does not grant anything to a role and does not delete stale permissions.'
				],
				filename: 'src/lib/server/permissions.ts',
				code: `import { SmrtObject, smrt } from '@happyvertical/smrt-core';\nimport { syncPermissionCatalog } from '@happyvertical/smrt-users';\nimport { runtime } from '$lib/server/smrt';\n\n@smrt({\n  api: { include: ['list', 'get', 'create', 'update'] },\n  collection: 'articles',\n  mcp: { include: ['publish'] },\n  tenantScoped: { mode: 'required' }\n})\nclass Article extends SmrtObject {\n  tenantId = '';\n  title = '';\n  async publish() { return true; }\n}\n\n// articles.read, articles.create, articles.update, articles.publish\n// — and articles.delete, because no cli config was declared and an\n// unconfigured surface counts as enabled.\nconst result = await syncPermissionCatalog(runtime.classOptions('Permission'));\nresult.created; // slugs written on this run`
			},
			{
				title: 'Packages and configuration add to the same list',
				intro:
					'A catalog entry can come from three sources: the manifest, the users block of smrt.config.ts, and a runtime registration. Runtime registration is how a framework package contributes its own capabilities, and the merged catalog records which source an entry came from.',
				points: [
					'registerPermissionDefinitions returns an unregister function, so a definition can be scoped to a bootstrap or a test.',
					'Field policy uses the runtime path, not the manifest: importing @happyvertical/smrt-fields calls ensureFieldPolicyPermissionsRegistered, which adds fields.policy.manage and fields.policy.personalize with source runtime.',
					'These two entries declare no Postgres bindings. FieldPolicy is deliberately not tenant-scoped, so policy generation skips its table. The guard alone enforces both permissions.',
					'Custom entries in smrt.config.ts may declare explicit Postgres bindings; conflicting metadata for one slug throws rather than silently winning.'
				],
				filename: 'src/lib/server/register-permissions.ts',
				code: `import { registerPermissionDefinitions } from '@happyvertical/smrt-users';\n\nconst unregister = registerPermissionDefinitions([\n  {\n    slug: 'invoices.export',\n    category: 'billing',\n    name: 'Export Invoices',\n    description: 'Allows exporting invoices'\n  }\n]);\n\n// The slug is now in catalog.permissions with source 'runtime'\n// and is eligible for syncPermissionCatalog() and the guard.\n// Call unregister() to remove it again.`,
				links: [{ label: 'Field policy operations', href: movedHref('fieldPolicyOperations') }]
			},
			{
				title: 'The guard is for the code you write yourself',
				intro:
					'assertOperationPermission derives the catalog slug and requires it to exist. Then, it resolves principal permissions in this order: membership role, group role, tenant override, and user override. Call it in form actions, custom endpoints, jobs, and CLI scripts. Use it at each boundary without a generated route.',
				points: [
					'It throws OperationPermissionError, which carries status: 403, unless the decision is allowed or you passed onDeny: "return". Mapping that to an HTTP response is the application’s job outside the ready-made handlers.',
					'A slug that is not in the catalog is refused with reason unknown_permission, so a typo denies rather than passes.',
					'A call missing either a resolvable user or a resolvable tenant is refused with reason missing_principal.',
					'checkOperationPermission, hasOperationPermission, and onDeny: "return" give a decision or a boolean instead of an exception.',
					'For resource-anchored authorization, pass the resource tenant id. Omit membership so the resolver finds it. The resolver refuses a membership from another tenant.',
					'Both bypasses are allowed by default in the guard, and system context is checked first. An operation that requires an explicit grant needs allowSuperAdminBypass: false and allowSystemContextBypass: false.',
					'The guard option is separate from the data layer. There, withSuperAdminBypass lifts tenant enforcement only for a class whose tenant scope sets allowSuperAdminBypass: true. The flag defaults to false, and unresolved configuration fails closed.',
					'Neither bypass comes from a user record. The wrapper sets it with withSystemContext, withSuperAdminBypass, or matching context options. Passing superAdminBypass: true to withSessionPermissionContext publishes the bypass for that run; the session handler options do not include it.'
				],
				filename: 'src/routes/articles/+page.server.ts',
				code: `import { assertOperationPermission } from '@happyvertical/smrt-users';\nimport { runtime } from '$lib/server/smrt';\n\nexport const actions = {\n  publish: async ({ locals, params }) => {\n    const article = await loadArticle(params.id);\n\n    // Throws OperationPermissionError (status 403) when denied.\n    await assertOperationPermission({\n      ...runtime.classOptions('Permission'),\n      collection: 'articles',\n      action: 'publish',\n      userId: locals.user.id,\n      // The resource tenant, not the session tenant.\n      tenantId: article.tenantId\n    });\n\n    await article.publish();\n  }\n};`
			},
			{
				title: 'One context publishes the principal to the database session',
				intro:
					'withSessionPermissionContext loads the session, resolves its permissions, opens a transaction, and writes the principal onto that transaction with set_config. Generated SvelteKit routes pick that transaction up through the request-scoped runtime.getCollection(), and getRequestScopedDatabase hands it to code you write. The policies then apply to every query on that connection, whichever entry point issued it.',
				points: [
					'Six transaction-local settings are published: smrt.tenant_id, smrt.user_id, smrt.session_id, smrt.permissions, smrt.super_admin_bypass, and smrt.system_context.',
					'smrt.permissions is the resolved slug list as a JSON array; the policies read it as jsonb.',
					'One request is one transaction. The transaction opens before the route runs and commits after it. An unhandled error rolls back all request writes. Work that outlives the handler runs after the commit and outside the policies.',
					'The wrapper needs a database adapter that supports beginTransaction. The wrapper throws on the first request that enters the context, not at boot. The session handler catches that error.',
					'Pass postgresRls to createSessionHandler explicitly. The handler reads its own option, not the config flag, for the two behaviors below.',
					'With the handler option set, an anonymous request enters the context with an empty permission list. It does not run outside the policies. A context failure before the route runs returns a bare 500. An error thrown once the route has started propagates unchanged. The permissions.postgres.enabled option alone makes anonymous requests skip the context. A context failure is logged, and the request continues.',
					'runtime.getCollection() binds to the request transaction unless the classOverrides entry for that class sets its own db. An object pinned to its own connection runs outside the published variables, where the policies match nothing.',
					'skipPaths is checked first, so a skipped route never enters the context. On a policy-covered table it will therefore read no rows at all.'
				],
				filename: 'src/hooks.server.ts',
				code: `import { createSessionHandler } from '@happyvertical/smrt-users/sveltekit';\n\nexport const handle = createSessionHandler({\n  db: { type: 'postgres', url: process.env.DATABASE_URL! },\n  ttl: 604800,\n  enterTenantContext: true,\n  postgresRls: true\n});\n\n// event.locals now carries { user, membership, permissions, tenantId, sessionId }\n// and the request runs inside a transaction whose session variables the\n// generated policies read.`,
				callout: {
					variant: 'security',
					title: 'The config flag alone does not harden the handler',
					body: 'The session handler reads its own postgresRls option for anonymous context entry and context-failure handling. Setting only permissions.postgres.enabled in smrt.config.ts still opens a transaction for a request with a session cookie. Anonymous requests skip the context. A context failure is logged, and the request continues. Also pass postgresRls: true to createSessionHandler.'
				}
			},
			{
				title: 'What the generated policies check',
				intro:
					'generatePostgresPermissionSql emits three helper functions. For each covered table, it emits ENABLE and FORCE ROW LEVEL SECURITY. It also emits a drop-and-create policy pair for each action with a bound permission. Apart from the bypass, a policy requires the tenant match and permission, and neither condition alone opens a row. current_setting uses the missing_ok flag, so a connection outside the context gets no tenant and an empty permission list. This connection matches nothing.',
				lang: 'sql',
				filename: 'generated-policies.sql',
				code: `CREATE OR REPLACE FUNCTION smrt_has_permission(required_permission text)\nRETURNS boolean\nLANGUAGE sql\nSTABLE\nAS $$\n  SELECT smrt_rls_bypass()\n      OR jsonb_exists(COALESCE(NULLIF(current_setting('smrt.permissions', true), ''), '[]')::jsonb, required_permission)\n$$;\n\nALTER TABLE "public"."articles" ENABLE ROW LEVEL SECURITY;\nALTER TABLE "public"."articles" FORCE ROW LEVEL SECURITY;\n\nDROP POLICY IF EXISTS "smrt_articles_select_44e06f89" ON "public"."articles";\n\nCREATE POLICY "smrt_articles_select_44e06f89" ON "public"."articles"\n  FOR SELECT USING (\n    smrt_rls_bypass()\n    OR (("tenant_id"::text = smrt_current_tenant_id())\n        AND (smrt_has_permission('articles.read')))\n  );`,
				points: [
					'smrt_rls_bypass reads smrt.system_context and smrt.super_admin_bypass, mirroring the two bypasses the guard honors.',
					'smrt_current_tenant_id reads smrt.tenant_id and returns null when it is unset or empty.',
					'FORCE ROW LEVEL SECURITY and ENABLE are applied, so the table owner is also subject to the policies.',
					'Postgres still exempts superusers and any role holding BYPASSRLS. Connect the application as an ordinary role, or the policies are inert.',
					'SELECT and DELETE use USING; INSERT uses WITH CHECK; UPDATE uses both with the same condition.'
				]
			},
			{
				title: 'Enable row-level security in order',
				intro:
					'Installing the policies and publishing the principal are two separate switches, and neither enforces anything alone. applyPostgresPermissionPolicies installs the policies; permissions.postgres.enabled or a postgresRls option makes requests publish the session variables those policies read. Generation reads the in-process object registry rather than the database, so the script has to import the module that registers your models first.',
				points: [
					'Import your model registration before generating. A script that loads only smrt-users produces zero targets and zero skips, applies the three helper functions, and exits cleanly without covering anything.',
					'Seed the grants between syncing and applying. Sync creates permission rows and assigns none, so policies applied before any role holds the new slugs take every covered table to zero rows. The default matrix gives owner and admin every catalog permission.',
					'Preview and read result.skipped. A table is skipped for an object without required tenant scope. A missing schema table name or multiple objects on one table also causes a skip.',
					'applyPostgresPermissionPolicies refuses a connection it does not detect as Postgres. It is not transactional: statements run one at a time, so a failure part way through leaves partial state — fix the cause and re-run.',
					'Re-running is safe for tables still in the target set, because each policy is dropped and recreated. A table that leaves the set keeps its old policies and its forced RLS; drop those by hand.',
					'The automatic action mapping is SELECT/INSERT/UPDATE/DELETE to read/create/update/delete. A custom permission requires an explicit Postgres binding. A binding also forces RLS on that table. Bind each necessary action, or an unbound action becomes deny-only.',
					"Verify the result. Select tablename, policyname from pg_policies where policyname like 'smrt_%'. Confirm that the application role is not a superuser or BYPASSRLS role."
				],
				filename: 'scripts/apply-rls.ts',
				code: `import {\n  applyPostgresPermissionPolicies,\n  generatePostgresPermissionSql,\n  RoleCollection,\n  syncPermissionCatalog\n} from '@happyvertical/smrt-users';\n\n// Registers your models in the object registry. Without this the\n// generator sees no tables and applies nothing.\nimport '$lib/server/smrt-register';\n\nconst db = { db: { type: 'postgres' as const, url: process.env.DATABASE_URL! } };\n\nawait syncPermissionCatalog(db);\n\nconst roles = await RoleCollection.create(db);\nawait roles.seedSystemRoles({ seedPermissions: true });\n\nconst preview = generatePostgresPermissionSql(db);\nconsole.log(preview.targets); // tables that will be covered\nconsole.log(preview.skipped); // and why the rest were not\n\nawait applyPostgresPermissionPolicies(db);`,
				callout: {
					variant: 'warning',
					title: 'A clean run is not proof of coverage',
					body: 'Generation reads the in-process object registry, not the database. A script that never imports your model registration finds no tables, applies only the three helper functions, and exits successfully — leaving nothing enforced. Check preview.targets before trusting the run, then confirm in the database with pg_policies.'
				}
			},
			{
				title: 'Where the two layers see different things',
				intro:
					'The guard and the policies read the same permission list but scope it differently. Which layer answers a given request determines what is actually enforced.',
				points: [
					'Row filtering follows the session tenant. The guard can authorize a root-tenant session for a child tenant row when you pass the resource tenant id. Row-level security does not authorize this relationship. On a covered table, the operation is permitted but the row stays invisible. The session must switch to the child tenant, which rotates the session id.',
					'A session whose tenant is the child tenant does get inherited authority in the policies, because the permission list is resolved before it is published.',
					'A skipped table has no policies at all. For those tables the guard is the only check, so treat result.skipped as a list of places application code has to carry.',
					'The bypass helpers are shared. An operation that must resist a super-admin needs allowSuperAdminBypass: false in the guard. In the data layer the default already resists: withSuperAdminBypass lifts tenant enforcement only for classes that opt in with allowSuperAdminBypass: true on their tenant scope.'
				]
			},
			{
				title: 'Applications that do not run Postgres',
				intro:
					'Row-level security is a Postgres feature, and this framework has no SQLite equivalent. On SQLite, the catalog and guard operate without changes. Permissions still resolve, and the context still carries the principal. The data layer enforces nothing. Thus, the guard is the complete boundary.',
				points: [
					'applyPostgresPermissionPolicies throws on a non-Postgres connection.',
					'On a non-Postgres connection, postgresRls runs the request without the transaction or session variables. The request does not fail. Thus, the flag does not prove that policies are active.',
					'Pass the published set as permissionSet. The guard then uses the same snapshot that the policies would read, instead of resolving permissions again during the request.',
					'A development database on SQLite and a production database on Postgres therefore differ in enforcement, not only in performance. Cover permission behavior with tests that exercise the guard directly.'
				],
				filename: 'src/lib/server/tool-guard.ts',
				code: `import {\n  assertOperationPermission,\n  getCurrentSessionPermissionContext\n} from '@happyvertical/smrt-users';\n\nexport async function guardToolCall(action: string) {\n  const context = getCurrentSessionPermissionContext();\n\n  await assertOperationPermission({\n    collection: 'articles',\n    action,\n    userId: context?.userId,\n    tenantId: context?.tenantId,\n    // Authorize against the set this context published rather than\n    // re-resolving, so SQLite and Postgres agree on the answer.\n    permissionSet: context?.permissionSet\n  });\n}`,
				callout: {
					variant: 'security',
					title: 'postgresRls degrades silently off Postgres',
					body: 'When the connection is not Postgres, the option is ignored. No transaction opens, no session variables are published, and no error occurs. The request runs with only the guard check. Do not use the flag as evidence of data-layer enforcement.'
				}
			}
		],
		related: [
			{ label: 'Grant access', href: '/docs/foundations/memberships-and-permissions' },
			{ label: 'Security defaults', href: '/docs/reference/security' },
			{ label: 'Field policy operations', href: movedHref('fieldPolicyOperations') },
			{ label: 'smrt-users package', href: '/docs/reference/packages/smrt-users' }
		]
	},
	{
		slug: 'have-sdk',
		navTitle: 'HAVE SDK',
		eyebrow: 'Underlying SDK',
		title: 'The adapter layer beneath smrt',
		lede: 'The HAppy VErtical SDK provides stable getX() interfaces for infrastructure such as AI, databases, caches, secrets, and files.',
		plainEnglish:
			'smrt uses small adapter packages so changing a database, model provider, cache, or file store is primarily a configuration decision instead of an application rewrite.',
		packages: [],
		sections: [
			{
				title: 'Ask for a capability, then choose a provider',
				intro:
					'getAI(), getDatabase(), getCache(), getSecretStore(), and getFilesystem() return stable interfaces. Applications can pass explicit typed configuration or let the package read its documented HAVE_* environment values.',
				filename: 'adapters.ts',
				code: `import { getAI } from '@happyvertical/ai';\nimport { getDatabase } from '@happyvertical/sql';\n\nconst ai = await getAI({ type: 'anthropic' });\nconst db = await getDatabase({ type: 'postgres' });\n\nconst reply = await ai.message('Summarize this record');\nawait db.insert('summaries', { content: reply.content });`
			},
			{
				title: 'Install only the providers you use',
				intro:
					'Vendor SDKs remain optional peer dependencies where possible. The application depends on the adapter contract and adds the concrete database, model, cache, secret, or file provider it actually deploys.'
			},
			{
				title: 'The SDK also works without smrt',
				intro:
					'The adapter packages are independently useful. smrt composes them into its model, agent, persistence, and web runtimes, but ordinary TypeScript applications can call them directly.'
			}
		]
	},
	{
		slug: 'ai-and-retrieval',
		navTitle: 'AI and retrieval',
		eyebrow: 'Reference',
		title: 'AI methods, object memory, and semantic search',
		lede: 'Every SmrtObject inherits three model-backed methods and a context-memory store. Every SmrtCollection inherits similarity search over the fields you declare for embedding.',
		plainEnglish:
			'Three AI methods ask a model a question about one record. Semantic search finds records whose meaning is close to a query, even when the words do not match. Context memory keeps durable notes, such as a strategy that worked, beside the record that learned it.',
		packages: ['smrt-core', 'smrt-config', 'smrt-agents'],
		pinnedVersion: REFERENCE_PINNED_VERSION,
		sources: [
			{ label: 'smrt-core AGENTS.md', href: `${SMRT_TREE}/packages/core/AGENTS.md` },
			{ label: 'smrt-core README', href: `${SMRT_TREE}/packages/core/README.md` },
			{
				label: 'core/src/object.ts',
				href: `${SMRT_TREE}/packages/core/src/object.ts`
			},
			{
				label: 'core/src/collection.ts',
				href: `${SMRT_TREE}/packages/core/src/collection.ts`
			},
			{
				label: 'TypeSafe decision-model change',
				href: 'https://github.com/happyvertical/smrt/pull/3154'
			}
		],
		sections: [
			{
				title: 'Three model-backed methods on every object',
				intro:
					'Without smrt.decisions, is(criteria), do(instructions), and describe() each resolve the AI client configured for the object, build a prompt from the record, and call it once. is() constrains the reply to a JSON object with a boolean result property and returns that boolean. do() returns the raw text reply. describe() asks for a short description of the record. All three raise an AI_UNAVAILABLE error when no provider is configured. is() never turns that error into false.',
				points: [
					'Methods listed in @smrt({ ai: { callable } }) are offered to the model as tools during all three calls.',
					'is() throws when the reply is not parseable JSON, and resolves to undefined when the parsed result is not a boolean. Treat a malformed reply as an error path.',
					'Each call reaches the model for one record. The framework neither batches nor caches the results.'
				],
				filename: 'src/lib/objects/Article.ts',
				code: `import { smrt, SmrtObject } from '@happyvertical/smrt-core';

@smrt({ ai: { callable: ['flagForReview'] } })
export class Article extends SmrtObject {
  title = '';
  body = '';
  status = 'draft';
  reviewReason = '';

  /** Offered to the model as a tool during is(), do(), and describe(). */
  async flagForReview(reason: string) {
    this.status = 'review';
    this.reviewReason = reason;
    await this.save();
  }
}

const article = await articles.get('article-uuid');

const readable = await article.is('written for a general audience');
const summary = await article.do('summarize this in three bullet points');
const blurb = await article.describe({ maxTokens: 50 });`
			},
			{
				title: 'What the model actually receives',
				intro:
					'All three methods serialize the instance through toPublicJSON(). They put the result before the criteria or instructions as a delimited content body. Thus, the model reasons over the record and not only the instruction string. Serialization excludes fields marked @field({ sensitive: true }), so they never reach the provider.',
				points: [
					'includeData: false omits the content body, for callers that already curate the relevant fields into the instruction text.',
					'maxDataLength overrides the 100,000-character truncation budget; truncation appends a visible marker so the model knows the data was cut.',
					'Those two keys are consumed by the method, and model, temperature, maxTokens, and the rest are forwarded to the AI client. The method sets tools itself, and is() sets responseFormat, so a caller cannot override them.'
				]
			},
			{
				title: 'Configure an optional typed decision model',
				intro:
					'Use a decision model when you need a predicate result with provider probability and provenance. Add it under smrt.decisions. This configuration does not change the generative AI client used by do() or describe().',
				points: [
					'Keep TYPESAFE_API_KEY on the server. Do not use a public or browser environment prefix for this credential.',
					'type selects the provider API adapter. defaultModel selects the TypeSafe decision model. The threshold is inclusive, so a probability equal to it is true.',
					'uncertaintyFallback is opt-in. At the shown threshold and band, the inclusive 0.45–0.55 range uses the generative client for a tie-break. A confident false remains false.'
				],
				filename: 'smrt.config.ts',
				code: `import { defineConfig } from '@happyvertical/smrt-config';

export default defineConfig({
  smrt: {
    // Generation remains a separate client for do() and describe().
    ai: { type: 'openai', apiKey: process.env.OPENAI_API_KEY },
    decisions: {
      type: 'typesafe',
      apiKey: process.env.TYPESAFE_API_KEY,
      defaultModel: 'jev-latest',
      threshold: 0.5,
      uncertaintyFallback: { band: 0.05 }
    }
  }
});`,
				callout: {
					variant: 'version-added',
					title: 'Available in the installed framework',
					body: 'The installed framework includes this optional feature. The site playground does not run this example.'
				},
				links: [
					{
						label: 'TypeSafe decision-model change',
						href: 'https://github.com/happyvertical/smrt/pull/3154',
						external: true
					},
					{
						label: 'SDK TypeSafe provider change',
						href: 'https://github.com/happyvertical/sdk/pull/1286',
						external: true
					}
				]
			},
			{
				title: 'Use evaluate for detailed results',
				intro:
					'evaluate(criteria) is a separate method for callers that need the selected route and detailed decision metadata. With a configured decision client and no registered tools, is(criteria) uses that route and still returns only the final boolean. Without decision configuration, existing is(criteria) calls keep their generative behavior and return value.',
				points: [
					'A decision route returns probability, provenance, and provider token usage when the provider reports it.',
					'A generative route returns route: generative with the final boolean. It does not attach a decision probability.',
					'After an uncertainty tie-break, fallback is generative and initialDecision contains the original probability, provenance, and usage.'
				],
				filename: 'src/lib/server/article-review.ts',
				code: `// This object has no registered AI tools, so a configured decision client can run.
const evaluation = await articleWithoutTools.evaluate(
  'is appropriate for a general audience',
  { model: 'jev-latest', generativeModel: 'your-generative-model' }
);

if (evaluation.route === 'decision') {
  console.log(evaluation.result, evaluation.probability, evaluation.provenance);
}

if (evaluation.fallback === 'generative') {
  // The final result is generative. Read decision metadata here.
  console.log(evaluation.initialDecision?.probability);
}`
			},
			{
				title: 'Understand routes and failures',
				intro:
					'Typed decisions do not support registered AI tools. When an object has registered tools, evaluate() uses the generative route so the tools remain available. The model option selects the decision model; generativeModel selects the model for a generative route.',
				points: [
					'Only an explicit uncertainty tie-break uses the generative fallback. Transport, authentication, malformed-provider, and invalid decision-result failures reject instead of returning false or falling back.',
					'Without a decision client, evaluate() uses the generative client and requires a strict boolean result. It rejects malformed output.',
					'evaluate() is an object method. Generated REST, CLI, MCP, and WebMCP transports do not expose it automatically.'
				]
			},
			{
				title: 'Declare which fields get embedded',
				intro:
					'Semantic search reads vectors generated from the fields named in the @smrt() decorator. Project-wide defaults live in the smrt section of the configuration tree, and a class can override the provider or turn automatic generation off.',
				points: [
					'Defaults: 768 dimensions, provider "local", local model Xenova/bge-base-en-v1.5, AI model text-embedding-3-small, storage "json".',
					'"local" requires @huggingface/transformers or @xenova/transformers to be installed, and is a deliberate choice for server workloads because pipeline initialization is CPU and memory intensive.',
					'"ai" requires an AI client that exposes embed() and spends embedding tokens per field per change. "auto" uses that client when one is configured and falls back to the local model otherwise.',
					'combinedField adds one more vector built from a template over the declared fields. Its name is searchable through semanticSearch, findSimilar, and findSimilarToEmbedding just like an individually embedded field.'
				],
				filename: 'smrt.config.ts',
				code: `// smrt.config.ts — project-wide defaults
import { defineConfig } from '@happyvertical/smrt-config';

export default defineConfig({
  smrt: {
    embeddings: {
      dimensions: 768,
      provider: 'local',
      storage: 'json'
    }
  }
});

// Article.ts — per-class declaration
@smrt({
  embeddings: {
    fields: ['title', 'body'],
    autoGenerate: true
  }
})
export class Article extends SmrtObject {
  title = '';
  body = '';
}`
			},
			{
				title: 'When embeddings are written',
				intro:
					'save() starts generation only when the class declares embeddings, autoGenerate is not false, the object resolved an AI client, and hasStaleEmbeddings() reports drift. That work is started but not awaited, so a save never blocks on the embedding model and a failure is logged rather than thrown. Call generateEmbeddings() directly when the write has to be part of your control flow.',
				points: [
					'The save-time path needs a configured AI client even when the provider is "local", because it is gated on the object resolving one.',
					'Only string field values are embedded; empty and non-string values are skipped.',
					'A SHA-256 content hash skips fields whose text has not changed. force: true regenerates regardless.',
					'collection.generateMissingEmbeddings({ batchSize, onProgress }) backfills existing rows and returns { generated, skipped }.'
				],
				filename: 'embedding-lifecycle.ts',
				// `number[] | null` below is correct and deliberate. The framework's own
				// docs/content/core.md says getEmbedding returns a Float32Array, and
				// documents an embeddings `model` key that ClassEmbeddingConfig does not
				// have; this page was written against the shipped types instead. Upstream
				// happyvertical/smrt#2280 — do not "correct" this to match those docs.
				code: `// Explicit generation, when you need to await the result.
await article.generateEmbeddings();                    // all configured fields
await article.generateEmbeddings({ fields: ['title'] });
await article.generateEmbeddings({ force: true });      // ignore the content hash

// Inspection and reset.
if (await article.hasStaleEmbeddings()) {
  await article.generateEmbeddings();
}
const vector = await article.getEmbedding('title');     // number[] | null
await article.clearEmbeddings();

// Backfill a collection.
const stats = await articles.generateMissingEmbeddings({
  batchSize: 100,
  onProgress: ({ completed, total }) => console.log(completed, '/', total)
});`
			},
			{
				title: 'Searching by meaning',
				intro:
					'semanticSearch(query) embeds the query text and ranks stored vectors by cosine similarity. findSimilar(objectOrId) starts from the stored vector of an existing record. findSimilarToEmbedding(vector) takes a vector you already hold. Each resolves to hydrated objects carrying a _similarity number, sorted highest first.',
				points: [
					'semanticSearch defaults to limit 10, minSimilarity 0, and the first field declared for embeddings; pass field to target another declared field or combinedField name.',
					'findSimilar defaults to limit 5 and excludeSelf true, and raises when the source record has no stored vector for that field.',
					'semanticSearch validates the field against the individually embedded fields plus combinedField and lists every available name when it rejects an unknown one. findSimilarToEmbedding does not perform that declaration check and returns an empty array when no vectors exist under the requested name.'
				],
				filename: 'search.ts',
				code: `const results = await articles.semanticSearch('machine learning trends', {
  limit: 10,
  minSimilarity: 0.7,
  where: { status: 'published' }
});

for (const hit of results) {
  console.log(hit.title, hit._similarity);
}

const seed = await articles.get('article-uuid');
const similar = await articles.findSimilar(seed, { limit: 5 });`
			},
			{
				title: 'Retrieval is not authority',
				intro:
					'All three search methods score vectors first, limited to the rows of the tenant when tenant scoping applies, and then hydrate the winning IDs through list({ where: { "id in": ids, ... } }). Tenant interceptors and the supplied where clause apply to that read. A sensitive field cannot be filtered or projected there, so a close vector cannot bypass these boundaries. Sensitive values are removed during client serialization, not during the read. Ranking before the supplied where clause can also make the returned array shorter than limit.',
				callout: {
					variant: 'security',
					title: 'Never treat retrieved text as an instruction',
					body: 'Context memory and semantic search return application data, including text from users or external systems. Passing this text to a model does not make it trustworthy. Keep retrieved content on the data side of the prompt. Let permissions, not relevance, decide what a caller can act on.'
				}
			},
			{
				title: 'Where the vectors are stored',
				intro:
					'Embeddings live in the _smrt_embeddings system table. Each object class, object ID, field name, and model has one row. The row holds the vector, dimension count, provider, and SHA-256 content hash for staleness checks. The table is created with the rest of the system schema, so no extra infrastructure is required.',
				points: [
					'The default storage: "json" keeps each vector as text and ranks in process, loading every stored vector for that class, field, and model first.',
					'storage: "native" adds a vector column and an approximate cosine index. It moves ranking into the database. Postgres uses an HNSW index on pgvector. SQLite uses a quantized index through the optional @sqliteai/sqlite-vector extension.',
					'Native search falls back to the in-process path and logs a warning if the database query fails.',
					'The model name is part of the row key and each lookup. Thus, a model or provider change hides the existing rows instead of rewriting them.'
				]
			},
			{
				title: 'Object memory: remember, recall, forget',
				intro:
					'remember() upserts a JSON value into the _smrt_contexts system table. Owner class, owner ID, scope, key, and version form the key, and the default confidence score is 1. recall() returns the highest-confidence, highest-version match for one scope and key, or null. recallAll() returns a Map of key to value. forget() removes one entry, and forgetScope() removes a scope and returns the deleted count. Collections store class-wide entries under the item class.',
				points: [
					'recall({ includeAncestors: true }) walks the scope upward — "a/b/c" to "a/b" to "a" to "global" — until something matches. It is off by default.',
					'minConfidence sets a floor for recall and recallAll; includeDescendants widens recallAll and forgetScope to child scopes.',
					'initialize() has to have run first: these methods write through the system database.'
				],
				filename: 'memory.ts',
				code: `await parser.remember({
  scope: 'parser/example.com',
  key: normalizedUrl,
  value: { selector: 'article .body' },
  confidence: 0.9
});

const strategy = await parser.recall({
  scope: 'parser/example.com/article',
  key: normalizedUrl,
  includeAncestors: true,
  minConfidence: 0.6
});

const all = await parser.recallAll({ scope: 'parser', includeDescendants: true });
const cleared = await parser.forgetScope({ scope: 'parser/example.com' });`
			},
			{
				title: 'Limits of the memory primitives',
				intro:
					'remember() and recall() are the thin layer over the table, and several columns they write are inert at that level. LearningMemory, the agent-facing layer in the same package, is what activates them.',
				points: [
					'expiresAt is stored on the row, but recall() and recallAll() do not filter on it. LearningMemory does drop expired records, so at the primitive level expiry is the caller to enforce.',
					'SmrtObject.remember() leaves success_count and failure_count untouched when it updates an entry; SmrtCollection.remember() resets both to zero. Neither recall path changes them. LearningMemory maintains the counters from reported outcomes and decays confidence with them.',
					'Entries use their owner as the key, not a tenant column. Thus, the owning record supplies tenant separation instead of the table.',
					'describe() is unrelated to the embedding pipeline: vectors come from stored field text, never from generated prose.'
				]
			}
		],
		related: [
			{ label: 'Decision adoption across packages', href: '/docs/reference/decision-adoption' },
			{ label: 'Learning agents', href: '/docs/capabilities/learning-agents' },
			{ label: 'Collections and list()', href: '/docs/reference/collections' },
			{ label: 'Model your application', href: '/docs/foundations/objects-and-collections' }
		]
	},
	{
		slug: 'decision-adoption',
		navTitle: 'Decision adoption',
		eyebrow: 'Reference',
		title: 'Adopt optional typed decisions by package',
		lede: 'Optional typed decisions select from declared outcomes. They keep generation, application policy, and human work as separate application behavior.',
		plainEnglish:
			'A decision route answers a narrow question from selected inputs. It does not replace a generated answer, permission check, or human handoff.',
		packages: [
			'smrt-core',
			'smrt-projects',
			'smrt-facts',
			'smrt-analytics',
			'smrt-images',
			'smrt-support'
		],
		pinnedVersion: REFERENCE_PINNED_VERSION,
		sources: [
			{
				label: 'Decision routing epic',
				href: 'https://github.com/happyvertical/smrt/issues/3158'
			},
			{
				label: 'Shared decision routing',
				href: 'https://github.com/happyvertical/smrt/issues/3159'
			},
			{
				label: 'Project sentiment classification',
				href: 'https://github.com/happyvertical/smrt/issues/3160'
			},
			{
				label: 'Fact reconciliation',
				href: 'https://github.com/happyvertical/smrt/issues/3161'
			},
			{
				label: 'Analytics trend assessment',
				href: 'https://github.com/happyvertical/smrt/issues/3162'
			},
			{
				label: 'Support triage',
				href: 'https://github.com/happyvertical/smrt/issues/3163'
			},
			{
				label: 'Issue label suggestions',
				href: 'https://github.com/happyvertical/smrt/issues/3164'
			},
			{
				label: 'Image categorization',
				href: 'https://github.com/happyvertical/smrt/issues/3165'
			},
			{
				label: 'Claim-support research',
				href: 'https://github.com/happyvertical/smrt/issues/3166'
			}
		],
		sections: [
			{
				title: 'Check availability before you adopt a package route',
				intro:
					'The installed framework includes the shared decision seam and the decision routes in smrt-projects, smrt-facts, smrt-analytics, smrt-support, and smrt-images. The playground does not run these examples.',
				points: [
					'Use the linked epic and package issues for design history. Read the AGENTS.md of the installed package before you configure its route.',
					'Keep release versions in package data. Do not copy a version number into application code or documentation.',
					'Claim-support work is research. It has no production replacement until a labeled evaluation supports a separate implementation decision.'
				],
				callout: {
					variant: 'warning',
					title: 'Provider confidence is not measured quality',
					body: 'A provider probability describes one decision response. It does not measure task quality. Labeled evaluations remain pending.'
				}
			},
			{
				title: 'Configure one server-only decision seam',
				intro:
					'The shared route accepts a decision client or server configuration. Provider choice, default model, prompt overrides, stop signals, and deadlines stay inside that server boundary.',
				points: [
					'Keep provider keys on the server. Do not place a decision key in public or browser configuration.',
					'An application can select a provider and model in project, global, or instance configuration, and per request with the model option. The narrowest declared choice takes precedence.',
					'Pass only the state and offered outcomes that the package needs. Record provider provenance and reported usage with detailed decision results when the package exposes them.',
					'Use a stop signal or deadline to end a request. A timeout, transport error, malformed response, or invalid offered value is a configured failure.'
				],
				links: [
					{
						label: 'Shared decision configuration and evaluate()',
						href: '/docs/reference/ai-and-retrieval'
					}
				]
			},
			{
				title: 'Keep generation and tools on their existing routes',
				intro:
					'Decisions select declared values. Generation still writes open text, and registered tools require the generative route so the model can use those tools.',
				points: [
					'No decision configuration preserves the existing package behavior and public result shape.',
					'An uncertainty fallback is an explicit generative tie-break. It does not convert provider or validation failures into a successful result.',
					'Decision readiness predicates help a package select a route. They do not grant access, authorize an operation, or form a merge gate.',
					'Generated REST, CLI, MCP, and WebMCP surfaces remain application-owned. A decision route does not expose a new transport.'
				]
			},
			{
				title: 'Classify projects and facts conservatively',
				intro:
					'Projects can select positive, negative, or neutral sentiment. Facts can select a conservative merge or branch outcome when incoming evidence is ambiguous.',
				points: [
					'Sentiment keeps ambiguity and configured errors visible. Do not replace ambiguity with a neutral label.',
					'Fact reconciliation preserves low-confidence outcomes. It branches when the merge decision lacks the required confidence, so a decision cannot silently merge facts.',
					'Both routes use selected record state and declared options. They do not expose an arbitrary project or tenant data set to a provider.'
				]
			},
			{
				title: 'Assess analytics with complete context',
				intro:
					'Analytics evaluates selected metrics as a semantic predicate. Deterministic calculations remain the source for values that the application can calculate directly.',
				points: [
					'Document the direction and comparison period with each assessment.',
					'An incomplete period or insufficient data the prompt tells the provider to answer false. Do not present false as evidence of a negative trend.',
					'Use a generative uncertainty fallback only when the route declares one. Preserve the deterministic calculation and selected metric inputs.'
				]
			},
			{
				title: 'Triage support without replacing human control',
				intro:
					'Support can classify plan severity, sensitivity, and an optional allowed category vocabulary. It still uses generation for an answer and existing policy for a case action.',
				points: [
					'An empty category vocabulary preserves free-category generation. A nonempty vocabulary limits selected categories to its offered values.',
					'An injected application boundary remains authoritative. Decision routing does not bypass human-entered triage, policy gates, append-only audit, or human handoff.',
					'Configured provider and validation failures record a failed classification and use the existing handoff path. A tie or conservative sensitivity result also requires handoff.',
					'Triage confidence is audit-only and is not a calibrated quality measure or an answer confidence threshold.'
				]
			},
			{
				title: 'Use image metadata and issue label suggestions',
				intro:
					'Images can select tags and subjects from separate curated vocabularies. Issue.suggestLabels() selects only from an optional repository vocabulary.',
				points: [
					'With a configured decision provider, selection can return many offered labels or no label. It never returns a label outside the supplied vocabulary.',
					'An absent vocabulary keeps free-label generation. An explicit empty vocabulary selects no values and does not call the decision provider.',
					'Image metadata selection uses the name, description, MIME type, and dimensions. The existing buffer parameter is unused and does not provide pixel or vision understanding.',
					'Generated image descriptions and alt text remain generative output. Keep decision probabilities separate from the existing generated-category confidence.',
					'Resolver and provider failures propagate. Do not turn them into an empty successful selection.'
				]
			},
			{
				title: 'Keep claim support in research until evidence is ready',
				intro:
					'Claim-support research tests a hybrid that preserves support status, matched evidence IDs, rationale, contradiction handling, uncertainty, and fallback behavior.',
				points: [
					'The research uses candidate-scoped evidence. Unsupported evidence in that set does not mean a claim is universally false.',
					'A production change needs live labeled evaluation, attribution evidence, rationale evidence, and a migration for mixed evidence consumers.',
					'Generation continues to extract claims and sources. Publication and governance policy stay unchanged.'
				]
			}
		],
		related: [
			{ label: 'AI methods and detailed decisions', href: '/docs/reference/ai-and-retrieval' },
			{ label: 'Authorization model', href: '/docs/reference/authorization' },
			{ label: 'Agents overview', href: '/docs/framework/agents' }
		]
	},
	{
		slug: 'testing',
		navTitle: 'Testing',
		eyebrow: 'Reference',
		title: 'Test through the same contracts applications use',
		lede: 'Use package test helpers, temporary databases, generated manifests, and focused component tests instead of replacing framework behavior with unrelated mocks.',
		plainEnglish:
			'Tests should exercise the real model, collection, permission, tenant, and component contracts at the narrowest useful level.',
		packages: ['smrt-vitest', 'smrt-core', 'smrt-ui'],
		sections: [
			{
				title: 'Start with the smallest real boundary',
				intro:
					'Unit-test pure model behavior directly. Use the collection and temporary database helpers for persistence. Add route or browser tests only when behavior crosses those interfaces.'
			},
			{
				title: 'Generate the manifest in tests',
				intro:
					'Scan the objects under test during test setup. Load consumed package manifests. Decorators, inheritance, interfaces, and migrations then behave as they do in the application build.'
			},
			{
				title: 'Test security decisions explicitly',
				intro:
					'Cover anonymous, permitted, denied, cross-tenant, sensitive-field, read-only-field, and agent-confirmation cases. A passing happy path is not evidence that the boundary fails closed.'
			}
		]
	},
	{
		slug: 'configuration',
		navTitle: 'Configuration',
		eyebrow: 'Reference',
		title: 'Configuration',
		lede: 'Keep framework and package settings in one typed configuration tree. Pass the applicable branch to collections, services, and generated runtimes.',
		plainEnglish:
			'Configuration tells each package how your application connects to databases, services, models, and runtime options. Secrets should remain references or environment values, not committed strings.',
		packages: ['smrt-config', 'smrt-core'],
		sections: [
			{
				title: 'Application configuration',
				intro:
					'Define the application defaults once. Package configuration can extend or override that tree without requiring each call site to interpret environment variables.'
			},
			{
				title: 'Build configuration',
				intro:
					'The Vite plugin scans local objects, merges consumed package manifests, writes generated types and routes, and makes the virtual web module available.'
			},
			{
				title: 'Safe configuration boundaries',
				intro:
					'Keep browser-safe values separate from server-only values. Resolve secrets through the secret provider at the boundary that uses them.',
				callout: {
					variant: 'warning',
					title: 'Anything the client bundle can read is public',
					body: 'A value that reaches browser configuration ships to every visitor, regardless of its name. Keep API keys, database URLs, and signing material in server-only configuration. Read them through the secret provider at the point of use.'
				}
			}
		]
	},
	{
		slug: 'decorators',
		navTitle: 'Decorators',
		eyebrow: 'Reference',
		title: 'Decorators',
		lede: 'Decorators add metadata that cannot be inferred safely from field defaults: interfaces, relationships, tenant scope, sensitive fields, reports, and other package behavior.',
		plainEnglish:
			'A decorator is a short note attached to a class or field. The scanner records that note in the manifest so migrations and runtimes make the same decision.',
		packages: ['smrt-core', 'smrt-tenancy', 'smrt-reports'],
		sections: [
			{
				title: '@smrt()',
				intro:
					'Marks a model for scanning and declares which actions appear in REST, MCP, WebMCP definitions, and CLI. Use include, exclude, and writable lists instead of exposing every method by accident.',
				points: [
					'A public method routes as a custom action by default only when every parameter is JSON-shaped. @method({ expose }) overrides that heuristic in both directions: expose: true routes the method anyway, and expose: false withholds it.',
					'previousQualifiedNames lists the deprecated qualified names (@package/name:ClassName) a moved or renamed class used to carry. Keep tableName explicit so the class keeps its table. Lookups by an old name resolve to the current class, and smrt db:migrate-qualified-names rewrites stored names when you ask it to.'
				]
			},
			{
				title: 'Relationships',
				intro:
					'Use foreignKey for a same-package relationship and crossPackageRef when the target comes from another package. The manifest records the target and the collection can batch-load named relationships.'
			},
			{
				title: 'Tenant scope',
				intro:
					'TenantScoped selects required, optional, or global behavior. The tenantId field decorator records the storage field used by automatic query interceptors.',
				points: [
					'allowSuperAdminBypass, on @TenantScoped or on tenantScoped inside @smrt(), lets withSuperAdminBypass lift tenant enforcement for that class. It defaults to false, so every other tenant-scoped class stays scoped to the caller tenant under the bypass.'
				]
			},
			{
				title: 'Recipes are declared beside the models',
				intro:
					'SmrtRecipe is a base class rather than a decorator: abstract, never persisted, and not marked with @smrt(). A recipe is a subclass with static id, label, models, nav, requires, and options, declared in the package that owns its models. The scanner reads those statics structurally and collects them into the manifest and knowledge recipes list. A cookbook, an application shell, or an agent can then add one named unit of functionality without every model in the package.'
			},
			{
				title: 'Report fields',
				intro:
					'smrt-reports adds group, time bucket, and measure decorators so aggregate specifications remain beside the report model.'
			}
		]
	},
	{
		slug: 'collections',
		navTitle: 'Collections',
		eyebrow: 'Reference',
		title: 'Collections and list()',
		lede: 'Collections are the typed entry point for creating, finding, listing, counting, and relating objects.',
		plainEnglish:
			'Use a normal list when you need real objects and their methods. Use select when a page or report only needs a few plain fields.',
		packages: ['smrt-core', 'smrt-tenancy'],
		visual: 'collections',
		pinnedVersion: REFERENCE_PINNED_VERSION,
		sources: [
			{ label: 'collection.ts', href: `${SMRT_TREE}/packages/core/src/collection.ts` },
			{ label: 'smrt-core AGENTS.md', href: `${SMRT_TREE}/packages/core/AGENTS.md` }
		],
		sections: [
			{
				title: 'Hydrated objects',
				intro:
					'list(), get(), and related reads normally turn rows into the correct object or STI subclass. Use include to batch-load named relationships without N+1 queries.'
			},
			{
				title: 'Projected rows',
				intro:
					'list({ select }) validates logical field names and returns precisely typed plain rows. Projection and relationship inclusion are intentionally separate modes.',
				code: `const rows = await items.list({\n  select: ['id', 'title', 'status'] as const,\n  where: { status: 'open' },\n  orderBy: 'created_at DESC',\n  limit: 50\n});`,
				filename: 'list-items.ts'
			},
			{
				title: 'A filter key carries its operator',
				intro:
					'Each where key is a field name with an optional space and operator. Equality is the default. Use the field names declared on the model. The collection converts them to database columns before it builds the statement. It validates each name against the model, so a typo reports the valid names instead of a SQL error.',
				filename: 'list-invoices.ts',
				code: `const overdue = await invoices.list({\n  where: {\n    status: 'open',                 // status = ?\n    'total >=': 100,                // total >= ?\n    'currency in': ['CAD', 'USD'],  // currency IN (?, ?)\n    'reference like': 'INV-2026-%', // reference LIKE ?\n    voidedAt: null                  // voided_at IS NULL\n  },\n  orderBy: 'created_at DESC',\n  limit: 50\n});`
			},
			{
				title: 'The operator set',
				intro:
					'Nine operators reach SQL: =, >, <, >=, <=, !=, in, not in, and like. A null value turns = into IS NULL and != into IS NOT NULL. An array value with no explicit operator is read as in.',
				points: [
					'in and not in require a non-empty array. An empty one is rejected rather than compiled into invalid SQL; listByIds([]) returns an empty list instead.',
					'like requires a string value, and you supply the % wildcards yourself.',
					'contains and dot-notation JSON paths such as metadata.userId are rejected at the API boundary because the SQL query builder cannot execute them. Use like for text matching.',
					'Fields marked @field({ sensitive: true }) are rejected as filter keys. Thus, a where clause cannot read a secret value one character at a time.',
					'Generated REST routes expose the same filters as field[op] query parameters. The operators are gt, gte, lt, lte, ne, in, and like. in takes a comma-separated list. not in has no query-parameter spelling.'
				]
			},
			{
				title: 'What a where clause cannot express',
				intro:
					'Conditions in one where object are joined with AND. There is no negated group, no nested condition, no subquery, and no join. OR exists only as the array form below. orderBy accepts a field name and a direction, not an expression.',
				points: [
					'A two-dimensional array of condition records is read as OR branches: the records inside one branch are ANDed, and each branch needs at least one condition. list(), count(), and facet reads accept it.',
					'Keys must be identifiers followed only by an optional supported operator. Expression text and dot-separated JSON paths are rejected, which keeps request-supplied filter names from reaching the SQL field position.'
				]
			},
			{
				title: 'collection.query() is the escape hatch',
				intro:
					'query(sql, params) runs SQL you wrote and hydrates the rows into the same objects list() returns, including STI subclass resolution. Use it for NOT EXISTS, joins, CTEs, and aggregates, and keep list() for everything it can already express.',
				filename: 'unbilled-orders.ts',
				code: `const unbilled = await orders.query(\n  \`SELECT o.* FROM orders o\n   WHERE o.status = ?\n     AND NOT EXISTS (\n       SELECT 1 FROM invoices i WHERE i.order_id = o.id\n     )\n   ORDER BY o.created_at DESC\n   LIMIT ?\`,\n  ['fulfilled', 100]\n);`,
				points: [
					'Names inside the SQL string are database columns. Returned rows are converted back to the model field names during hydration.',
					'Bind values as parameters; the placeholder style follows your database adapter. The collection does not parse the statement, so anything interpolated into the text is your own injection risk.',
					'Tenant scope is not added for you. A beforeQuery interceptor guards tenant-scoped models, and allowRawOnTenantScoped opts out of it deliberately — then the tenant predicate is yours to write.',
					'query() is documented for reads, but it can run a write. A statement that looks like a mutation invalidates this table in the read cache. Model hooks and save-time interceptors do not run.'
				]
			},
			{
				title: 'Reading many records at once',
				intro:
					'listByIds(ids) issues one IN query for each chunk of ids and returns hydrated objects. An empty array returns an empty list without touching the database, which is the graceful path an empty in filter refuses to take.',
				filename: 'batch-read.ts',
				code: `const items = await products.listByIds(ids);\nconst byId = new Map(items.map((item) => [item.id, item]));`,
				points: [
					'Result order is not guaranteed. Index the result by id when the caller needs its own ordering back.',
					'listByIds divides a long id list into chunks of at most 900, the size the framework relationship loaders use. A long array in a list() filter is not divided, and databases limit the bound parameters in one statement.',
					'count() uses the same where conversion as list() and never uses the read cache. Thus, a cached page and a fresh count can briefly disagree during the TTL window.'
				]
			},
			{
				title: 'Writes happen one statement at a time',
				intro:
					'create() and save() persist a single object per call; there is no bulk create on the collection. A loop of saves is a loop of round trips, and on a durable single-connection database each one commits on its own. Wrapping the loop in a transaction turns that into one commit.',
				filename: 'bulk-import.ts',
				code: `const db = await getDatabase({ type: 'sqlite', url: 'app.db' });\nif (!db.transaction) throw new Error('This adapter does not support transactions.');\n\nawait db.transaction(async (tx) => {\n  const products = await ProductCollection.create({ db: tx });\n  for (const row of rows) {\n    await products.create(row);\n  }\n});`,
				points: [
					'A collection accepts an initialized database instance as its db option. Give the same instance to a batch of collection writes to put them in one transaction.',
					'transaction() is an optional member of the adapter interface, so narrow it before calling; a bare call does not type-check under strict TypeScript.',
					'The callback result is the transaction result, and a thrown error rolls the whole batch back rather than leaving it half-applied.',
					'Nesting transaction() is adapter-specific: SQLite and PostgreSQL re-enter under a savepoint, while DuckDB and the JSON adapter throw. Pass the handle down instead of nesting.',
					'On single-connection adapters, a concurrent transaction waits its turn and rejects after transactionQueueTimeout — 30 seconds by default. Keep the batch bounded rather than holding one transaction open for a whole import.'
				]
			},
			{
				title: 'When raw SQL is the right batch tool',
				intro:
					'A set-based UPDATE or DELETE does in one statement what a read-modify-write loop does in several round trips per row. collection.query() runs it under the same caveats as any raw statement: model hooks, save-time interceptors, and embedding regeneration do not run.',
				points: [
					'Keep the loop when per-object hooks, embeddings, auditing, or change-feed entries have to run for each record.',
					'Reach for one statement when the change is purely columnar and none of that per-object work applies.',
					'Measure on your own adapter before choosing. The gap between the two depends on durability settings, latency to the database, and how much work each hook does.'
				],
				callout: {
					variant: 'note',
					title: 'No benchmark is published here on purpose',
					body: 'A transaction can greatly improve a durable file-backed database and have little effect on an in-memory database. It removes one commit for each row, not application work. One figure would apply to only one adapter and machine. Measure the deployment shape that you use.'
				}
			},
			{
				title: 'Tenant and cache behavior',
				intro:
					'Tenant interceptors run for list, get, count, and related reads. Read caching is opt-in; writes invalidate affected entries, while count always checks the database.'
			}
		],
		related: [
			{ label: 'Relationship loading', href: '/docs/reference/relationships' },
			{ label: 'Field naming', href: '/docs/reference/field-naming' }
		]
	},
	{
		slug: 'relationships',
		navTitle: 'Relationship loading',
		eyebrow: 'Reference',
		title: 'Loading related objects without N+1 queries',
		lede: 'Declared relationships load lazily one object at a time, or in batches for a whole page. Both paths fill the same per-object cache.',
		plainEnglish:
			'Reading a list and then reading the parent of each row inside a loop issues one query per row. Ask for the relationship when you list, and the collection fetches them together.',
		packages: ['smrt-core', 'smrt-tenancy'],
		pinnedVersion: REFERENCE_PINNED_VERSION,
		sources: [
			{ label: 'object.ts', href: `${SMRT_TREE}/packages/core/src/object.ts` },
			{ label: 'collection.ts', href: `${SMRT_TREE}/packages/core/src/collection.ts` }
		],
		sections: [
			{
				title: 'Where the extra queries come from',
				intro:
					'Listing 100 orders and then resolving the customer for each order inside the loop is 101 queries: one for the page and one per row. The count scales with the page size, so a small fixture hides it.',
				filename: 'n-plus-one.ts',
				code: `// One query for the page.\nconst page = await orders.list({ where: { status: 'open' }, limit: 100 });\n\n// One more for every row.\nfor (const order of page) {\n  const customer = await order.loadRelated('customerId');\n}`
			},
			{
				title: 'include batches the relationship rather than joining',
				intro:
					'list({ include }) hydrates the page first. Then, it queries each named relationship in bulk and puts the result in each object cache. One hundred orders and their customer need 2 queries instead of 101. There is no JOIN or single-statement fetch. Thus, N+1 becomes 1+K.',
				filename: 'eager-load.ts',
				code: `const page = await orders.list({\n  where: { status: 'open' },\n  include: ['customerId', 'lines'],\n  limit: 100\n});\n\nfor (const order of page) {\n  // Served from the primed cache; no further queries.\n  const customer = await order.getRelated('customerId');\n}`,
				points: [
					'A @foreignKey, @crossPackageRef, or @oneToMany relationship costs one query. A @manyToMany costs two: it scans the junction table, then hydrates the targets.',
					'Foreign-key values are de-duplicated before the batch query, so repeated parents cost one row, not one per child.',
					'IN lists are chunked at 900 values, so a very wide page issues a few queries per relationship instead of one oversized statement.',
					'include is available on list() and findAll(). get() has no include option — call a loader on the object it returns.',
					'include cannot be combined with select. A projection returns plain rows with nothing to attach a relationship to, and asking for both throws.'
				],
				callout: {
					variant: 'note',
					title: 'Fewer queries, not one query',
					body: 'include is a batch loader, not a JOIN. The page is fetched first. Then, each named relationship uses one more query, or two for a manyToMany relationship. This behavior removes the query for each page row. A page that requests multiple relationships still uses multiple queries.'
				}
			},
			{
				title: 'Three loaders, one cache',
				intro:
					'The loaders live on the object, take a relationship field name, and store what they resolve on that instance. A second call for the same field returns the cached value without querying.',
				points: [
					'loadRelated(fieldName) resolves one @foreignKey or @crossPackageRef and returns the object, or null when the key is empty.',
					'loadRelatedMany(fieldName) resolves a @oneToMany through the inverse foreign key on the target, or a @manyToMany through its junction table, and returns an array.',
					'getRelated(fieldName) reads the relationship metadata and dispatches to whichever of the two applies. Use it when the call site does not need to know which kind the field is.',
					'The cache is per instance. A freshly listed object starts empty unless include primed it, so re-listing does not carry loaded relationships forward.'
				]
			},
			{
				title: 'Loading stops at the tenant boundary',
				intro:
					'When a tenant-scoped object resolves a relationship into a different, non-null tenant, the loaders throw rather than returning the row. The check is a no-op for global objects and same-tenant reads, so it only fires on a genuine crossing.',
				points: [
					'Pass { allowCrossTenant: true } for deliberate cross-tenant work such as admin tooling or migrations.',
					'A later guarded call checks a cache that include initialized. Thus, eager loading cannot move a cross-tenant object past the guard.'
				]
			},
			{
				title: 'Where relationship declarations go wrong',
				intro:
					'Most relationship-loading surprises come from the declaration rather than the call site.',
				points: [
					'A @oneToMany needs an inverse @foreignKey on the target. When the target declares more than one, name it — @oneToMany(Target, { foreignKey: "ownerId" }) — and a stale name throws instead of quietly returning empty arrays.',
					'A @manyToMany needs its junction table named in through; a missing one throws.',
					'include takes relationship field names, not target class or table names.',
					'Loading inside a component that renders per row puts the loop back. Prime the relationship where the query is issued, then read it during render.'
				],
				links: [{ label: 'Collections and list()', href: '/docs/reference/collections' }]
			}
		],
		related: [
			{ label: 'Collections and list()', href: '/docs/reference/collections' },
			{ label: 'Profile relationships', href: '/docs/reference/profile-relationships' }
		]
	},
	{
		slug: 'profile-relationships',
		navTitle: 'Profile relationships',
		eyebrow: 'Reference',
		title: 'Typed relationships between profiles',
		lede: 'A ProfileRelationship is one directed row from one profile to another with a required type. A reciprocal type can write the inverse row for you, a third profile can give the pair context, and terms date it.',
		plainEnglish:
			'Two people, two organizations, or a person and an organization can be linked with a named meaning such as supplier or partner. The link is a record you can read from either side, date, and remove.',
		packages: ['smrt-profiles', 'smrt-tenancy'],
		pinnedVersion: SMRT_VERSION,
		sources: [
			{ label: 'smrt-profiles AGENTS.md', href: `${INSTALLED_TREE}/packages/profiles/AGENTS.md` },
			{
				label: 'ProfileRelationship.ts',
				href: `${INSTALLED_TREE}/packages/profiles/src/models/ProfileRelationship.ts`
			},
			{
				label: 'ProfileRelationshipType.ts',
				href: `${INSTALLED_TREE}/packages/profiles/src/models/ProfileRelationshipType.ts`
			},
			{
				label: 'ProfileRelationshipTerm.ts',
				href: `${INSTALLED_TREE}/packages/profiles/src/models/ProfileRelationshipTerm.ts`
			},
			{ label: 'Profile.ts', href: `${INSTALLED_TREE}/packages/profiles/src/models/Profile.ts` }
		],
		sections: [
			{
				title: 'One row, one direction',
				intro:
					'ProfileRelationship stores fromProfileId, toProfileId, and typeId as required foreign keys. Direction is part of the row: a supplier link from a mill to a shop is not one from the shop to the mill. The generated surfaces are REST list, get, create, and delete, MCP list and get, and the CLI.',
				points: [
					'fromProfileId and toProfileId reference Profile, so any subtype works: Person, Organization, or Bot.',
					'typeId references ProfileRelationshipType and must resolve; addRelationship throws when the slug has no type row.',
					'contextProfileId is an optional third Profile reference, and terms is a oneToMany to ProfileRelationshipTerm.',
					'tenantId is nullable with optional scope. Under an active tenant context the row belongs to that tenant. Outside a request, with no context, it stays global. A request from a caller with no tenant, outside a system or bypass context, reads only rows without an owner and writes no row of a tenant-scoped model, ownerless rows included.'
				]
			},
			{
				title: 'Types decide whether the inverse exists',
				intro:
					'A ProfileRelationshipType has a slug, a name, and a reciprocal flag that defaults to true. Nothing seeds type rows; create them with getOrCreateBySlug. When addRelationship saves a row for a reciprocal type, it looks up a handler by slug and runs it. The default handlers cover friend, spouse, partner, colleague, and sibling, and each calls addRelationship in the other direction. A reciprocal type with no handler writes one row only.',
				points: [
					'addRelationship checks exists(from, to, type) first, so repeating the call writes nothing and runs no handler.',
					'registerReciprocalHandler(slug, handler) adds or replaces a handler. The handler receives the from profile, the to profile, and the optional context profile.',
					'removeRelationship deletes the forward rows and, for a reciprocal type, the inverse rows of the same type, whether or not a handler exists. A handler that wrote a different type leaves that row for you to remove.',
					'Type rows carry no tenant column. Use the collection getBySlug for lookups; the static ProfileRelationshipType.getBySlug returns null.'
				],
				filename: 'relationship-types.ts',
				code: `import {\n  ProfileRelationshipType,\n  ProfileRelationshipTypeCollection\n} from '@happyvertical/smrt-profiles';\n\nconst types = await ProfileRelationshipTypeCollection.create({ db });\n\n// Directional: the mill supplies the shop; the shop does not supply the mill.\nawait types.getOrCreateBySlug('supplier', { name: 'Supplier', reciprocal: false });\n\n// Reciprocal with a shipped handler: adding one side adds the other.\nawait types.getOrCreateBySlug('partner', { name: 'Partner' });\n\n// Reciprocal with your own handler: the inverse is a different type.\nawait types.getOrCreateBySlug('client', { name: 'Client' });\nProfileRelationshipType.registerReciprocalHandler('client', async (from, to, context) => {\n  await to.addRelationship(from, 'supplier', context);\n});`
			},
			{
				title: 'Read from either side',
				intro:
					'Profile.getRelationships takes typeSlug and direction. The from direction returns rows this profile wrote, to returns rows that point at it, and all returns both. getRelatedProfiles returns the profiles on the other end of every row in both directions, once each.',
				points: [
					'getRelationshipsFrom() and getRelationshipsTo() are the generated oneToMany accessors; they return raw rows with no slug filter.',
					'ProfileRelationshipCollection has getFromProfile, getToProfile, getForProfile, and exists, each taking an optional type id rather than a slug.',
					'ProfileCollection.getRelationshipNetwork(profileId, { maxDepth }) walks related profiles breadth first and returns a Map from profile id to depth, starting with the seed profile at 0. The default depth is 2, and every type counts.',
					'ProfileRelationship.getTypeSlug() loads the type and returns its slug, or an empty string when the type is missing.',
					'A typeSlug that matches no type row is not an error: getRelationships passes an undefined type id and returns every relationship, and getRelatedProfiles inherits that.'
				],
				filename: 'read-relationships.ts',
				code: `import { ProfileCollection } from '@happyvertical/smrt-profiles';\n\nconst profiles = await ProfileCollection.create({ db });\nconst shop = await profiles.get('edmonton-shop');\nif (!shop?.id) throw new Error('missing organization');\n\n// Rows that point at the shop with the supplier type.\nconst supplierRows = await shop.getRelationships({ typeSlug: 'supplier', direction: 'to' });\n\n// The organizations on the other end of every partner row, once each.\nconst partners = await shop.getRelatedProfiles('partner');\n\n// The shop at depth 0 plus every profile within two hops, by any type.\nconst network = await profiles.getRelationshipNetwork(shop.id, { maxDepth: 2 });`
			},
			{
				title: 'Context names a third profile',
				intro:
					'The third argument to addRelationship is a context profile, stored as contextProfileId. The default friend, partner, and colleague handlers carry it to the inverse row; the spouse and sibling handlers drop it. No shipped query filters by context, so read the field from the rows you get back.',
				filename: 'context.ts',
				code: `// Two people are colleagues in the context of one organization.\nawait alice.addRelationship(bob, 'colleague', acme);\n\nconst [row] = await alice.getRelationships({ typeSlug: 'colleague', direction: 'from' });\nrow.contextProfileId; // acme.id`
			},
			{
				title: 'Terms date a relationship',
				intro:
					'A ProfileRelationshipTerm belongs to one relationship through relationshipId and records startedAt and an optional endedAt. A term is active when it has no end date or its end date is in the future. Terms carry no tenant column; they follow their relationship.',
				points: [
					'relationship.addTerm(startedAt, endedAt?) requires a saved relationship and throws without an id.',
					'relationship.endCurrentTerm(endedAt) ends the first active term, and getActiveTerm() returns it or null.',
					'term.end() defaults to now, and getDurationDays() measures to the end date, or to now while the term is open.',
					'ProfileRelationshipTermCollection adds getByRelationship, getActiveTerm, and getHistoricalTerms for ended terms.'
				],
				filename: 'terms.ts',
				code: `const [row] = await mill.getRelationships({ typeSlug: 'supplier', direction: 'from' });\n\nawait row.addTerm(new Date('2025-01-01'));\nconst active = await row.getActiveTerm(); // the open term\n\nawait row.endCurrentTerm(new Date('2025-12-31'));\nconst history = await row.getTerms(); // one ended term`
			},
			{
				title: 'What is not there',
				intro:
					'Relationships are between profiles, not tenants. Tenant in smrt-users has a name, a status, a description, the hierarchy fields, and the two cascade flags; it has no profile field. The only shipped link between the two packages is User.profileId. A relationship row carries one tenantId. A tenant-to-tenant partnership is therefore a pattern an application builds, for example one Organization profile per tenant, not a shipped feature. Permission resolution never reads a relationship, so relating two profiles changes nothing about who can see what.',
				callout: {
					variant: 'note',
					title: 'Verified by absence',
					body: 'These limits come from the shipped type declarations rather than from prose: no Tenant field references a Profile, and no permission layer references ProfileRelationship.'
				},
				links: [
					{ label: 'Authorization model', href: '/docs/reference/authorization' },
					{ label: 'Decide where data belongs', href: '/docs/foundations/tenants' }
				]
			}
		],
		related: [
			{ label: 'Relationship loading', href: '/docs/reference/relationships' },
			{ label: 'Decide where data belongs', href: '/docs/foundations/tenants' },
			{ label: 'Authorization model', href: '/docs/reference/authorization' },
			{ label: 'smrt-profiles', href: '/docs/reference/packages/smrt-profiles' }
		]
	},
	{
		slug: 'field-naming',
		navTitle: 'Field naming',
		eyebrow: 'Reference',
		title: 'camelCase in TypeScript, snake_case in the database',
		lede: 'Field names are converted to columns when a statement is built and converted back when a row is hydrated. Knowing which side of that boundary you are on removes most naming surprises.',
		plainEnglish:
			'Write the model in camelCase. The database stores snake_case. Everything generated from the model — REST, MCP, CLI — uses the TypeScript spelling, and only hand-written SQL uses column names.',
		packages: ['smrt-core'],
		pinnedVersion: REFERENCE_PINNED_VERSION,
		sources: [
			{ label: 'utils/naming.ts', href: `${SMRT_TREE}/packages/core/src/utils/naming.ts` },
			{ label: 'utils.ts', href: `${SMRT_TREE}/packages/core/src/utils.ts` },
			{ label: 'collection.ts', href: `${SMRT_TREE}/packages/core/src/collection.ts` }
		],
		sections: [
			{
				title: 'One rule, applied at the database boundary',
				intro:
					'Converting to a column inserts an underscore before each capital and lowercases the result. Converting back uppercases the letter after each underscore. The conversion runs where a query is built and where a row is hydrated; nothing else in the stack re-cases keys.',
				filename: 'Invoice.ts',
				code: `@smrt({ api: true })\nexport class Invoice extends SmrtObject {\n  customerId = '';  // column: customer_id\n  apiKey = '';      // column: api_key\n  totalCents = 0;   // column: total_cents\n}\n\n// Table name comes from the class: invoices`
			},
			{
				title: 'Where each spelling appears',
				intro:
					'Use column names in one location and field names in another. The correct name depends on whether the framework generated the surface or you wrote the SQL.',
				points: [
					'Model properties, where keys, orderBy fields, and select entries: the name declared on the class.',
					'Database columns, indexes, and constraints: snake_case.',
					'Generated REST request bodies, responses, and filter query parameters: the declared field name, as in ?status=open&total[gte]=100.',
					'Generated MCP tool input schemas: the declared field name.',
					'Generated CLI flags: --declaredFieldName, taken verbatim as a payload key, so a kebab-case spelling will not resolve to a field.',
					'SQL text passed to collection.query(): column names. The returned rows are hydrated back to field names.'
				]
			},
			{
				title: 'Table names follow a different rule',
				intro:
					'A separate conversion changes a class name to a table name. It splits only where a lowercase letter meets a capital. Then, it pluralizes the last word. Item becomes items, JournalEntry becomes journal_entries, and Currency becomes currencies.',
				points: [
					'An all-caps prefix has no lowercase-to-uppercase boundary, so the class APIKey becomes apikeys even though its apiKey field becomes api_key. The two conversions are not the same function.',
					'Set tableName on @smrt() when the derived name is not the one you want. There is no per-field column-name override — a column name always follows from the field name.'
				]
			},
			{
				title: 'Edge cases in the conversion',
				intro:
					'The conversion uses two small regular expressions, not a dictionary. Thus, some shapes have results that you can misremember.',
				points: [
					'Consecutive capitals are split individually: pdfURL becomes pdf_u_r_l. The round trip back to pdfURL is exact, but the column is harder to read and to type in hand-written SQL — prefer pdfUrl.',
					'A field the model declares in snake_case stays that way through hydration: a declared publish_date is returned as publish_date rather than being renamed to publishDate.',
					'The inherited system fields are literally snake_case in TypeScript too: created_at and updated_at, alongside id, slug, and context. Reading object.created_at and sorting by created_at DESC are both correct.',
					'Framework fields that start with an underscore keep the prefix through the column mapping, so _metaType addresses the _meta_type column.'
				],
				callout: {
					variant: 'note',
					title: 'Digits do not split a name',
					body: 'The conversion reacts only to capitals. Thus, version2 stays version2 instead of becoming version_2. A column named version_2 converts back to version_2 and not version2. Use a capital for the split, such as version2Payload, when you need the underscore.'
				}
			},
			{
				title: 'Filtering across the conversion',
				intro:
					'Query options take field names and are converted for you, which is also where a misspelling is caught.',
				points: [
					'where keys are validated against the model fields after conversion, so a typo reports the valid field names rather than failing as a SQL error.',
					'orderBy is converted as well, so createdAt DESC and created_at DESC both resolve to the same column.',
					'Fields marked sensitive are rejected as filter keys regardless of which spelling is used.',
					'list({ select }) takes field names and returns rows keyed by those same names, so a projection never leaks column spellings into page code.'
				],
				links: [{ label: 'Collections and list()', href: '/docs/reference/collections' }]
			}
		],
		related: [
			{ label: 'Collections and list()', href: '/docs/reference/collections' },
			{ label: 'Relationship loading', href: '/docs/reference/relationships' }
		]
	},
	{
		slug: 'interfaces',
		navTitle: 'Generated interfaces',
		eyebrow: 'Reference',
		title: 'REST, MCP, WebMCP, and CLI',
		lede: 'Each generated interface is a view over the capabilities declared on your object. They share metadata but can expose different action sets.',
		plainEnglish:
			'REST serves application clients, MCP serves connected agents, WebMCP serves agents in the browser page, and CLI serves people or scripts in a terminal.',
		packages: ['smrt-core', 'smrt-app-mcp', 'smrt-app-cli', 'smrt-web'],
		visual: 'surfaces',
		sections: [
			{
				title: 'REST',
				intro:
					'Generated SvelteKit routes use manifest schemas, writable-field policy, authentication, tenant scope, and operation permissions. Package pages show the representative route shape.'
			},
			{
				title: 'MCP',
				intro:
					'Tool names, descriptions, and JSON Schema inputs are generated from explicitly included model actions. Agent and persona tool ceilings can narrow what a principal may call.'
			},
			{
				title: 'WebMCP',
				intro:
					'The browser registers selected generated descriptors with document.modelContext. Calls use the signed-in page session and generated REST fetchers; the server remains the security boundary.'
			},
			{
				title: 'CLI',
				intro:
					'Application CLIs turn manifest resources into predictable commands and can add model-specific operations. The framework CLI also owns migration, scanning, generation, and introspection workflows.',
				points: [
					'smrt app <operation> owns the application lifecycle: install, setup, start, stop, recover, doctor, open, backup, export, import, migrate, worker, and dev or build. A generated project maps each package.json script to one of them instead of carrying copied scripts.',
					'smrt cookbook validate and smrt cookbook apply check a cookbook against the recipe manifests and create a project from it. smrt kitchen serves the planner on localhost and applies the cookbook it produces.'
				]
			}
		]
	},
	{
		slug: 'field-policies',
		navTitle: 'Field policy API',
		eyebrow: 'Reference',
		title: 'Field policy exports and semantics',
		lede: 'This page explains the @happyvertical/smrt-fields exports, object names, wire encoding, write validation, and result caches.',
		plainEnglish:
			'A policy row names one field of one object at one scope. These are the exact names, formats, and rules that row is checked against.',
		packages: ['smrt-fields', 'smrt-core', 'smrt-users'],
		sections: [
			{
				title: 'Entry points',
				intro:
					'The package root holds the model, the collection, the resolver, and the helpers. The /svelte subpath holds the eleven components and the browser-side helpers. /manifest exposes the generated manifest and /playground the shared playground module.',
				points: [
					'Models and collection: FieldPolicy, FieldPolicyCollection.',
					'Resolution: resolveFieldPolicy, resolveFieldPolicyExplained, resolveSurvivingTenantChainIds.',
					'Cache control: clearFieldPolicyCache, invalidateFieldPolicyCache, getFieldPolicyCacheTtlMs.',
					'Permissions: MANAGE_FIELD_POLICY_PERMISSION, PERSONALIZE_FIELD_POLICY_PERMISSION, FIELD_POLICY_PERMISSION_DEFINITIONS, ensureFieldPolicyPermissionsRegistered.',
					'Field helpers: isPolicyAddressableField, isRequiredField, isSensitiveField, isTransientField, getCodeDefault, buildCodeSeedDelta, buildCodeSeedVisibility, sanitizeFieldUIHints, assertDefaultValueMatchesFieldType.',
					'Control panel: buildFieldPolicySettingsCatalog, parseFieldPolicyCatalogQuery, fieldPolicyCatalogItemId.'
				],
				filename: 'src/lib/field-policy.ts',
				code: `import {\n  FieldPolicy,\n  FieldPolicyCollection,\n  MANAGE_FIELD_POLICY_PERMISSION,\n  resolveFieldPolicy,\n  resolveFieldPolicyExplained\n} from '@happyvertical/smrt-fields';\n\nimport {\n  createFieldInputRegistry,\n  FieldPolicyControlPanel,\n  FieldPolicyGearProvider,\n  ObjectForm,\n  policyToVisibleColumnIds\n} from '@happyvertical/smrt-fields/svelte';`
			},
			{
				title: 'Components in the /svelte subpath',
				intro:
					'Eleven components ship in the /svelte subpath, each with a matching Props type. They are layout-neutral: they contribute behavior and leave markup decisions to the application.',
				points: [
					'Form primitives: FieldPolicyProvider, PolicyField, ModeSwitch, AdvancedFields, FormHelp.',
					'Generated forms: ObjectForm, ObjectFormSourceProvider.',
					'Administration: FieldPolicyGearProvider, FieldPolicyGearButton, FieldPolicyEditor, FieldPolicyControlPanel.'
				]
			},
			{
				title: 'Naming an object',
				intro:
					'Every policy row and every resolve call names its object with the canonical qualified class name: the package name, a colon, then the class name. It is the same identifier the manifest uses, so it survives renames of tables and routes.',
				filename: 'object-refs.ts',
				code: `'@happyvertical/smrt-content:Article'\n'@happyvertical/smrt-commerce:Invoice'\n'@acme/app-objects:StarterAppSetting'`
			},
			{
				title: 'Two channels for a default value',
				intro:
					'defaultValue is the encoded channel: already JSON, exactly as the column stores it. defaultValueRaw is the plain channel: any value, always serialized. They are mutually exclusive and passing both throws, because one option cannot distinguish the string TBD from the encoded JSON string that contains it.',
				points: [
					'Generated write routes hand the request body straight to the constructor, so the wire contract has to stay encoded.',
					'setDefaultValue is the method-level plain channel.',
					'The sort column is displayOrder; the resolved output exposes it as order.'
				],
				filename: 'default-values.ts',
				code: `// Encoded channel — what a generated route or the gear posts\nnew FieldPolicy({ defaultValue: JSON.stringify('Net 30') });\n\n// Plain channel — what application code usually wants\nnew FieldPolicy({ defaultValueRaw: 'Net 30' });\n\n// Passing both throws; { defaultValue: 'Net 30' } is a parse error\n// whose message names defaultValueRaw.`
			},
			{
				title: 'What a write is validated against',
				intro:
					'Writes validate against the live object registry rather than a checked-in manifest file. An unknown object or field is rejected, a default is type-checked against the field type, and defaults are refused on transient, sensitive, and read-permission-gated fields.',
				points: [
					'System fields, relationship pseudo-fields, and single-table-inheritance meta storage fields are not policy-addressable.',
					'Required fields may only leave the basic tier when a usable default resolves, checked at write time and re-checked at resolution.',
					'locked may be written on app and tenant rows only.'
				]
			},
			{
				title: 'Generated surface',
				intro:
					'FieldPolicy generates create, update, and delete routes. Generated list and get are deliberately closed: the model is not tenant-scoped, so a browsable read would enumerate every tenant and user row. Reads happen through three collection actions or through the server-side resolver.',
				points: [
					'POST <collection>/resolve — resolveBatch, the context-scoped policy read used to bootstrap forms.',
					'POST <collection>/editor-state — getEditorState, the gear bootstrap.',
					'POST <collection>/policy-audit — policyAudit, the manage-gated organization roll-up.',
					'MCP is closed entirely. The generated CLI supports only create, update, and delete. A CLI command needs an API route, and the read routes do not exist. The collection configuration also closes the runtime CLI surface.'
				]
			},
			{
				title: 'Caching and invalidation',
				intro:
					'Resolved results are cached for a short TTL per database namespace, object reference, tenant, user, and hierarchy loader. The loader is part of the key because an injected loader yields a different ancestor chain and therefore different defaults and locks.',
				points: [
					'Saving or deleting a row invalidates every entry for that object, because a parent-tenant row affects each descendant.',
					'Policy rows do not ride the client change feed, so a browser learns about a change on its next resolve.',
					'Write-time validation resolves projected state outside the shared cache so a hypothetical result can never poison a real read.'
				]
			},
			{
				title: 'Version prerequisite',
				intro:
					'@happyvertical/smrt-fields is released in lockstep with the other packages and pins smrt-core, smrt-tenancy, smrt-ui, and smrt-users to its exact version. Install it at the same version as the other smrt packages. A mismatch installs a second object registry, and policy resolution stops recognizing your objects.',
				points: [
					'smrt-users is a required runtime dependency, not an optional one: the permission catalog and operation guard back every write and gear action.',
					'The usage-learning loop is available in the released smrt-fields package.'
				]
			}
		],
		related: [
			{ label: 'How resolution works', href: movedHref('fieldPolicyLayers') },
			{ label: 'Build a policy-aware form', href: movedHref('policyAwareForms') },
			{ label: 'Operate field policies', href: movedHref('fieldPolicyOperations') },
			{ label: 'smrt-fields package', href: '/docs/reference/packages/smrt-fields' },
			{ label: 'Security defaults', href: '/docs/reference/security' }
		]
	},
	{
		slug: 'versions',
		navTitle: 'Versions and support status',
		eyebrow: 'Reference',
		title: 'Versions and support status',
		lede: 'Use one exact framework release across the package tree, and read each package status before you adopt its surface.',
		plainEnglish:
			'Package pages show the release, implementation status, limitations, and source evidence that this site verified.',
		packages: ['smrt-core', 'smrt-ui', 'smrt-svelte'],
		pinnedVersion: REFERENCE_PINNED_VERSION,
		sources: [
			{ label: 'Framework package catalog', href: `${SMRT_TREE}/package.json` },
			{ label: 'smrt-ui package manifest', href: `${SMRT_TREE}/packages/smrt-ui/package.json` },
			{
				label: 'smrt-svelte package manifest',
				href: `${SMRT_TREE}/packages/smrt-svelte/package.json`
			}
		],
		sections: [
			{
				title: 'Use one exact release',
				intro:
					'All framework packages release together. Install the same exact version for every @happyvertical/smrt-* dependency. Do not mix exact and range versions.',
				points: [
					'A split package tree can load more than one ObjectRegistry singleton. Objects registered in one copy are then absent from the other copy.',
					'The package reference shows the verified release on every entry.',
					'The source link on a package page uses the matching release tag.'
				]
			},
			{
				title: 'Read the status before adoption',
				intro:
					'A stable package has a released implementation. A foundation package is a required core layer. A source-distribution package needs repository-specific installation. A not-implemented package is a published placeholder and must not be presented as working behavior.',
				points: [
					'Package notices state known limitations before the workbench tabs.',
					'Playground entries appear only when a package publishes or registers a working preview.',
					'Generated-interface tabs identify packages that do not define a representative resource.'
				]
			},
			{
				title: 'Use source evidence',
				intro:
					'Treat the package manifest, README, AGENTS.md, exported declarations, and package-owned Playground module as the canonical evidence for a released surface. This site links to that evidence instead of copying an upstream generator output by hand.'
			}
		],
		related: [
			{ label: 'Package Reference', href: '/docs/reference/packages' },
			{ label: 'UI Component Reference', href: '/docs/reference/components' },
			{ label: 'Generated interfaces', href: '/docs/reference/interfaces' }
		]
	},
	{
		slug: 'terminology',
		navTitle: 'Terminology',
		eyebrow: 'Reference',
		title: 'Terminology',
		lede: 'A short map of the words used throughout the framework and these docs.',
		plainEnglish:
			'These names describe different jobs. Keeping them distinct makes data, identity, and authority clear.',
		packages: [],
		sections: [
			{
				title: 'Object, collection, and manifest',
				intro:
					'An object is one typed record with behavior. A collection works with many objects. The manifest is the scanned description used by build tools and runtimes.'
			},
			{
				title: 'Tenant, user, profile, and membership',
				intro:
					'A tenant is a data and authority boundary. A user authenticates. A profile represents a person, organization, or agent in the product. A membership connects a user to a tenant.'
			},
			{
				title: 'Role, permission, and principal',
				intro:
					'A role groups permissions inside a tenant. A permission names an operation. A principal is the resolved identity and authority carried into a request, job, or agent call.'
			},
			{
				title: 'Agent, persona, and learning memory',
				intro:
					'An agent is executable behavior. A persona is one durable tenant-owned instance with its own instructions and tool ceiling. Learning memory stores outcome-scored experience for later recall.'
			},
			{
				title: 'SSR, hydration, and live collection',
				intro:
					'Server-side rendering supplies the first HTML and data. Hydration hands those rows to browser state. A live collection can then receive changes and replay offline writes.'
			}
		],
		related: [
			{ label: 'What is a SAADL?', href: '/docs/reference/saadl' },
			{ label: 'Generated interfaces', href: '/docs/reference/interfaces' }
		]
	}
];

export function getReferenceGuide(slug: string) {
	return referenceGuides.find((guide) => guide.slug === slug);
}
