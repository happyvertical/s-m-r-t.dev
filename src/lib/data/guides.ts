import { movedHref } from '$lib/data/doc-moves';
import type { GuideCallout } from '$lib/data/callouts';
import { TOOLING_PINNED_VERSION } from '$lib/data/tooling';
import { SMRT_VERSION } from '$lib/version';

const SMRT_TREE = `https://github.com/happyvertical/smrt/blob/v${SMRT_VERSION}`;

export interface GuideLink {
	label: string;
	href: string;
	/** Set for links that leave the documentation site. */
	external?: boolean;
}

export type TaskGuideFamilyId =
	| 'getting-started'
	| 'build-foundation'
	| 'add-interfaces'
	| 'add-modules'
	| 'connect-agents'
	| 'operate-and-ship';

export type GuideDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface TaskGuideMetadata {
	family: TaskGuideFamilyId;
	purpose: string;
	prerequisites: string[];
	difficulty: GuideDifficulty;
	/** Released framework version or supported range for this procedure. */
	supportRange: string;
	concepts: string[];
	relatedUi: GuideLink[];
	relatedModules: GuideLink[];
	relatedReference: GuideLink[];
	expectedResult: string;
}

export interface GuideSection {
	title: string;
	intro: string;
	points?: string[];
	code?: string;
	filename?: string;
	/** Language label shown on the code block. Defaults to TypeScript. */
	lang?: string;
	links?: GuideLink[];
	/** Optional admonition rendered after the section body. */
	callout?: GuideCallout;
}

export interface Guide {
	slug: string;
	navTitle?: string;
	eyebrow: string;
	title: string;
	lede: string;
	plainEnglish: string;
	packages: string[];
	/** Procedure and discovery metadata for pages in the task-guide library. */
	task?: TaskGuideMetadata;
	/** Released framework version every claim on the page was checked against. */
	pinnedVersion?: string;
	/** Canonical upstream documents an audit should re-read when this page ages. */
	sources?: GuideLink[];
	visual?:
		| 'app-model'
		| 'identity'
		| 'tenants'
		| 'surfaces'
		| 'learning'
		| 'mobile'
		| 'live'
		| 'webmcp'
		| 'agent-controls'
		| 'agent-legibility'
		| 'reports'
		| 'shell'
		| 'collections';
	sections: GuideSection[];
	/**
	 * Pages and source files a reader of this guide should be able to reach
	 * from the guide itself. Internal hrefs are ordinary site links; entries
	 * marked external open in a new tab.
	 */
	related?: { label: string; href: string; external?: boolean }[];
}

export type TaskGuide = Guide & { task: TaskGuideMetadata };

export function isTaskGuide(guide: Guide): guide is TaskGuide {
	return guide.task !== undefined;
}

export const foundationGuides: Guide[] = [
	{
		slug: 'objects-and-collections',
		navTitle: 'Model your application',
		eyebrow: 'Foundation 01',
		title: 'Start with an object and its collection',
		lede: 'Write a TypeScript class for something your app needs to keep. Its collection handles finding, listing, counting, and creating those records.',
		plainEnglish:
			'An object is one record, such as an Item or Invoice. Its collection is the place you work with many of those records.',
		packages: ['smrt-core', 'smrt-config', 'smrt-scanner'],
		visual: 'app-model',
		sections: [
			{
				title: 'Define the thing your app is about',
				intro:
					'Name the class after the thing people recognize: Item, Article, Place, Invoice, or Agent. Fields and useful behavior stay together.',
				points: [
					'Field defaults tell smrt what to store.',
					'Decorators add relationships, tenant scope, and public interfaces.',
					'The collection provides list, get, count, create, and related queries.'
				],
				filename: 'src/lib/objects/Item.ts',
				code: `import { ObjectRegistry, SmrtCollection, SmrtObject, smrt }\n  from '@happyvertical/smrt-core';\n\n@smrt({ api: true, mcp: true, cli: true })\nexport class Item extends SmrtObject {\n  title = '';\n  status = 'draft';\n}\n\nexport class ItemCollection extends SmrtCollection<Item> {\n  static readonly _itemClass = Item;\n}\n\nObjectRegistry.registerCollection('Item', ItemCollection);`
			},
			{
				title: 'Let the manifest carry the description',
				intro:
					'The scanner records the fields, relationships, methods, permissions, and package identity. Migrations and public interfaces all read that shared description.',
				points: [
					'Change the TypeScript object, regenerate the manifest, then migrate.',
					'Normal lists return objects; list({ select }) returns smaller plain rows.',
					'Use include for named relationships when you need full objects without N+1 queries.'
				]
			}
		],
		related: [
			{
				label: 'AI methods, object memory, and semantic search',
				href: '/docs/reference/ai-and-retrieval'
			}
		]
	},
	{
		slug: 'tenants',
		navTitle: 'Decide where data belongs',
		eyebrow: 'Foundation 02',
		title: 'Choose where data and authority belong',
		lede: 'A tenant is an organization or account boundary. It tells the app which data, members, and permissions belong together.',
		plainEnglish:
			'A tenant can be one customer account, a branch inside a larger organization, or a member of a network. You decide which shape matches the business.',
		packages: ['smrt-tenancy', 'smrt-users', 'smrt-profiles'],
		visual: 'tenants',
		sections: [
			{
				title: 'Use the relationship that matches the job',
				intro:
					'Tenant hierarchy, membership, and profile relationships answer different questions. Keeping them separate makes access rules clear.',
				points: [
					'Parent and child tenants describe organization: company, division, branch, or network member.',
					'A membership gives one user access to one tenant through one role.',
					'A profile relationship describes business meaning: supplier, client, partner, or representative. It links two profiles, not two tenants.'
				]
			},
			{
				title: 'Relate profiles, and let organizations be profiles',
				intro:
					'A profile relationship is one row from one profile to another with a named type. Organization, Person, and Bot are all Profile subtypes, so two organizations relate the same way two people do. The type is a record you create, and it is either reciprocal or directional. A relationship can also name a third profile as its context, and it can carry dated terms.',
				points: [
					'The framework ships inverse handlers for friend, spouse, partner, colleague, and sibling. Adding one side of those adds the other side for you.',
					'Supplier, client, and representative are types your application defines. Nothing seeds them, and a type without a handler writes only the side you asked for.',
					'A term dates a relationship: add one when it starts, end it when it stops, and read the active one later.'
				],
				filename: 'org-to-org.ts',
				code: `import {\n  ProfileCollection,\n  ProfileRelationshipTypeCollection\n} from '@happyvertical/smrt-profiles';\n\nconst types = await ProfileRelationshipTypeCollection.create({ db });\nawait types.getOrCreateBySlug('supplier', { name: 'Supplier', reciprocal: false });\n\nconst profiles = await ProfileCollection.create({ db });\nconst mill = await profiles.get('northern-mill');\nconst shop = await profiles.get('edmonton-shop');\nif (!mill || !shop) throw new Error('missing organization');\n\n// One directional row: the mill supplies the shop. No inverse is written.\nawait mill.addRelationship(shop, 'supplier');\n\n// Read it from the shop's side.\nconst suppliers = await shop.getRelationships({ typeSlug: 'supplier', direction: 'to' });`,
				links: [{ label: 'Profile relationships', href: '/docs/reference/profile-relationships' }]
			},
			{
				title: 'What a relationship does not do',
				intro:
					'A relationship records meaning, not authority: permission resolution reads the tenant cascade, the membership role, group roles, and overrides. A relationship is not one of those inputs, so nothing widens access just because two profiles are related. Tenant-to-tenant partnership is not a shipped feature either. The Tenant record has no profile field, and a relationship row carries one tenant id, not two. An application can give each tenant an organization profile and relate those profiles, but it writes and reads that link itself.'
			},
			{
				title: 'Make inheritance a choice',
				intro:
					'A parent must allow permission cascading and the child must accept it. A role can separately allow descendant authority. Nothing widens access just because two tenants are related.',
				filename: 'tenant-setup.ts',
				code: `const network = await tenants.create({\n  name: 'Northern Network',\n  cascadePermissions: true\n});\n\nconst chapter = await tenants.createChild(network.id, {\n  name: 'Edmonton Chapter',\n  inheritPermissions: true\n});`
			},
			{
				title: 'Put tenant scope on the model',
				intro:
					'Required scope means every row belongs to a tenant. Optional scope allows shared rows and tenant rows. Global models remain outside tenant filtering. The request session establishes the authorized tenant context. A profile relationship uses optional scope: it takes the active tenant when there is one. Outside a request with no context it stays global, while a request from a caller with no tenant, outside a system or bypass context, reads only global rows and writes no row of a tenant-scoped model, ownerless rows included.'
			}
		],
		related: [
			{ label: 'Profile relationships', href: '/docs/reference/profile-relationships' },
			{ label: 'Add people and accounts', href: '/docs/foundations/users-and-profiles' },
			{ label: 'smrt-profiles', href: '/docs/reference/packages/smrt-profiles' }
		]
	},
	{
		slug: 'users-and-profiles',
		navTitle: 'Add people and accounts',
		eyebrow: 'Foundation 03',
		title: 'Keep login records separate from people',
		lede: 'Users handle sign-in and sessions. Profiles represent the person, organization, or agent your product knows about.',
		plainEnglish:
			'A user answers “who signed in?” A profile answers “who or what is this in the product?” They are related, but they are not the same record.',
		packages: ['smrt-users', 'smrt-profiles'],
		visual: 'identity',
		sections: [
			{
				title: 'Use User for authentication',
				intro:
					'User owns authentication identity, account state, sessions, and the link to a profile. The session records the active tenant and the resolved permissions for each request.',
				points: [
					'One user can belong to more than one tenant.',
					'Switching tenants checks active membership and rotates the session.',
					'Access requests can become users, memberships, and tenants after approval.'
				]
			},
			{
				title: 'Use Profile for product identity',
				intro:
					'Profiles can represent people, organizations, bots, or public identities. They can exist before an account is created and can participate in typed, directional relationships.'
			},
			{
				title: 'Sign in through an identity provider',
				intro:
					'Declare one or more OIDC providers in configuration. Mount a login route and a callback route. The handlers own the protocol. Each login gets its own state, nonce, and PKCE verifier. The callback verifies state and the authorization-response issuer. It also verifies the signed ID token and nonce before it reads a claim.',
				points: [
					'The PKCE challenge method is always S256.',
					'An ID token with no email claim falls back to the provider UserInfo endpoint.',
					'On success the handler links an OIDC identity, resolves the user, and sets the normal session cookie.',
					'A failed login without a configured redirect returns a plain 401 rather than describing the account.'
				],
				filename: 'src/routes/auth/[provider]/callback/+server.ts',
				code: `import { createOidcCallbackHandler } from '@happyvertical/smrt-users/sveltekit';\n\nexport const GET = createOidcCallbackHandler({\n  db: { type: 'postgres', url: process.env.DATABASE_URL! },\n  successRedirect: '/dashboard'\n});`
			},
			{
				title: 'The first identity binding is a decision you make',
				intro:
					'A new provider identity can resolve to a person record that already has an owning user. Sign-in then stops before it creates an account, identity link, or session. This behavior is deliberate. Matching email addresses do not prove that the same person is behind both. An application with an invitation or approval workflow can authorize that first binding explicitly.',
				points: [
					'Return undefined to keep the fail-closed default, or null to reject the login outright.',
					'The framework reloads both records by id inside the same transaction rather than trusting what you returned.',
					'The provider must report the email as verified, and an identity that is already bound can never be rebound.',
					'A race can run the hook twice, so it has to be safe to repeat.'
				],
				filename: 'src/routes/auth/[provider]/callback/+server.ts',
				code: `import { ProfileCollection } from '@happyvertical/smrt-profiles';\nimport { createOidcCallbackHandler } from '@happyvertical/smrt-users/sveltekit';\n\nexport const GET = createOidcCallbackHandler({\n  db,\n  authorizeProfileOwner: async ({ claims, db, users }) => {\n    const approval = await findApprovedInvite({ db, email: claims.email });\n    if (!approval) return undefined; // keep the secure default\n\n    const profiles = await ProfileCollection.create({ db });\n    const profile = await profiles.get({ id: approval.profileId });\n    const user = await users.get({ id: approval.userId });\n    if (!profile || !user) return null; // reject a stale approval\n\n    return { profile, user };\n  },\n  successRedirect: '/dashboard'\n});`
			},
			{
				title: 'Sign in from a terminal',
				intro:
					'Command-line tools use the device-code flow. The CLI starts a request and receives a secret device code, a short code the person reads aloud or types, and a verification URL. The person approves it in an already signed-in browser, and the CLI polls until it can exchange its device code for a bearer token.',
				points: [
					'The device code is stored only as a hash; the short user code is what a human handles.',
					'The bearer token resolves to the same session context as a browser cookie, so permissions and tenant scope match.',
					'Approving is idempotent, and a request expires if nobody approves it in time.',
					'Because user codes are short, repeated failed approvals are rate limited per user.'
				],
				filename: 'src/routes/api/cli/auth/token/+server.ts',
				code: `import { createTerminalAuthTokenHandler } from '@happyvertical/smrt-users/sveltekit';\n\n// The CLI polls this until it answers approved, then stores the token.\nexport const POST = createTerminalAuthTokenHandler({ db });`
			},
			{
				title: 'Let the starter wire the common flow',
				intro:
					'smrt-start includes current session handling. Owner setup, the session layout load, sign-out, and the settings page are mounted from the framework packages as small files you can read and change.'
			}
		]
	},
	{
		slug: 'memberships-and-permissions',
		navTitle: 'Grant access',
		eyebrow: 'Foundation 04',
		title: 'Connect each user to a tenant and a role',
		lede: 'Memberships answer where someone has access. Roles collect the exact operations they may perform in that tenant.',
		plainEnglish:
			'A membership connects a user, a tenant, and a role. Permissions are named actions such as items.read or articles.publish.',
		packages: ['smrt-users', 'smrt-tenancy'],
		visual: 'identity',
		sections: [
			{
				title: 'Derive common permissions from the model',
				intro:
					'Public model operations contribute permission names. Sync the catalog after migration, then seed or assign roles with the permissions your app needs.',
				points: [
					'items.read covers list and get.',
					'items.create, items.update, and items.delete stay separate.',
					'Custom methods can add names such as articles.publish.'
				],
				filename: 'seed-access.ts',
				code: `import { runtime } from '$lib/server/smrt';\n\nawait syncPermissionCatalog(runtime.classOptions('Permission'));\n\nconst roles = await RoleCollection.create(runtime.classOptions('Role'));\nawait roles.seedSystemRoles({ seedPermissions: true });`
			},
			{
				title: 'Enforce the same decision at every entry point',
				intro:
					'Generated routes are authentication-gated and tenant-scoped. Custom SvelteKit actions, jobs, and in-process writes must also check the principal permission snapshot. assertOperationPermission derives the same names the catalog holds and refuses an operation whose name is not in it.',
				filename: 'src/routes/articles/+page.server.ts',
				code: `import { assertOperationPermission } from '@happyvertical/smrt-users';\nimport { runtime } from '$lib/server/smrt';\n\n// Throws OperationPermissionError (status: 403) unless the caller holds\n// articles.publish in the tenant that owns this article, or is running in\n// system or super-admin context. Map error.status to a response yourself.\nawait assertOperationPermission({\n  ...runtime.classOptions('Permission'),\n  collection: 'articles',\n  action: 'publish',\n  userId: locals.user.id,\n  tenantId: article.tenantId\n});`
			},
			{
				title: 'Postgres can check the same names on every row',
				intro:
					'A Postgres application can generate row-level security policies that check the same names. The request context publishes the resolved permissions to the database session. Each policy requires a tenant match and the applicable permission before a row operation. System context and super-admin sessions bypass these checks. Policy generation and application are deliberate steps. SQLite applications keep the catalog and guard but get no data-layer check.',
				links: [{ label: 'Authorization model', href: '/docs/reference/authorization' }]
			},
			{
				title: 'Some packages contribute their own permissions',
				intro:
					'A framework package can add named permissions to the same catalog. Field policy contributes two: fields.policy.manage for organization-wide administration and fields.policy.personalize for a principal maintaining only their own preferences.'
			}
		],
		related: [
			{ label: 'Authorization model', href: '/docs/reference/authorization' },
			{ label: 'Field policy operations', href: movedHref('fieldPolicyOperations') }
		]
	},
	{
		slug: 'pages-and-data',
		navTitle: 'Build pages and live data',
		eyebrow: 'Foundation 05',
		title: 'Load the first page on the server',
		lede: 'Use the active session and tenant context in a SvelteKit server load. Return serializable rows. Give control to the browser only when the page must stay live.',
		plainEnglish:
			'SvelteKit can send useful HTML with the first response. Hydration gives those same rows to the browser store, so it does not immediately fetch them again.',
		packages: ['smrt-svelte', 'smrt-web'],
		visual: 'live',
		sections: [
			{
				title: 'Keep initial reads in server load',
				intro:
					'The server can use the database, signed session, tenant, and permission snapshot directly. Return only the fields the page needs. Collections come from the runtime that src/lib/server/smrt.ts exports; runtime.getCollection() is request-scoped, so call it inside the load and never keep the result.',
				filename: 'src/routes/+page.server.ts',
				code: `import { runtime } from '$lib/server/smrt';\n\nexport const load = async ({ depends, locals }) => {\n  depends('smrt:items');\n  if (!locals.permissions.includes('items.read')) return { items: [] };\n\n  const items = await runtime.getCollection<Item>('Item');\n  const rows = await items.list({ limit: 50 });\n  return { items: rows.map(({ id, title, status }) => ({ id, title, status })) };\n};`,
				points: [
					'Generated API routes resolve collections the same way: each embeds a prelude that imports $lib/server/smrt and calls its runtime.getCollection(). A legacy getCollection or getSmrtConfig export there still wins for one release, with a deprecation warning; do not add one.'
				]
			},
			{
				title: 'Add a browser collection when the page needs it',
				intro:
					'Pass the server rows as initialData. The collection can then handle live invalidation, ETags, persistence, or offline writes without delaying the first render.'
			},
			{
				title: 'Use the shared application shell',
				intro:
					'AppShell from @happyvertical/smrt-svelte/app is the template root layout. One component composes Provider, ThemeProvider, the theme CSS, and AdminShell, which supplies responsive application chrome, tenant navigation, settings, focus tools, and activity surfaces. Domain packages can stay focused on their own working views.'
			}
		]
	},
	{
		slug: 'connect-interfaces',
		navTitle: 'Connect APIs, tools, and agents',
		eyebrow: 'Foundation 06',
		title: 'Choose which interfaces each object should have',
		lede: 'REST, MCP, WebMCP, and CLI can share one model description while exposing different operations to different audiences.',
		plainEnglish:
			'You choose what people, agents, browsers, and operators can do. smrt generates the repetitive route, tool, schema, and command wiring.',
		packages: ['smrt-core', 'smrt-app-mcp', 'smrt-app-cli', 'smrt-web'],
		visual: 'surfaces',
		sections: [
			{
				title: 'Expose only what each surface needs',
				intro:
					'A public HTTP API can be read-only while an internal CLI includes maintenance actions and an MCP server offers a narrow tool set.',
				points: [
					'REST routes and generated TypeScript clients.',
					'MCP and WebMCP tools with shared names and JSON Schema inputs.',
					'App-specific CLI resources and commands.',
					'Browser collections backed by the generated REST client.'
				]
			},
			{
				title: 'Treat WebMCP as a page surface',
				intro:
					'Register only the tools that apply to the current page. The tools use the signed-in browser session. The server remains responsible for authentication, tenant scope, writable fields, and permissions.'
			},
			{
				title: 'Find every surface on the package page',
				intro:
					'Each package page keeps its description, components, playground entries, REST surface, MCP and WebMCP tools, and CLI notes together.'
			}
		]
	}
];

export const capabilityGuides: Guide[] = [
	{
		slug: 'agent-legible-applications',
		navTitle: 'Agent-legible applications',
		eyebrow: 'Framework approach',
		title: 'Build an application agents can understand',
		lede: 'smrt describes the application at several layers. An agent can inspect declared domain logic, understand visible controls, and discover permitted operations. An exposed runtime bridge also lets the agent observe the active environment.',
		plainEnglish:
			'An agent receives bounded descriptions of the model, interface, and callable actions. The runtime bridge can also provide an active-environment view. The agent does not have to infer these details from files or rendered pixels.',
		packages: ['smrt-core', 'smrt-dev-mcp', 'smrt-ui', 'smrt-app-mcp'],
		visual: 'agent-legibility',
		sections: [
			{
				title: 'One application, four semantic views',
				intro:
					'Each registry answers a different question. Together they give people and agents a consistent map from what the product means to what this particular environment can do.',
				points: [
					'The domain manifest describes objects, fields, relationships, policies, and declared interfaces.',
					'When exposed, the runtime-environment registry describes which modules and capabilities are actually available in the active process.',
					'The control registry describes the visible form controls, their meaning, constraints, sensitivity, and state.',
					'MCP and WebMCP schemas describe the operations an agent may request at the current boundary.'
				]
			},
			{
				title: 'Compare what is declared with what is running',
				intro:
					'The runtime-environment registry is designed as a bounded bridge for development tooling. When a development MCP connection exposes that registry, an agent can compare workspace knowledge with the active process. The agent does not assume that a build artifact and its process agree.',
				points: [
					'Missing or stale registrations become diagnosable facts instead of mysterious runtime failures.',
					'Environment-specific modules and adapters can be discovered without hard-coding one deployment shape.',
					'The registry exposes capability metadata, not application records, credentials, principals, or tenant data.'
				],
				callout: {
					variant: 'version-added',
					title: 'Runtime bridge availability',
					body: `The current tooling reference is pinned to the released ${TOOLING_PINNED_VERSION} development MCP, which reads workspace and installed-package artifacts only. Treat runtime-environment awareness as available only when the installed development MCP explicitly exposes a runtime integration.`
				},
				links: [
					{ label: 'Development MCP and its runtime boundary', href: '/docs/tooling/dev-mcp' }
				]
			},
			{
				title: 'Use the same pattern in the visible interface',
				intro:
					'Agent-assisted forms make controls legible in the same way. A stable form and control identity replaces DOM position or visible wording, while descriptions, options, validation, and sensitivity travel with the control.',
				points: [
					'Chat, voice, tutorials, and tests can share one control description.',
					'Highlight, explain, and validate commands can help without changing a value.',
					'Staged changes keep the proposed value separate until a confirmed apply command.'
				],
				links: [
					{
						label: 'Try the agent-assisted form pattern',
						href: '/docs/capabilities/agent-assisted-forms'
					}
				]
			},
			{
				title: 'Awareness is not authority',
				intro:
					'Describing an environment or control does not grant permission to operate it. Development metadata remains separate from live data operations, and runtime calls still resolve through the application principal, tenant scope, field policy, and explicit confirmation rules.',
				points: [
					'The development MCP understands code and, when connected, bounded capability metadata; generated local MCP, hosted application MCP, and WebMCP perform permitted data operations.',
					'Secret values stay out of control descriptions and generated outputs.',
					'An application can expose a narrow tool set even when its model supports more operations internally.'
				]
			},
			{
				title: 'Why explicit registries beat reverse-engineering',
				intro:
					'A semantic contract is stable across layout changes, deployment shapes, and agent providers. The same metadata also improves documentation, accessibility, validation, testing, and generated interfaces, so making the application legible does not create a separate agent-only implementation.',
				points: [
					'Less duplicated integration code and fewer human/agent interface drift bugs.',
					'More reliable automation than filesystem, DOM, or screenshot guessing.',
					'One inspectable boundary for builders, operators, tests, chat, and voice experiences.',
					'Security hardening flows through the shared model and registries instead of being recreated per adapter.'
				]
			}
		],
		related: [
			{ label: 'Software as Agentic Domain Logic', href: '/docs/reference/saadl' },
			{ label: 'Agent-assisted forms', href: '/docs/capabilities/agent-assisted-forms' },
			{ label: 'The development MCP server', href: '/docs/tooling/dev-mcp' },
			{ label: 'WebMCP', href: '/docs/capabilities/webmcp' }
		]
	},
	{
		slug: 'agent-assisted-forms',
		navTitle: 'Agent-assisted forms',
		eyebrow: 'New UI capability',
		title: 'Let an agent help with a form',
		lede: 'smrt controls describe their identity, permitted operations, and page location to an adapter. The adapter can support chat, voice, tutorials, or tests. The description does not give the adapter unchecked page access.',
		plainEnglish:
			'An agent can find a field, explain it, highlight it, check it, or propose a value. The user still confirms changes, and secret or read-only fields remain protected.',
		packages: ['smrt-ui', 'smrt-svelte', 'smrt-chat'],
		visual: 'agent-controls',
		sections: [
			{
				title: 'Give every control a stable address',
				intro:
					'A form has a formId and each control has a controlId, usually taken from its name. That lets an adapter refer to profile.displayName or settings.notifications without guessing from DOM position or visible wording.',
				points: [
					'Controls publish their label, description, kind, options, constraints, and current validation state.',
					'A subject can connect a control to the record being edited.',
					'Public, personal, sensitive, and secret classifications travel with the control description.'
				]
			},
			{
				title: 'Help without changing anything',
				intro:
					'An adapter can list the controls in a form and use safe commands to focus, reveal, highlight, explain, or validate one of them. These commands help someone navigate the interface but do not change its values.',
				points: [
					'Highlight can point to the field being discussed in chat.',
					'Explain returns the control description, choices, and constraints to the adapter.',
					'Validate runs the same rule the visible form uses.'
				]
			},
			{
				title: 'Propose first, then ask',
				intro:
					'Staging records a proposed value separately from the live form. Applying, clearing, or undoing an agent change is always refused by default — only a human, through a real local click routed via executeLocalControlCommand, can confirm one — so the UI has a natural place for a review step.',
				points: [
					'Secret values are redacted and cannot be read or changed through the registry.',
					'Read-only, disabled, and non-writable controls reject mutation commands.',
					'Applications can supply a stricter policy for their own risk and permission rules.'
				]
			},
			{
				title: 'Connect the adapter your product uses',
				intro:
					'The registry deliberately does not know about a particular chat model, voice service, WebMCP transport, or DOM implementation. Your adapter translates a trusted tool call or tutorial step into the small command vocabulary.',
				filename: 'AgentAssistedProfile.svelte',
				code: `<script lang="ts">\n  import {\n    Form, FormGroup, Input,\n    createControlInteractionRegistry,\n    executeLocalControlCommand\n  } from '@happyvertical/smrt-ui/forms';\n  import { Button } from '@happyvertical/smrt-ui/ui';\n\n  const controls = createControlInteractionRegistry();\n\n  async function proposeDisplayName(value: string) {\n    await controls.execute({\n      action: 'stage',\n      identity: { formId: 'profile', controlId: 'displayName' },\n      value\n    }, { source: 'agent' });\n  }\n\n  // An agent-sourced apply is always refused, even with confirmed: true.\n  // Only a real click can confirm: forward its own event as local-gesture\n  // proof through executeLocalControlCommand.\n  async function confirmDisplayName(event: MouseEvent) {\n    await executeLocalControlCommand(controls, {\n      action: 'apply',\n      identity: { formId: 'profile', controlId: 'displayName' }\n    }, event);\n  }\n</script>\n\n<Form formId="profile" interactionRegistry={controls}>\n  <FormGroup label="Display name">\n    <Input name="displayName" />\n  </FormGroup>\n</Form>\n<Button onclick={confirmDisplayName}>Apply</Button>`
			},
			{
				title: 'Know where the boundary is today',
				intro:
					'The standardized controls, registry, safety policy, smrt Svelte form bridge, and interactive playground example are included. A product chooses and connects the chat or voice adapter that exposes these commands. The installation of both packages does not let smrt-chat control every form.'
			}
		],
		related: [
			{
				label: 'Agent-legible applications',
				href: '/docs/capabilities/agent-legible-applications'
			},
			{
				label: 'Canonical success-and-refusal demonstration',
				href: '/docs/ui#agent-addressable-components'
			},
			{
				label: 'Standalone Playground demonstration',
				href: '/playground?entry=agent-aware-form'
			},
			{ label: 'Control interaction contract', href: '/docs/reference/control-interaction' },
			{ label: 'WebMCP', href: '/docs/capabilities/webmcp' }
		]
	},
	{
		slug: 'learning-agents',
		navTitle: 'Learning agents',
		eyebrow: 'New capability',
		title: 'Agents learn—with boundaries',
		lede: 'smrt agents can recall useful strategies, measure outcomes, develop tenant-specific personas, and propose better instructions without silently rewriting their own authority.',
		plainEnglish:
			'Learning is opt-in. Before a run, an agent recalls confident memories. After the run, success strengthens them and failure weakens them. Human feedback can become a proposed persona update, but approval is a separate permissioned action.',
		packages: ['smrt-agents', 'smrt-personas', 'smrt-prompts', 'smrt-chat'],
		visual: 'learning',
		sections: [
			{
				title: 'Recall before, capture after',
				intro:
					'LearningMemory stores scoped episodes with confidence, success and failure counts, expiry, and optional time decay. Memory is isolated by agent type, durable instance, and tenant.',
				filename: 'InvoiceAgent.ts',
				code: `class InvoiceAgent extends Agent {\n  static override learning = {\n    minConfidence: 0.8,\n    scope: 'invoice-extraction'\n  };\n\n  async run() {\n    const strategy = this.recalledMemories[0]?.value\n      ?? await this.discoverStrategy();\n\n    this.stageLearning({ key: this.documentId, value: strategy });\n    if (!this.validated) this.reportLearningOutcome({ success: false });\n  }\n}`
			},
			{
				title: 'Personas make one agent class many durable workers',
				intro:
					'A tenant can create several AgentPersona records for one class. Each can have its own instructions, tool ceiling, principal, schedule, dispatch subscriber, and memory scope. The default persona preserves the old singleton identity for a non-destructive upgrade.'
			},
			{
				title: 'Adaptation stops at a human gate',
				intro:
					'Feedback reinforces memory automatically. A reflection runner may draft a DirectiveProposal, but it cannot activate the rewrite. A principal with personas.activate-directive must approve it, and the accepted text becomes a scoped prompt override.',
				callout: {
					variant: 'note',
					title: 'Boundaries: directive reflection vs weight fine-tuning',
					body: 'Persona reflection adapts instructions and prompt overrides under human approval. No weight or adapter tuning workshop ships in the smrt repository today: dataset export contracts (smrt-learning) are tracked in happyvertical/smrt#6185, and offline adapter tuning lives in the separate private smrt-training-studio repository.'
				}
			},
			{
				title: 'Agents can delegate without widening authority',
				intro:
					'The invoke-agent tool carries an immutable principal through worker calls. It intersects RBAC with agent and persona tool ceilings. Delegation depth has a maximum of three. Correlated completion events return to the conversation.'
			},
			{
				title: 'Which agents a tenant may run',
				intro:
					'Availability is a binding between a tenant and an agent class. It inherits down the tenant tree. The resolver merges manifest permission defaults under each explicit override. It checks ancestors for agents that the tenant did not enable. Each result identifies its local or inherited source. Direct reads of the binding rows answer a narrower question and skip this resolution.',
				points: [
					'Enable, disable, or clear an override per tenant and agent class.',
					'An override that is cleared falls back to inheritance rather than to off.',
					'Stored agent configuration is treated as sensitive and is sanitized before it reaches a browser.'
				]
			},
			{
				title: 'The host decides when an agent stops',
				intro:
					'An agent does not take over the process. Signal handling is optional for each instance. Thus, a server or job runner owns shutdown by default. A single-agent script can request signal handling explicitly. Schedules are declared with the agent and executed by the background job runner. Thus, the application selects the execution host instead of the agent model.'
			}
		],
		related: [
			{
				label: 'The remember() and recall() primitives underneath',
				href: '/docs/reference/ai-and-retrieval'
			}
		]
	},
	{
		slug: 'mobile',
		navTitle: 'Mobile',
		eyebrow: 'New capability',
		title: 'A real mobile foundation, not a webview',
		lede: 'smrt now shares offline behavior, authentication, network contracts, evidence capture, and presentation state across native Android and iOS apps.',
		plainEnglish:
			'smrt-mobile is Kotlin Multiplatform shared logic. smrt-android supplies Compose UI and Android adapters; smrt-ios supplies SwiftUI and Apple adapters. Your product keeps native UI while the hard stateful behavior stays consistent.',
		packages: ['smrt-mobile', 'smrt-mobile-contract', 'smrt-android', 'smrt-ios', 'smrt-users'],
		visual: 'mobile',
		sections: [
			{
				title: 'Offline is designed into the write path',
				intro:
					'A SQLDelight queue stores durable requests, replays them through a shared authenticated client, and uses idempotency keys so retrying a capture does not duplicate it. Offline packs are integrity-checked immutable snapshots with localized text resolution.'
			},
			{
				title: 'Native capabilities sit behind small seams',
				intro:
					'Barcode scanning, speech, on-device models, secure credential storage, location, evidence bytes, and auth launchers remain platform implementations of shared contracts.',
				points: [
					'Android: Compose, ML Kit, speech, Gemini Nano, Keystore, Custom Tabs.',
					'iOS: SwiftUI, VisionKit, Speech, Foundation Models, Keychain, ASWebAuthenticationSession.',
					'Shared: StateFlow presenters, session bootstrap, packs, evidence, networking, and queue policy.'
				]
			},
			{
				title: 'The server contract is part of the framework',
				intro:
					'smrt-users provides reusable /api/mobile handlers for brokered PKCE login, session bootstrap, device registration, and multipart upload. App-specific bootstrap data belongs in an explicit extras object.'
			}
		]
	},
	{
		slug: 'live-data',
		navTitle: 'Hydration and live data',
		eyebrow: 'New capability',
		title: 'Hydrate once, then stay current',
		lede: 'SvelteKit can render server data immediately, seed the same rows into browser collections, and keep them live without a duplicate loading pass.',
		plainEnglish:
			'Server rendering gives the first page. Hydration teaches the browser store what it already has. Change signals and a durable outbox handle what happens next—online or off.',
		packages: ['smrt-web', 'smrt-svelte', 'smrt-core'],
		visual: 'live',
		sections: [
			{
				title: 'Hydration is a handoff, not another fetch',
				intro:
					'Generated web collections are seeded from SvelteKit load data with a manifest hash and dependency key. The client can render immediately, preserve type information, and invalidate along normal SvelteKit conventions.'
			},
			{
				title: 'Live reads have a durable spine',
				intro:
					'Server writes append to _smrt_changes and emit an _events SSE stream. The browser subscriber resumes from a cursor, falls back to polling, and invalidates affected collections and relationships.',
				points: [
					'ETags avoid unchanged response bodies.',
					'Manifest hashes isolate incompatible persisted data.',
					'updateAvailable tells the app when code and stored client data disagree.'
				]
			},
			{
				title: 'Offline writes replay safely',
				intro:
					'The IndexedDB outbox coordinates across tabs with Web Locks and replays through the same idempotent sync-apply endpoint used by mobile. Conflict semantics and last-write-wins rules are explicit at the server boundary.'
			},
			{
				title: 'ORM hydration still matters too',
				intro:
					'On the server, normal list() calls hydrate database rows into the correct STI subclass with inherited fields and relationships. Use list({ select }) when you intentionally want plain projected rows and no object construction.'
			}
		]
	},
	{
		slug: 'webmcp',
		navTitle: 'WebMCP',
		eyebrow: 'New capability',
		title: 'Your web app becomes an agent tool surface',
		lede: 'smrt generates WebMCP tools from the model actions and field metadata that MCP uses. It registers the tools with the browser. In-page agents can then discover and invoke the tools.',
		plainEnglish:
			'In a browser with WebMCP support, your page can advertise useful application actions to an AI agent. Those actions still run as the signed-in page user through the generated REST API, so existing authentication, tenant, permission, and field policies remain in charge.',
		packages: ['smrt-web', 'smrt-core', 'smrt-app-mcp', 'smrt-svelte'],
		pinnedVersion: SMRT_VERSION,
		visual: 'webmcp',
		sections: [
			{
				title: 'One tool vocabulary, in the server and the page',
				intro:
					'The core descriptor builder emits the same stable tool names, descriptions, and JSON Schema inputs for Node MCP and browser WebMCP. A product_list tool means the same thing on both surfaces; list and get are marked with the WebMCP read-only hint.',
				points: [
					'One generated descriptor per exposed collection action.',
					'CRUD tools cover list, get by ID or slug, create, update, and delete.',
					'Unsupported browsers and server rendering safely receive a no-op disposer.'
				]
			},
			{
				title: 'Register only the tools this page should offer',
				intro:
					'Pass the generated web tool definitions to registerWebMcpTools. Omitting an exposure policy is deliberate: it registers read-only tools only. The returned disposer removes every registration together.',
				filename: 'webmcp.client.ts',
				code: `import { webMcpToolDefinitions } from '@happyvertical/smrt-virt-web';
import { registerWebMcpTools } from '@happyvertical/smrt-web';

// Omitting an exposure policy registers read-only tools only.
const dispose = registerWebMcpTools(webMcpToolDefinitions);

// Remove this page's tools when the surface unmounts.
dispose();`
			},
			{
				title: 'Opt into more than read-only',
				intro:
					'Name the effects a page may register, prefix its tool names to avoid collisions between two Providers on one page, and cap how many tools one call may register. No implicit budget applies to a whole-manifest read registration.',
				filename: 'webmcp.client.ts',
				code: `registerWebMcpTools(webMcpToolDefinitions, {
  effects: ['read', 'write', 'destructive'],
  namespace: 'admin',
  maxTools: 32
});`
			},
			{
				title: "A component's own tool follows the same policy",
				intro:
					"useWebMcpTool registers one hand-written tool for a component's lifetime and routes it through smrt-web's registerWebMcpBespokeTool, so the same fail-closed classification filters it. A spec with no annotations, or whose annotations leave its effect undeclared, classifies destructive, non-idempotent, and open-world. It is excluded unless the policy allows destructive. The policy is the nearest Provider's webmcp.effects. The hook's own effects option applies only when no Provider ancestor declares a policy. An explicit Provider policy always wins, even a narrower one.",
				points: [
					"namespace and maxTools never apply to a bespoke tool. The author already chose a stable name, and one tool never counts against a generated set's budget.",
					'The generated Form webmcp tool declares itself write-class, never destructive. It falls back to a read and write policy only when no ancestor Provider declares webmcp.effects.',
					"On a browser without WebMCP, or when policy excludes the tool's effect, the call is a no-op and its disposer is inert."
				],
				filename: 'OrderTable.svelte',
				lang: 'svelte',
				code: `<script lang="ts">
  import { useWebMcpTool } from '@happyvertical/smrt-svelte';

  let { rows } = $props();

  // readOnlyHint declares a read effect. Leave annotations out and the
  // tool classifies destructive and is excluded under the read-only default.
  useWebMcpTool(() => ({
    name: 'orders_visible_count',
    description: 'How many orders the table currently shows',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: async () => String(rows.length)
  }));
</script>`
			},
			{
				title: 'Declare an interaction as data',
				intro:
					'defineIntent, from the dependency-free @happyvertical/smrt-web/intents entry, declares a component-owned interaction in a .ts sidecar as plain data. The declaration names an id, a description, an optional capability, and a target: one browser registry — control or dataSurface — and what the intent does there. Call it at module scope with one object literal of literal values: no spreads, identifiers, conditionals, or computed keys. That static form is what a scanner reads without evaluating the module; anything computed keeps using useWebMcpTool.',
				points: [
					'Ids are lowercase and dot-namespaced with at least two segments. The WebMCP tool name is the id with . and - replaced by _. An id resolving into the reserved smrt_ui_ prefix is rejected. So is a second id that derives a tool name an already declared intent derives.',
					'capability resolves through the same fail-closed rule as every other declaration: omitted entirely, an intent classifies destructive, non-idempotent, and open-world.',
					"The no-REST invariant: the declaration has no execute, fetch, url, route, endpoint, or method field and no field of function type. defineIntent rejects unknown keys and non-JSON values at runtime, and the tool's execute is constructed from target — no author-supplied callable ever runs."
				],
				filename: 'OrderTable.intents.ts',
				code: `import { defineIntent } from '@happyvertical/smrt-web/intents';

export const nextPageIntent = defineIntent({
  id: 'orders.next_page',
  description: 'Advance the orders table by one page',
  capability: { effect: 'read', idempotent: false, openWorld: false },
  target: { registry: 'dataSurface', controlId: 'next-page', kind: 'table' }
});`
			},
			{
				title: 'Bind it to what is mounted',
				intro:
					"useViewIntent binds a declared intent to this component's mounted registry identity for exactly the component's lifetime. The identity is formId and controlId for a control intent, or surfaceId and kind for a data-surface one, with an optional subject for record-qualified identity. Registries come from the nearest Provider's WebMCP UI context or an explicit controlRegistry or dataSurfaceRegistry override; with neither, the binding is a silent no-op. Registration goes through registerWebMcpBespokeTool, so the intent inherits the policy above. Execution dispatches exactly one registry command as source: 'agent'. Staged review, the trusted local-gesture requirement, sensitivity, and writability apply unchanged, and there is no path to REST.",
				points: [
					"An identity whose shape does not match the intent's declared target, or that contradicts an identity the declaration pinned, throws. That is an author error, not an environment difference.",
					'The compiler is imported from the /intents entry, so binding an intent never pulls the client-data engine into the page.',
					"The six fixed smrt_ui_ tools are unchanged; intents sit above them. A derived name can still collide with a generated model tool or, under a custom UI prefix, with a fixed UI tool. Keep an intent's first id segment out of your model names, or give the generated set a namespace."
				],
				filename: 'OrderTable.svelte',
				lang: 'svelte',
				code: `<script lang="ts">
  import { useViewIntent } from '@happyvertical/smrt-svelte';
  import { nextPageIntent } from './OrderTable.intents';

  // The identity shape must match the declared target registry:
  // { surfaceId, kind } for a data-surface intent.
  useViewIntent(nextPageIntent, {
    identity: { surfaceId: 'orders', kind: 'table' }
  });
</script>`
			},
			{
				title: 'The page session is the security boundary',
				intro:
					"A generated model tool executes over the generated REST fetchers as the authenticated page user. A declared interaction has no path to REST at all, and a component tool runs only the code its author wrote. If that code calls the application's routes, the same server checks apply; if it does not, there is no server round-trip to fail closed. REST authentication, tenant gates, writable-field rules, sensitive-field policy, and operation permissions are enforced in their existing server boundary rather than copied into browser tool code. The exposure policy above is a capability choice, not an authorization boundary.",
				links: [
					{
						label: 'Exposure is not authorization',
						href: '/docs/framework/agents#exposure-is-not-authorization'
					}
				]
			}
		],
		related: [
			{ label: 'Agents overview', href: '/docs/framework/agents' },
			{ label: 'One vocabulary, four projections', href: '/docs/framework/agents#one-vocabulary' },
			{ label: 'State, not the screen', href: '/docs/framework/agents#state-not-screen' },
			{ label: 'UI overview', href: '/docs/ui' }
		],
		sources: [
			{
				label: 'smrt-web package instructions',
				href: `${SMRT_TREE}/packages/smrt-web/AGENTS.md`,
				external: true
			},
			{
				label: 'smrt-svelte package instructions',
				href: `${SMRT_TREE}/packages/smrt-svelte/AGENTS.md`,
				external: true
			},
			{
				label: 'smrt-web package README',
				href: `${SMRT_TREE}/packages/smrt-web/README.md`,
				external: true
			}
		]
	},
	{
		slug: 'reports',
		navTitle: 'Reports',
		eyebrow: 'New package',
		title: 'Reports are durable read models',
		lede: 'smrt-reports turns repeated aggregate questions into materialized, tenant-aware smrt models that can rebuild, refresh incrementally, and run on a schedule.',
		plainEnglish:
			'Define how rows group and which measures to calculate. smrt compiles the aggregate, stores the result in an ordinary report table, and tracks refresh runs, watermarks, locks, and schedules.',
		packages: ['smrt-reports', 'smrt-jobs', 'smrt-tenancy'],
		visual: 'reports',
		sections: [
			{
				title: 'Declare the question beside the model',
				intro:
					'Report decorators describe dimensions, time buckets, and measures. The compiler produces a portable aggregate spec; the SDK query builder owns SQL generation.',
				filename: 'DailySalesReport.ts',
				code: `@report({ source: Sale, refresh: 'incremental' })\nclass DailySalesReport extends SmrtReport {\n  @timeBucket({ source: 'soldAt', unit: 'day' })\n  day = new Date();\n\n  @groupBy({ source: 'tenantId' })\n  tenantId = '';\n\n  @sum({ source: 'total' })\n  revenue = 0.0;\n}`
			},
			{
				title: 'Incremental refresh recomputes affected groups',
				intro:
					'A source watermark finds changed rows. smrt recomputes the groups those rows belong to and removes empty groups, avoiding the correctness traps of applying aggregate deltas blindly.'
			},
			{
				title: 'Operations are visible and recoverable',
				intro:
					'Runs, watermarks, locks, refresh tasks, and schedules are schema-managed system models. Cron and on-change refreshes use the existing jobs runtime rather than inventing a second queue.',
				points: [
					"The reports.materialized recipe declares those bookkeeping tables. An application's own @report classes are not listed because they belong to the application."
				]
			},
			{
				title: 'Runtime reports are data, not code',
				intro:
					'A materialized report is stored rows, refreshed by jobs. A runtime report is the other trade. It is a declarative RuntimeReportSpec stored as a RuntimeReport row, compiled for the running principal on every run; result rows are never persisted. parseRuntimeReportSpec accepts a closed grammar with no SQL, expressions, joins, tables, or tenants. compileRuntimeReportSpec resolves it against a server-owned source allow-list, the field policy, the live permissions, and a fail-closed tenant predicate.',
				points: [
					'The assistant tools for runtime reports, reports.runtime.*, live in smrt-chat; the materialized set is read through reports.query and reports.refresh from smrt-agents.',
					'A runtime report is saved only after a person confirms it.'
				]
			}
		]
	},
	{
		slug: 'application-shell',
		navTitle: 'AdminShell',
		eyebrow: 'New capability',
		title: 'The admin app shell is already designed',
		lede: 'AppShell composes Provider, ThemeProvider, and AdminShell into one root layout. AdminShell gives smrt applications a responsive four-edge workspace with tenant navigation, settings, focus tools, status, and live activity feeds.',
		plainEnglish:
			'The shell owns application chrome so each domain package can focus on its working surface. A manifest can build tenant navigation on the server; live jobs and changes can feed activity without coupling the shell to a transport.',
		packages: ['smrt-svelte', 'smrt-ui', 'smrt-template-sveltekit'],
		visual: 'shell',
		sections: [
			{
				title: 'AppShell is the composed entry',
				intro:
					'The template root layout is AppShell from @happyvertical/smrt-svelte/app. It wraps Provider, ThemeProvider, the theme CSS, and AdminShell, takes a small explicit nav, and exposes nav and dock slots. Its Provider registers the generated read-only WebMCP tools when the browser exposes modelContext. The same subpath holds OwnerSetupForm, ShellSettingsPage, and RuntimeDiagnosticsWebMcp, which the template mounts on its setup and settings routes. The subpath is browser-only and imports nothing from the server or from $app.',
				filename: 'src/routes/+layout.svelte',
				lang: 'svelte',
				code: `<script lang="ts">
  import { page } from '$app/state';
  import { webMcpToolDefinitions } from '@happyvertical/smrt-virt-web';
  import { AppShell } from '@happyvertical/smrt-svelte/app';
  import type { ShellNavItem } from '@happyvertical/smrt-svelte/workspace';

  let { data, children } = $props();

  const settingsHref = '/settings';

  const nav: ShellNavItem[] = [
    { href: '/', label: 'Items', description: 'The example smrt object' },
    { href: settingsHref, label: 'Settings', description: 'Workspace layout and shortcuts' }
  ];

  const webmcp = $derived(
    typeof document !== 'undefined' && 'modelContext' in document
      ? { definitions: webMcpToolDefinitions, basePath: '/api', effects: ['read'] as const }
      : false
  );
</script>

<AppShell
  title="smrt app"
  {webmcp}
  {nav}
  currentHref={page.url.pathname}
  runtimeDiagnostics={data.session.authenticated}
  {settingsHref}
>
  {@render children()}
</AppShell>`,
				points: [
					'runtimeDiagnostics, on for signed-in sessions, owns exactly one additional read-only tool, smrt.runtime.diagnostics.read, which fetches the mounted diagnostics route as the page user.',
					'Generated REST routes do not create pages. Add each human-facing route to nav explicitly.'
				]
			},
			{
				title: 'Four edges, four scopes',
				intro:
					'Top, left, right, and bottom panels have explicit geometry and responsive presentation. App, tenant, focus, and system scopes make ownership legible instead of accumulating one giant sidebar.'
			},
			{
				title: 'Navigation comes from the manifest',
				intro:
					'tenantNavFromManifest groups resources by package and filters them by permitted resources. Build it in +layout.server.ts and the first render arrives with the correct navigation—no client fetch required.',
				points: [
					'Collections, internal and test classes, and anything without a REST list route are dropped.',
					'A subtype that shares its parent collection is dropped, because the shared endpoint is already polymorphic.',
					'permittedResources filters by role, expanding through inheritance so a permitted subtype keeps the link it routes through.',
					'Sections and items are sorted, so reordering the manifest never reshuffles the sidebar.'
				],
				filename: 'src/routes/+layout.server.ts',
				code: `import { tenantNavFromManifest } from '@happyvertical/smrt-svelte/workspace';\nimport { manifest } from '$lib/manifest';\n\nexport const load = async ({ locals }) => ({\n  nav: tenantNavFromManifest(manifest, {\n    permittedResources: locals.permittedResources,\n    sectionHints: { '@happyvertical/smrt-content': 'Content' },\n    basePath: ''\n  })\n});`
			},
			{
				title: 'Activities accept any transport',
				intro:
					'Jobs, polling, SSE, WebSockets, and application events all adapt into one activity registry. The shell itself stays transport-agnostic and SSR-safe.'
			},
			{
				title: 'AdminShell is the surface to build on',
				intro:
					'Earlier releases shipped a sidebar-and-inspector WorkspaceShell and a role-driven RoleShell. The four-edge AdminShell replaced both, and those primitives are no longer exported. Focus tools now live on the shell. The previous dock stays available on a separate legacy subpath. An existing application can migrate one screen at a time.'
			}
		]
	},
	{
		slug: 'collection-reads',
		navTitle: 'Collection reads',
		eyebrow: 'Core improvement',
		title: 'Lists can be smaller, faster, and safer',
		lede: 'Collection reads now cover projections, eager relationships, caching, tenant-safe counts, and polymorphic hydration with clearer contracts.',
		plainEnglish:
			'Use a normal list when you want real objects and their methods. Use select when you only need a few columns. The type system tells you which shape comes back.',
		packages: ['smrt-core', 'smrt-tenancy'],
		visual: 'collections',
		sections: [
			{
				title: 'Projection avoids unnecessary hydration',
				intro:
					'list({ select }) validates logical smrt field names, maps them to database columns, blocks sensitive and permission-gated fields, and returns precisely typed plain rows.',
				filename: 'list-open-tasks.ts',
				code: `const rows = await tasks.list({\n  select: ['id', 'title', 'accountId'] as const,\n  where: { status: 'open' },\n  orderBy: 'created_at DESC',\n  limit: 50\n});\n\n// Array<{ id; title; accountId }>, not Task[]`
			},
			{
				title: 'Hydrated lists keep object behavior',
				intro:
					'Without select, rows become the correct model or STI subtype. include eagerly loads named relationships in batches to avoid N+1 work. Projection and include are intentionally mutually exclusive.'
			},
			{
				title: 'Read caching is explicit',
				intro:
					'Models or individual list/get calls can opt into TTL caching, including cross-process storage. Writes invalidate affected entries. count always goes to the database and now runs the same tenant interceptors as list.'
			}
		]
	},
	{
		slug: 'field-policy-layers',
		navTitle: 'Field policies',
		eyebrow: 'Field policies 01',
		title: 'Defaults and visibility resolve in layers',
		lede: 'A field policy sets the field label, initial visibility, default value, and help text. The code states a starting arrangement. An organization can adapt it. A person can adapt it again for one account.',
		plainEnglish:
			'The form your code ships is a starting point, not a final answer. An organization can change field visibility or set a default for all users. An individual can make the same changes for one account. These changes do not require code edits.',
		packages: ['smrt-fields', 'smrt-core', 'smrt-users', 'smrt-tenancy'],
		sections: [
			{
				title: 'Seed the arrangement next to the model',
				intro:
					'@field({ ui }) records presentation hints beside the field they describe. They ride the manifest under the field’s _meta.ui, reach the browser in generated collection definitions, and have no schema, persistence, or security effect. The field description becomes the starting help text. The class-level ui.description round-trips through the manifest as the seed for form-level help, but nothing reads it for you — a host passes it to FormHelp.',
				points: [
					'basic seeds the field into the tier shown before the advanced disclosure.',
					'group, order, and locked carry the grouping key, sort order, and an initial organization lock.',
					'Cold-start rule: an object with no basic markers renders every field basic; once any field is marked, unmarked fields start advanced.'
				],
				filename: 'src/lib/objects/Invoice.ts',
				code: `import { field, smrt, SmrtObject } from '@happyvertical/smrt-core';\n\n@smrt({\n  api: { include: ['list', 'get', 'create', 'update'] },\n  ui: { label: 'Invoices', description: 'Bills you send to a customer.' }\n})\nexport class Invoice extends SmrtObject {\n  @field({\n    required: true,\n    description: 'Who the invoice is addressed to.',\n    ui: { basic: true, order: 1 }\n  })\n  customerName = '';\n\n  @field({\n    description: 'Payment terms printed on the invoice.',\n    ui: { basic: true, order: 2 }\n  })\n  terms = 'Net 30';\n\n  @field({\n    description: 'Internal note for the accounts team.',\n    ui: { group: 'Accounting', order: 10 }\n  })\n  internalNote = '';\n}`
			},
			{
				title: 'Four layers merge into one answer',
				intro:
					'Resolution runs low to high: the code seed, app rows, tenant chain, and signed-in user. Each stored row is sparse. A column with a NULL value inherits from the layer below it. Thus, a default change does not require repeated label, help, or visibility values.',
				points: [
					'resolveFieldPolicy returns the merged policy for one object.',
					'resolveFieldPolicyExplained returns the same result plus the ordered per-layer contributions, so a gear or admin view never re-derives precedence itself.',
					'Without a db the resolver returns the code seed alone, which is the correct answer for a page that has no policy store yet.'
				],
				filename: 'src/lib/server/article-policy.ts',
				code: `import {\n  resolveFieldPolicy,\n  resolveFieldPolicyExplained\n} from '@happyvertical/smrt-fields';\n\nconst policy = await resolveFieldPolicy(\n  '@happyvertical/smrt-content:Article',\n  { tenantId, userId, db }\n);\n\npolicy.fields.summary.visibility;   // 'basic' | 'advanced' | 'hidden'\npolicy.fields.summary.hasDefault;   // true when any layer resolved one\npolicy.fields.summary.defaultValue; // the parsed value\npolicy.fields.summary.locked;\n\n// Per-layer contributions for a gear or control panel\nconst explained = await resolveFieldPolicyExplained(\n  '@happyvertical/smrt-content:Article',\n  { tenantId, userId, db }\n);\n\nexplained.layers.summary;\n// [{ layer: 'code', delta }, { layer: 'tenant', tenantId, delta }, ...]`
			},
			{
				title: 'Resetting deletes the row',
				intro:
					'There is no “reset” flag. Removing a customization deletes the override row, which means the layer below it applies again — including later changes to that lower layer. Rows are keyed by object reference, field name, scope type, and scope key, so a reset is always precise.',
				points: [
					'To return one property to the layer below while keeping the rest of the row, set that column to null. Deleting the row resets every property at that scope.',
					'App rows carry no tenant or user; tenant rows carry only a tenant; user rows carry only a user.',
					'A user row follows the person rather than the membership, so a personal preference persists across the tenants they belong to.',
					'Writes inside a request derive the missing tenant or user from the ambient context and stamp who changed the row.'
				],
				filename: 'src/lib/server/set-house-default.ts',
				code: `import { FieldPolicyCollection } from '@happyvertical/smrt-fields';\n\nconst policies = await FieldPolicyCollection.create({ db });\n\n// The organization sets a house default and moves the field back a step\nawait policies.create({\n  objectRef: '@happyvertical/smrt-content:Article',\n  fieldName: 'summary',\n  scopeType: 'tenant',\n  tenantId,\n  visibility: 'advanced',\n  defaultValueRaw: 'TBD'\n});\n\n// Undoing the whole customization is an ordinary delete\nconst row = await policies.get({ id: rowId });\nawait row?.delete();`
			},
			{
				title: 'A tenant chain contributes from the root down',
				intro:
					'For a tenant hierarchy, resolution checks the chain from root to leaf. A parent organization can set a default that its branches inherit. A branch can override that default. A node can break permission inheritance. The break discards all earlier contributions in the chain. Only tenants at and after the last break contribute to merged and explained results.',
				points: [
					'The default hierarchy loader reads the tenant tree from smrt-users.',
					'When no hierarchy is available the resolver falls back to a flat, single-tenant chain.',
					'That fallback concerns tenant ancestry only. It is never a fallback around authorization.'
				]
			},
			{
				title: 'Locks are how an organization says no',
				intro:
					'Only an app or tenant row can set locked. A lock can come from the code, app, or tenant tier. The lock rejects user-scope writes for that field. Resolution also skips an existing user row. Thus, old personal overrides cannot stay active under a later lock.',
				points: [
					'A lock can be seeded in code with ui: { locked: true } and lifted by an organization administrator.',
					'Locks cascade with the tenant chain, so an ancestor tenant can lock a field for every branch beneath it.',
					'Unlocking restores the personal row that was being skipped rather than recreating it.'
				]
			},
			{
				title: 'A required field cannot quietly disappear',
				intro:
					'A required field can leave the basic tier only when it has a usable resolved default. The framework enforces this rule when it writes the row and when it reads the policy. Deletion of the row that supplied the default cannot make a form impossible to submit.',
				points: [
					'At read time a required field with no usable default always resolves basic and is flagged visibilityForced.',
					'During an update, the projected lower-layer lookup excludes the row that will be replaced. The framework rejects removal of its only default during a field demotion. This rejection occurs before the write.',
					'“Usable” excludes null and empty values, not false or zero.'
				]
			},
			{
				title: 'Policy is presentation, not permission',
				intro:
					'A field policy changes how a field is presented and pre-filled. It is not a security boundary and cannot be used as one. Two controls protect sensitive fields. The framework rejects stored defaults for these fields. The batch resolve endpoint also omits the fields from every response.',
				points: [
					'Defaults are refused outright on transient, sensitive, and read-permission-gated fields. A policy may still set their visibility, label, help, or order — it just cannot put a value in them.',
					'A policy row cannot address system fields, relationship pseudo-fields, or single-table-inheritance meta storage fields. A row that targets one of these fields cannot apply.',
					'Reference-field defaults must be UUID strings unless the field declares a text id type, because those columns are native UUIDs on PostgreSQL and DuckDB.'
				]
			}
		],
		related: [
			{ label: 'Build a policy-aware form', href: movedHref('policyAwareForms') },
			{ label: 'Operate field policies', href: movedHref('fieldPolicyOperations') },
			{ label: 'Field policy API', href: '/docs/reference/field-policies' },
			{ label: 'Security defaults', href: '/docs/reference/security' }
		]
	},
	{
		slug: 'policy-aware-forms',
		navTitle: 'Policy-aware forms',
		eyebrow: 'Field policies 02',
		title: 'Build a form that reads its own policy',
		lede: 'The Svelte primitives take a resolved policy as a prop and contribute visibility, ordering, labels, help, and default pre-fill. A hand-written form can adopt them one field at a time, or a whole form can be generated from the manifest.',
		plainEnglish:
			'You can keep an existing form and use policy to set the initial field visibility. You can also give an object reference to one component. The component then builds the form.',
		packages: ['smrt-fields', 'smrt-ui', 'smrt-web'],
		sections: [
			{
				title: 'Adopt policy one field at a time',
				intro:
					'FieldPolicyProvider owns the basic/advanced mode and publishes the resolved policy. PolicyField wraps any input. It supplies the label, help hint, required marker, and current-mode visibility. It supplies the default value only for new records. Outside a provider, PolicyField renders its children without changes. Thus, adoption can occur in steps.',
				points: [
					'ModeSwitch toggles between basic and advanced; AdvancedFields is the disclosure the advanced tier lives in.',
					'ModeSwitch, AdvancedFields, and FormHelp require a provider and fail visibly when one is missing; only PolicyField supports provider-free incremental adoption.',
					'Use exactly one FieldPolicyProvider per form. FormHelp must stay under that same provider so it follows the form mode; pass the object-level description to its objectDescription prop.',
					'Set isNewRecord={false} on an edit form so a resolved default never overwrites a loaded value.'
				],
				filename: 'ArticleForm.svelte',
				code: `<script lang="ts">\n  import {\n    AdvancedFields,\n    FieldPolicyProvider,\n    ModeSwitch,\n    PolicyField\n  } from '@happyvertical/smrt-fields/svelte';\n  import { Input, Textarea } from '@happyvertical/smrt-ui/forms';\n\n  let { policy, record, isNew = true } = $props();\n</script>\n\n<FieldPolicyProvider {policy} mode="basic">\n  <ModeSwitch />\n\n  <PolicyField name="title" isNewRecord={isNew}>\n    <Input id="title" bind:value={record.title} />\n  </PolicyField>\n\n  <AdvancedFields>\n    <PolicyField name="summary" isNewRecord={isNew}>\n      <Textarea id="summary" bind:value={record.summary} />\n    </PolicyField>\n  </AdvancedFields>\n</FieldPolicyProvider>`
			},
			{
				title: 'Render a whole object from its manifest',
				intro:
					'ObjectForm renders fields that occur in the generated browser definitions and the resolved policy, which sets the order. Generated definitions omit sensitive and transient fields, so these fields cannot reach the form. The batch resolve endpoint omits read-permission-gated fields. A server policy from resolveFieldPolicy still includes them, and this policy overlap does not filter permissions. Continue to enforce read permission at the existing boundary. The host supplies both inputs, and ObjectForm creates the FieldPolicyProvider that its fields and actions share.',
				points: [
					'Pass generated browser definitions, never raw server registry fields.',
					'Do not wrap ObjectForm in another FieldPolicyProvider. The actions snippet renders inside its provider and native form. It is the supported location for FormHelp. A plain submit button keeps native submission and the form validation.',
					'To reuse a mounted create form for another new record, replace the bound record with an empty object or change createSessionKey.'
				],
				filename: 'ArticleWorkbench.svelte',
				code: `<script lang="ts">\n  import { ObjectForm } from '@happyvertical/smrt-fields/svelte';\n  import { articles } from '$lib/generated-clients';\n\n  let { definition, policy } = $props();\n  let record = $state({});\n\n  async function save(event: SubmitEvent) {\n    event.preventDefault();\n    await articles.create(record);\n  }\n</script>\n\n<ObjectForm\n  objectRef="@happyvertical/smrt-content:Article"\n  fields={definition.fields}\n  {policy}\n  bind:value={record}\n  isNewRecord\n  showModeSwitch\n  onsubmit={save}\n>\n  {#snippet actions()}\n    <button type="submit">Save</button>\n  {/snippet}\n</ObjectForm>`
			},
			{
				title: 'Register the generated collections once',
				intro:
					'An application can register every generated collection definition in one place. It can put the batch resolve client behind ObjectFormSourceProvider. Forms under the provider need only their canonical object reference. The registry validates the generated definition and the untyped custom-action response. It fails closed with an accessible error state instead of a partial form.',
				points: [
					'The registry takes a policy client: anything with resolveBatch({ objectRefs }), normally the generated FieldPolicy collection client.',
					'Generated custom-action clients are typed as any; the registry is where that boundary is checked.',
					'assertObjectFormCollectionDefinition validates a definition before it enters the registry.',
					'The canonical reference is @package/name:ClassName, for example @happyvertical/smrt-content:Article.'
				],
				filename: 'src/lib/object-form-source.ts',
				code: `import { collectionDefinitions } from '@happyvertical/smrt-virt-web';\nimport {\n  assertObjectFormCollectionDefinition,\n  ObjectFormSourceRegistry\n} from '@happyvertical/smrt-fields/svelte';\nimport { fieldPolicies } from '$lib/generated-clients';\n\n// fieldPolicies only has to satisfy { resolveBatch({ objectRefs }) }.\nexport const objectFormSource = new ObjectFormSourceRegistry(fieldPolicies);\n\nfor (const definition of Object.values(collectionDefinitions)) {\n  assertObjectFormCollectionDefinition(definition);\n  objectFormSource.register(definition);\n}\n\n// <ObjectFormSourceProvider source={objectFormSource}>\n//   <ObjectForm objectRef="@happyvertical/smrt-content:Article" bind:value={record} />\n// </ObjectFormSourceProvider>`
			},
			{
				title: 'Open the generated routes the form needs',
				intro:
					'ObjectForm renders and binds a record. The generated application API still saves it. Objects declared with api: false have no save routes. A form for such an object usually needs a narrow API include list. Do not open the complete model.',
				points: [
					'Keep delete out of the include list when the interface never deletes.',
					'writable narrows which fields a generated write will accept, independently of what the form displays.',
					'Field policy never widens this. A field hidden by policy is still writable by the API unless the model says otherwise.',
					'The example below is the settings object from smrt-saas-starter, an earlier reference app; the operations guide walks the rest of its integration.'
				],
				filename: 'packages/app-objects/src/models/StarterAppSetting.ts',
				code: `@smrt({\n  tableName: 'starter_app_settings',\n  conflictColumns: ['key'],\n  api: {\n    include: ['list', 'get', 'create', 'update'],\n    principalContext: true,\n    writable: ['key', 'value', 'metadata']\n  },\n  mcp: false,\n  cli: false\n})\nexport class StarterAppSetting extends SmrtObject {\n  // ...\n}`
			},
			{
				title: 'Replace an input without inventing a wire type',
				intro:
					'The built-in inputs cover text, integer, decimal, boolean, datetime, JSON, and reference identifiers. smrt has no select wire type. A field with fixed choices keeps its persisted type, which is usually text. The application registers a select-like renderer for that field. A field-specific registration wins over a wire-type registration.',
				points: [
					'createFieldInputRegistry returns a registry scoped to one application root rather than a global.',
					'Reference fields stay identifier inputs on purpose until an application supplies a chooser.',
					'policyToVisibleColumnIds adapts the resolved policy to a smrt-ui DataTable. It never reveals a statically hidden column. It does not hide unmapped action or computed columns.'
				],
				filename: 'src/lib/field-inputs.ts',
				code: `import { createFieldInputRegistry } from '@happyvertical/smrt-fields/svelte';\nimport StatusSelect from '$lib/components/StatusSelect.svelte';\n\nexport const inputRegistry = createFieldInputRegistry();\n\n// The column stays text; only the rendering changes.\ninputRegistry.registerField(\n  '@happyvertical/smrt-content:Article',\n  'status',\n  StatusSelect\n);`
			}
		],
		related: [
			{ label: 'How resolution works', href: movedHref('fieldPolicyLayers') },
			{ label: 'Operate field policies', href: movedHref('fieldPolicyOperations') },
			{ label: 'Field policy API', href: '/docs/reference/field-policies' },
			{ label: 'smrt-fields package', href: '/docs/reference/packages/smrt-fields' }
		]
	},
	{
		slug: 'field-policy-operations',
		navTitle: 'Field policy operations',
		eyebrow: 'Field policies 03',
		title: 'Run field policies in production',
		lede: 'Two permissions divide organization rules from personal preferences. A gear edits the current form. A control panel shows the complete organization. Identity always comes from the request and not from the request body.',
		plainEnglish:
			'Administrators set the arrangement everyone starts from. Everyone else can adjust their own view unless a field is locked. A personal preference belongs to the person who set it: the server takes the identity from the request, never from the request body.',
		packages: ['smrt-fields', 'smrt-users', 'smrt-svelte'],
		sections: [
			{
				title: 'Two permissions, two audiences',
				intro:
					'fields.policy.manage authorizes app- and tenant-scope administration. fields.policy.personalize authorizes a principal to maintain their own user tier and nothing else. Both are ordinary entries in the smrt-users permission catalog, so they are granted through roles like any other permission.',
				points: [
					'ensureFieldPolicyPermissionsRegistered registers both definitions when the package is loaded.',
					'FIELD_POLICY_PERMISSION_DEFINITIONS is the catalog entry list, and the two slugs are exported as MANAGE_FIELD_POLICY_PERMISSION and PERSONALIZE_FIELD_POLICY_PERMISSION.',
					'App-scope writes from inside a tenant context additionally require a super-admin bypass.'
				],
				filename: 'src/lib/server/field-policy-permissions.ts',
				code: `import {\n  ensureFieldPolicyPermissionsRegistered,\n  MANAGE_FIELD_POLICY_PERMISSION,\n  PERSONALIZE_FIELD_POLICY_PERMISSION\n} from '@happyvertical/smrt-fields';\n\nensureFieldPolicyPermissionsRegistered();\n\nMANAGE_FIELD_POLICY_PERMISSION;      // 'fields.policy.manage'\nPERSONALIZE_FIELD_POLICY_PERMISSION; // 'fields.policy.personalize'`
			},
			{
				title: 'A missing identity denies rather than skips',
				intro:
					'Both the write guard and the read guard deny an absent identity component, although a context can carry permissions without a user id. Examples include API-key authentication, a service principal, a background job, and a bare tenant context. Such a context cannot read or change the user tier. User rows do not contain a tenant. Without the check, one principal could write another principal’s row. Thus, an absent identity causes a denial.',
				points: [
					'The batch resolve action takes identity exclusively from the ambient context; the request body cannot select another tenant or user.',
					'Saving or deleting an existing row is also authorized against the row’s persisted scope, looked up by primary key and by natural key.',
					'Server-side callers that legitimately need explicit identities call resolveFieldPolicy directly instead of going through the endpoint.'
				]
			},
			{
				title: 'The gear edits the form in front of you',
				intro:
					'FieldPolicyGearProvider makes the context-derived editor state available to any policy-aware form without choosing a transport. It takes a FieldPolicyEditorAdapter — load, create, update, delete — and that adapter must not accept tenant or user identifiers, because the server derives them. The provider also needs the same generated field definitions the form renders.',
				points: [
					'Normally the adapter wraps the generated FieldPolicy collection client’s getEditorState, create, update, and delete calls. An application that routes policy writes through its own endpoints can supply those instead; the contract is transport-neutral.',
					'Place the affordance with FieldPolicyGearButton, or set showPolicyGear on ObjectForm.',
					'The editor separates an Organization tab from a Personal tab; organizationScope selects app or tenant for hosts that administer the whole application.',
					'The gear posts an already-JSON-encoded default, which is the same wire contract the generated write routes use.',
					'registerFieldPolicyFocusTool registers the panel into an AdminShell dock without making the package depend on smrt-svelte.'
				],
				filename: 'src/lib/field-policy-gear.ts',
				code: `import type { FieldPolicyEditorAdapter } from '@happyvertical/smrt-fields/svelte';\nimport { fieldPolicies } from '$lib/generated-clients';\n\n// No tenant or user identifier appears anywhere in this contract.\nexport const fieldPolicyAdapter: FieldPolicyEditorAdapter = {\n  load: ({ objectRef }) => fieldPolicies.getEditorState({ objectRef }),\n  create: (input) => fieldPolicies.create(input),\n  update: ({ id, ...input }) => fieldPolicies.update(id, input),\n  delete: ({ id }) => fieldPolicies.delete(id)\n};`
			},
			{
				title: 'Mount the gear around the form',
				intro:
					'The provider wraps whatever renders the form. Inside it, ObjectForm can show the gear itself, or a hand-written form can place FieldPolicyGearButton wherever it belongs.',
				filename: 'ArticleWorkbench.svelte',
				code: `<script lang="ts">\n  import {\n    FieldPolicyGearProvider,\n    ObjectForm\n  } from '@happyvertical/smrt-fields/svelte';\n  import { fieldPolicyAdapter } from '$lib/field-policy-gear';\n\n  let { definition, policy } = $props();\n  let record = $state({});\n\n  const objectRef = '@happyvertical/smrt-content:Article';\n</script>\n\n<FieldPolicyGearProvider\n  {objectRef}\n  fields={definition.fields}\n  adapter={fieldPolicyAdapter}\n>\n  <ObjectForm\n    {objectRef}\n    fields={definition.fields}\n    {policy}\n    bind:value={record}\n    showPolicyGear\n  />\n</FieldPolicyGearProvider>`
			},
			{
				title: 'The control panel is the organization view',
				intro:
					'buildFieldPolicySettingsCatalog is a server-side, URL-driven catalog builder. FieldPolicyControlPanel renders it with a catalog component that the host injects. The panel displays code, app, and organization values from the explained resolver layers. It does not calculate precedence again. The panel requires explicit confirmation before a reset or drift prune.',
				points: [
					'The panel takes the same adapter as the gear plus a loadAudit call, typed FieldPolicyControlPanelAdapter.',
					'policyAudit is the only routed organization roll-up. It requires fields.policy.manage, returns the caller tenant’s editable rows and read-only app summaries, and represents other users strictly as per-field counts.',
					'Route permission is the host’s responsibility: check it in the server load before building the catalog.',
					'fieldPolicyControlPanelNavItem returns a permission-filtered navigation entry for the shell to place.'
				],
				filename: 'src/routes/app/settings/field-policies/+page.server.ts',
				code: `import {\n  buildFieldPolicySettingsCatalog,\n  MANAGE_FIELD_POLICY_PERMISSION,\n  parseFieldPolicyCatalogQuery\n} from '@happyvertical/smrt-fields';\n\nexport const load = async ({ locals, url }) => {\n  const membership = await requirePermission(locals, MANAGE_FIELD_POLICY_PERMISSION);\n\n  return {\n    permissions: membership.permissions,\n    fieldPolicies: await buildFieldPolicySettingsCatalog({\n      db: locals.db,\n      ...parseFieldPolicyCatalogQuery(url.searchParams)\n    })\n  };\n};`
			},
			{
				title: 'Personal preference versus organization rule',
				intro:
					'The Personal tab writes a user row, which follows the person and not a membership. The Organization tab writes an app or tenant row that supplies the initial scoped value. The difference matters when the two values disagree. The user tier wins unless the organization locked the field. An active lock causes resolution to skip the personal row.',
				points: [
					'A personal draft is shown against a non-disclosing signal of the lower layers, so a member never learns another tenant’s values from the editor.',
					'Manifest drift — rows for fields that no longer exist — is listed for administrators and pruned by ordinary deletes.',
					'Resolved results are cached briefly per database, object, tenant, user, and hierarchy loader; saving or deleting a row invalidates every entry for that object.'
				]
			},
			{
				title: 'Usage learning turns aggregate patterns into reviewable suggestions',
				intro:
					'The optional usage-learning loop turns recent aggregated form usage into administrator-reviewed suggestions. It is opt-in at the host boundary, never applies a suggestion automatically, and installs its maintenance and suggestion schedules dormant until an operator enables them.',
				points: [
					'Each host must enable capture. A browser form reports only after its persistence handler acknowledges success. Capture requires an ambient tenant and an authenticated user. A form without a reporter captures nothing.',
					'Values are minimized. Only low-cardinality boolean and reference fields send raw values. Text, numbers, dates, JSON, sensitive fields, and read-permission-gated fields send counts only. The server drops fields that the live registry does not recognize.',
					'Suggestions are read and decided under fields.policy.manage and are never applied automatically. Accepting one writes an ordinary tenant policy through the normal validation rails.',
					'Retention and rate limits are bounded. Counters stay for 90 days and have a 100,000-row limit. Accepted suggestions stay for 180 days. A dismissal starts a 30-day cooldown. Each tenant, user, object, and field can contribute once each UTC day. The maintenance schedules install dormant.'
				]
			},
			{
				title: 'An earlier reference app showed the whole path',
				intro:
					'smrt-saas-starter, an earlier reference app that is no longer a starting point, used the complete policy rail at the commit linked below. It had static ui hints, a policy-aware ObjectForm, a permission-checked control panel route, and a shell navigation entry. It also showed an API constraint. Its objects were closed to the generated API, and the browser-managed object needed a narrow include list before the form could save and reload data. The current template, smrt-start, does not use field policy, so these links remain the public worked example.',
				points: [
					'packages/app-objects/src/models/StarterAppSetting.ts carried the @field({ ui }) seed and the narrowed api include list; its sibling StarterInvitation stayed api: false.',
					'apps/web/src/lib/field-policy-client.ts held the adapter. It posted to hand-written /api/field-policies routes instead of wrapping the generated client. The transport-neutral adapter contract permits both shapes.',
					'apps/web/src/lib/server/field-policy.ts wrapped every call in the membership the application had already verified and rejected any object reference other than its own settings object.',
					'apps/web/src/routes/app/settings/field-policies/+page.server.ts checked fields.policy.manage before it built the catalog, and its test asserted a non-manager is refused before any data is loaded.',
					'That app registered role-to-permission mapping in its own authorization module rather than seeding the framework permission catalog, which is worth knowing before copying from it.'
				]
			},
			{
				title: 'Adoption checklist',
				intro:
					'Field policy adoption is additive. PolicyField outside a provider renders its children without changes. Existing forms continue to operate until you wrap them. Each step below is useful by itself. A project can stop after any step.',
				points: [
					'1. Add @happyvertical/smrt-fields at the same exact version as the rest of your smrt packages. It pins smrt-core, smrt-tenancy, smrt-ui, and smrt-users to that version, and mixing versions installs a second copy of the object registry.',
					'2. Add it to consumer.packages in smrt.config.ts. The smrt() preset in vite.config.ts consumes exactly that list and merges the package manifest into the generated registration. An application that calls smrtConsumer directly passes the same array as its packages option. _smrt_field_policies then migrates with the rest of the schema. Installation of the dependency alone does not create the table.',
					'3. Seed presentation in code: add ui hints to the fields that deserve them, and remember the cold-start rule once you mark the first field.',
					'4. Grant fields.policy.manage to administrator roles and fields.policy.personalize to everyone who should be able to adjust their own forms.',
					'5. Resolve a policy in a server load and pass it to a form. PolicyField on a few fields is a complete first step.',
					'6. Open the generated API for each object that a form must save. Keep the include list and writable list as narrow as the interface needs.',
					'7. Add the gear where a form deserves one, then the control panel route behind a server-side permission check.',
					'8. Review drift after a model change, since rows for removed fields survive until an administrator prunes them.'
				]
			}
		],
		related: [
			{ label: 'How resolution works', href: movedHref('fieldPolicyLayers') },
			{ label: 'Build a policy-aware form', href: movedHref('policyAwareForms') },
			{ label: 'Field policy API', href: '/docs/reference/field-policies' },
			{
				label: 'Memberships and permissions',
				href: '/docs/foundations/memberships-and-permissions'
			},
			{ label: 'Security defaults', href: '/docs/reference/security' },
			// Dated evidence: smrt-saas-starter at a pinned commit. smrt-start, the
			// current template, has no field-policy code, so these stay as the only
			// public end-to-end example (#338).
			{
				label: 'smrt-saas-starter (pinned): StarterAppSetting.ts',
				href: 'https://github.com/happyvertical/smrt-saas-starter/blob/e24131ab6ea9ebe46762065b8b413eba97559994/packages/app-objects/src/models/StarterAppSetting.ts',
				external: true
			},
			{
				label: 'smrt-saas-starter (pinned): field-policy-client.ts',
				href: 'https://github.com/happyvertical/smrt-saas-starter/blob/e24131ab6ea9ebe46762065b8b413eba97559994/apps/web/src/lib/field-policy-client.ts',
				external: true
			},
			{
				label: 'smrt-saas-starter (pinned): server/field-policy.ts',
				href: 'https://github.com/happyvertical/smrt-saas-starter/blob/e24131ab6ea9ebe46762065b8b413eba97559994/apps/web/src/lib/server/field-policy.ts',
				external: true
			},
			{
				label: 'smrt-saas-starter (pinned): control panel route',
				href: 'https://github.com/happyvertical/smrt-saas-starter/blob/e24131ab6ea9ebe46762065b8b413eba97559994/apps/web/src/routes/app/settings/field-policies',
				external: true
			}
		]
	},
	{
		slug: 'ai-usage',
		navTitle: 'AI usage and prompt statistics',
		eyebrow: 'New capability',
		title: 'See what every AI call cost and how it did',
		lede: 'smrt records each model call as one row: which prompt asked, which model answered, the tokens, an estimated cost and how long it took. The command line turns those rows into reports and side-by-side comparisons.',
		plainEnglish:
			'Usage recording is on by default when your app has a database. You get a table of calls by prompt, model, tier or tenant, and you can compare two versions of a prompt on the numbers. Reading the text of a call is a separate, opt-in feature.',
		packages: ['smrt-core', 'smrt-cli', 'smrt-prompts'],
		pinnedVersion: SMRT_VERSION,
		sources: [
			{
				label: 'smrt-core agents/ai-usage.md',
				href: `${SMRT_TREE}/packages/core/agents/ai-usage.md`,
				external: true
			},
			{
				label: 'smrt-cli agents/ai-commands.md',
				href: `${SMRT_TREE}/packages/cli/agents/ai-commands.md`,
				external: true
			},
			{
				label: 'AI runs',
				href: `${SMRT_TREE}/docs/content/ai-runs.md`,
				external: true
			}
		],
		sections: [
			{
				title: 'Every call leaves one row',
				intro:
					'A model call made through is(), do(), describe() or the tracked client is written once to the _smrt_ai_usage table. The row holds the provider and model, token counts, an estimated cost, the duration and the tenant. It also holds the prompt key, when the call came from a registered prompt, and the tier that was asked for and the tier that answered.',
				points: [
					'On by default. Tracking and saving to the table are both on unless you turn them off, and rows are saved whenever the app has a database.',
					'The cost is an estimate from a rate card. A call with no known rate is counted as uncosted. It is never priced at zero.',
					'A user is recorded only when the app supplies one. A row with no tenant source is a global row; smrt does not guess.',
					'Usage rows hold numbers and labels, not the text of the prompt or the answer.'
				],
				filename: 'startup.ts',
				code: `import { config } from '@happyvertical/smrt-core';\n\nconfig({\n  usage: {\n    enabled: true, // default\n    persist: true, // default: save rows when a database exists\n    estimateCosts: true, // default\n    // USD per 1K tokens, for a model the rate card does not know\n    costRates: { 'your-provider:your-model': { input: 0.001, output: 0.002 } }\n  }\n});`
			},
			{
				title: 'Runs group the calls that belong together',
				intro:
					'Some work takes several calls: a chat turn, a workflow, a fusion, or a run type your app defines. smrt lays a run over the usage rows of those calls in _smrt_ai_runs. A run has a status, a budget and a trail of events: calls, actions, observations, checks, approvals and handoffs. A call on its own is not a run.',
				points: [
					'A run needs usage recording. With tracking or saving turned off, opening a run throws AiRunTrackingDisabledError before anything is sent.',
					'Run totals decide whether a budget is spent. Usage rows are the billing record.'
				]
			},
			{
				title: 'The report you see',
				intro:
					'smrt ai:usage prints one line per group and a total. The columns are calls, blocked calls, tokens, estimated cost, median duration, substitutions (calls that recorded at least one fallback) and evaluation labels. Under the table it states how many calls had no prompt key, what was excluded from the totals and which rate card priced them.',
				points: [
					'Group with --by, using any of prompt, model, tier, class, tenant, fusion, source and template. The default is prompt.',
					'Set the window with --since and --until, as a date or a relative span such as 24h, 7d or 2w.',
					'--tenant totals one tenant and counts the others as excluded. Nothing is dropped silently.',
					'--runs adds run totals per run type, by status, with check and approval rates.',
					'--json prints the same report as data.',
					'These commands change no usage data. The three that show transcript text (smrt ai:usage --with-transcripts, smrt ai:transcript and smrt ai:compare --transcripts) record who read it, and why, in a log line. They write a persisted audit entry only where your app has set an audit writer.'
				],
				filename: 'terminal',
				lang: 'bash',
				code: `smrt ai:usage --by prompt,model --since 7d\nsmrt ai:usage --by tier --tenant <tenant-id>\nsmrt ai:usage --runs`
			},
			{
				title: 'Compare two versions of a prompt, or two models',
				intro:
					'smrt prompts:history lists each version of a prompt that has run, with first and last use, call counts and the models that answered. smrt ai:compare then prints a table with one column per side, for one prompt key. A side is a prompt version, a model or a tier.',
				points: [
					'The rows are calls, blocked calls, tokens, estimated cost, cost per call, latency at the 50th, 90th, 95th and 99th percentile, the fallback and degraded rates, repair, check-pass and approval rates, and the evaluation labels with their mean score.',
					'No model judges anything. The comparison reads stored rows.',
					'Both commands need --tenant <id> (use global for rows with no tenant) or --all-tenants.'
				],
				filename: 'terminal',
				lang: 'bash',
				code: `smrt prompts:history <prompt-key> --tenant <tenant-id>\nsmrt ai:compare --prompt <prompt-key> --a hash:<h1> --b hash:<h2> --tenant <tenant-id>\nsmrt ai:compare --prompt <prompt-key> --a model:<provider:model> --b tier:<tier> --tenant <tenant-id>`
			},
			{
				title: 'Labels come from your app',
				intro:
					'An evaluation is a verdict attached to one call or one run: a label, a score, or both. Your app records it when the verdict is known, and names who judged: a person, the app, or a named grader. There are no labels in a report until something records them.',
				filename: 'record-evaluation.ts',
				code: `import { recordAiEvaluation } from '@happyvertical/smrt-core';\n\nawait recordAiEvaluation(db, {\n  callId, // the usage row's id\n  label: 'accepted',\n  evaluator: 'human'\n});`
			},
			{
				title: 'Transcripts are separate, and off by default',
				intro:
					'A transcript is the readable content of a call, kept for prompt tuning. It is opt-in and set for the whole app; a tenant cannot turn it on. When it is on, a sample of calls is kept (one in ten unless you change it), along with calls that failed or fell back.',
				points: [
					'Stored text is redacted first: API keys, values of fields marked sensitive, and anything your own redactor removes.',
					'Every read is audited and scoped to a tenant. smrt ai:transcript <callId> needs --tenant or --all-tenants.',
					'Transcripts are pruned after 30 days by default, separately from usage rows, so the numbers outlive the content.'
				],
				filename: 'startup.ts',
				code: `config({\n  inference: {\n    transcripts: { enabled: true, sample: 0.1 }\n  }\n});`
			}
		],
		related: [
			{ label: 'Inference tuning', href: '/docs/capabilities/inference-tuning' },
			{ label: 'AI and retrieval reference', href: '/docs/reference/ai-and-retrieval' }
		]
	},
	{
		slug: 'inference-tuning',
		navTitle: 'Inference tuning',
		eyebrow: 'New capability',
		title: 'Choose which model answers, and what happens when it can’t',
		lede: 'Your code asks for a tier, not a model. You bind each tier to a model or to an ordered list of models, and a call that hits a quota, a bad key or a renamed model moves to the next one. Every move is written to the usage row.',
		plainEnglish:
			'Tiers are built in and change nothing until you bind them. Fallback chains, per-user and per-tenant choices, the settings screen and the spend gate come from the smrt-inference package, which you add and switch on piece by piece.',
		packages: ['smrt-core', 'smrt-inference', 'smrt-cli'],
		pinnedVersion: SMRT_VERSION,
		sources: [
			{
				label: 'smrt-inference README',
				href: `${SMRT_TREE}/packages/inference/README.md`,
				external: true
			},
			{
				label: 'smrt-core agents/inference.md',
				href: `${SMRT_TREE}/packages/core/agents/inference.md`,
				external: true
			},
			{
				label: 'Inference tiers, bindings and usage',
				href: `${SMRT_TREE}/docs/content/inference.md`,
				external: true
			},
			{
				label: 'Inference settings',
				href: `${SMRT_TREE}/docs/content/inference-settings.md`,
				external: true
			}
		],
		sections: [
			{
				title: 'Tiers: ask for how good, not for which model',
				intro:
					'There are four tiers, cheapest first: cheap, good, great and best. A call can also ask for auto, which resolves to your default tier, or to good when you set none. Speed is not a tier. It is a separate hint, interactive or background, that a binding may honor.',
				points: [
					'With nothing configured, every tier uses the client you already configured. Calls behave exactly as they did before.',
					'You bind a tier in config, in smrt.config, in environment variables, or per instance. The highest layer that binds a tier replaces the whole target, so a key never follows a target to another provider.'
				],
				filename: 'summarize.ts',
				code: `await article.do('Summarize this', { tier: 'great' });`
			},
			{
				title: 'Fallback chains',
				intro:
					'Add @happyvertical/smrt-inference and import it once at startup. You can then bind a tier to an alias, which is an ordered list of candidate models. Importing the package with no aliases changes nothing.',
				points: [
					'A failed candidate is classified as quota, credential, missing-model, transient, refusal or missing-capability, and the next one is tried. A transient failure is retried once first.',
					'When every candidate of a tier fails, the call moves down to the next cheaper tier, never up. Set degrade to false to stop that, or pass minimumTier on the call.',
					'Text already streamed to the caller is never continued by another model.',
					'The usage row of the answering call records the tier that answered and each substitution. A call that nothing answered leaves a zero-token row with the reason and throws InferenceExhaustedError.'
				],
				filename: 'startup.ts',
				code: `import '@happyvertical/smrt-inference';\nimport { config } from '@happyvertical/smrt-core';\n\nconfig({\n  inference: {\n    aliases: {\n      frontier: {\n        candidates: [\n          { provider: 'anthropic', model: 'your-first-choice' },\n          { provider: 'openai', model: 'your-second-choice' },\n          { preset: 'lemonade', model: 'your-local-model' }\n        ]\n      }\n    },\n    tiers: { great: { alias: 'frontier' } },\n    degrade: true // default\n  }\n});`
			},
			{
				title: 'Per-user and per-tenant choices',
				intro:
					'A person or a tenant can bring a provider and key of their own. For each tier the resolver looks at the user’s stored choice, then the tenant’s, then a tenant override the app allows, then the app’s own override, then config, then the configured client. This is not on until the host registers the resolver.',
				points: [
					'A tenant may bind a tier only to targets on the app’s allow-list. With no list, nothing is allowed.',
					'Keys are stored once, in smrt-secrets, and are bound to the endpoint they were entered for. The server sends a key only to that origin.',
					'Aliases and fusions are defined by the app. A tenant can pick an allowed one, never define one.',
					'Each usage row records where the binding came from: the user’s own key, a local model, hosted inference or the app.',
					'Sign in with ChatGPT (createChatGPTModel in @happyvertical/smrt-inference/server) is a preview for local OSS apps only — never a server default or fallback.'
				],
				callout: {
					variant: 'note',
					title: 'Tier binding and routing, not model weight fine-tuning',
					body: 'This page covers tier binding, fallback chains, fusions, and hosted spend gates. No weight or adapter tuning workshop ships in smrt today (smrt-learning contracts remain open in happyvertical/smrt#6185, and adapter training lives in the private smrt-training-studio repository).'
				}
			},
			{
				title: 'The settings screen',
				intro:
					'InferenceSettingsPanel is a Svelte component from @happyvertical/smrt-inference/svelte. The default view is the whole screen for one provider. Advanced holds the tier ladder, the auto tier, aliases and fusions, and stays closed until someone opens it. A Usage tab shows usage by model, tier, prompt, fusion or template.',
				points: [
					'The panel only presents. Your host mounts it, supplies the load and save routes, and decides who may see and change what.',
					'A key goes out of the panel once, when it is saved, and never comes back. The panel shows only whether a key is set.',
					'At tenant scope, targets off the allow-list are disabled and aliases and fusions are read-only.',
					'The Usage tab shows transcript counts and can link to a route of yours. It never shows transcript content.'
				]
			},
			{
				title: 'A spend gate for hosted inference',
				intro:
					'If your app pays for inference on behalf of its users, the package can provision a gateway key per user and check each call first. The gate checks a kill switch, the tenant, the entitlement and then the plan’s spend caps. A blocked call throws InferenceUnavailableError and writes a blocked row, which reports show in their own column beside calls.',
				points: [
					'Off until the host registers the gate and configures a gateway. Nothing is gated otherwise.',
					'A global disable on the kill switch always wins.'
				]
			},
			{
				title: 'Fusions',
				intro:
					'A tier can be bound to a fusion: a small arrangement of prompts you define, in one of three modes (single, pair or handoff). Callers keep asking for the tier. smrt ships the interpreter and no fusions, so there is nothing to use until you define one. Each run of a fusion is recorded as a run with one usage row per seat.'
			},
			{
				title: 'Check the bindings before you need them',
				intro:
					'smrt doctor --ai checks each tier, alias and fusion without calling a model: the provider is recognized, the key variable is present, a model is named, aliases resolve and nothing loops. Add --probe and it also asks each endpoint for its model list. Keys never appear in the report.',
				filename: 'terminal',
				lang: 'bash',
				code: `smrt doctor --ai\nsmrt doctor --ai --probe`
			}
		],
		related: [
			{ label: 'AI usage and prompt statistics', href: '/docs/capabilities/ai-usage' },
			{ label: 'AI and retrieval reference', href: '/docs/reference/ai-and-retrieval' }
		]
	},
	{
		slug: 'ingestion',
		navTitle: 'Ingestion',
		eyebrow: 'Preview',
		title: 'Incoming files and email wait for a person',
		lede: 'smrt-ingestion keeps what arrives (uploads, email, files in a watched folder) as evidence, reads it, and suggests what to do with it. A reviewer decides. Upstream ships it as a preview with automation disabled.',
		plainEnglish:
			'Receiving and keeping the original is automatic. Reading it and suggesting an action runs when your host asks for it. Changing a record happens only after a person approves the suggestion. Nothing is switched on by installing the package.',
		packages: ['smrt-ingestion', 'smrt-assets', 'smrt-jobs'],
		pinnedVersion: SMRT_VERSION,
		sources: [
			{
				label: 'smrt-ingestion README',
				href: `${SMRT_TREE}/packages/ingestion/README.md`,
				external: true
			},
			{
				label: 'smrt-ingestion REVIEW.md',
				href: `${SMRT_TREE}/packages/ingestion/REVIEW.md`,
				external: true
			},
			{
				label: 'smrt-ingestion PROPOSALS.md',
				href: `${SMRT_TREE}/packages/ingestion/PROPOSALS.md`,
				external: true
			},
			{
				label: 'Measured evaluation report',
				href: `${SMRT_TREE}/docs/evaluation/3677-measured-evaluation.md`,
				external: true
			}
		],
		sections: [
			{
				title: 'What happens without a person',
				intro:
					'A source hands the service the original bytes, and the service keeps them. A receipt is identified by tenant, source and delivery key, so a source that retries after a failure gets the same receipt back and no duplicate. An item is ready only once every part is stored.',
				points: [
					'Four kinds of source ship: an upload endpoint, an email adapter, a watched folder and a vendor webhook handler. All of them only preserve what arrived. None writes to your records, calls an AI tool or takes an outside action.',
					'Analysis runs as background jobs: extracting text from PDFs, images and audio, then generating suggestions. Receiving an item does not start it. Your host asks for the first analysis and names the extraction settings.',
					'Retention runs when your host runs it. The host schedules repairDispatches, after a restart and on a timer, along with the retention and cleanup sweeps. When an item expires, access is revoked, the bytes are removed, and the content of its history is redacted.'
				]
			},
			{
				title: 'What waits for a reviewer',
				intro:
					'A suggestion is only a suggestion. Generating one never approves or applies anything. A reviewer opens the inbox, sees the item beside its original, and decides.',
				points: [
					'IntakeInbox lists what arrived and what needs attention. IntakeReview shows one item with its evidence and the suggested action. IntakeWorkspace puts both on one page with keyboard next and previous.',
					'A reviewer can approve, reject, correct or defer a suggestion, complete one that is missing required fields, start any action the app offers for the item, or close the item with no action.',
					'An approved action is applied once, under the approver’s current permissions.',
					'A person confirming their own submission is recorded as exactly that. It is never counted as independent review.'
				]
			},
			{
				title: 'What upstream marks as preview',
				intro:
					'The package’s own README says the published evaluation did not meet its quality gates and did not establish safety, and that automation remains disabled. We repeat it here so the limits are clear.',
				points: [
					'Every generated suggestion is marked as not eligible for automatic action. That flag is always false.',
					'The package has a path for machine authorization. It needs an explicit, evaluated opt-in at the application, the tenant and the source, and upstream makes no evaluation claim for it. The reference handlers always require review.',
					'Upstream claims no recognition quality for OCR, speech or vision. Whoever deploys it is expected to test their own provider and model on representative material first.',
					'Generated REST, command-line and MCP changes to the ingestion records are disabled. A host exposes its own authorized methods.'
				],
				callout: {
					variant: 'warning',
					title: 'Preview: automation stays disabled',
					body: 'Treat ingestion as a reviewed inbox. Nothing it suggests changes a record until a person approves it.'
				}
			},
			{
				title: 'What is not on by default',
				intro:
					'The ingestion.inbox and ingestion.review recipes register the two screens as /ingestion/inbox and /ingestion/review for a host to mount. They do not configure a source, a provider or a host.',
				points: [
					'Email is opt-in for each configured account.',
					'No extraction provider or suggestion generator is chosen for you.',
					'Keeping the output of a failed suggestion attempt for diagnosis is off, and needs a redaction hook from the host.',
					'Letting a submitter confirm their own suggestion is off until the application policy opts in.'
				]
			},
			{
				title: 'How to switch it on',
				intro:
					'Ingestion is host work, done in trusted server code. This site does not install the package, so there is no live example here.',
				points: [
					'Add @happyvertical/smrt-ingestion and run smrt db:migrate before starting. SQLite and PostgreSQL are supported.',
					'Create an IngestionService from the /server entry with a database, an asset runtime, the signed-in tenant, actor and scope, an authorization callback, a jobs target and a callback that purges your own previews, indexes and caches. Never take scope or permissions from the incoming document.',
					'Run the task runner with the ingestion queue enabled, and schedule the repair and retention sweeps.',
					'Configure a source, then request the first analysis for each new item.',
					'Mount the inbox and review components from the /svelte entry behind an authenticated review host.'
				]
			}
		],
		related: [
			{ label: 'smrt-ingestion package', href: '/docs/reference/packages/smrt-ingestion' },
			{ label: 'AI usage and prompt statistics', href: '/docs/capabilities/ai-usage' }
		]
	}
];

export function getFoundationGuide(slug: string): Guide | undefined {
	return foundationGuides.find((guide) => guide.slug === slug);
}

export function getCapabilityGuide(slug: string): Guide | undefined {
	return capabilityGuides.find((guide) => guide.slug === slug);
}
