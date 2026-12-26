export interface ReferenceFamily {
	id: string;
	label: string;
	href: string;
	description: string;
	keywords: string[];
}

/**
 * Stable entry points for the exhaustive Reference section.
 *
 * Keep this list small. Package and component records belong in their filtered
 * indexes and search results, not in the application panel.
 */
export const referenceFamilies: ReferenceFamily[] = [
	{
		id: 'api',
		label: 'API Reference',
		href: '/docs/reference/api',
		description: 'Find generated REST, MCP, WebMCP, and CLI contracts.',
		keywords: ['API', 'REST', 'MCP', 'WebMCP', 'CLI', 'OpenAPI']
	},
	{
		id: 'packages',
		label: 'Package Reference',
		href: '/docs/reference/packages',
		description: 'Search the complete package inventory and its generated surfaces.',
		keywords: ['packages', 'modules', 'exports', 'status', 'version']
	},
	{
		id: 'components',
		label: 'UI Component Reference',
		href: '/docs/reference/components',
		description: 'Search public UI exports, props, state, events, imports, and examples.',
		keywords: ['components', 'Svelte', 'props', 'events', 'state', 'DataTable']
	},
	{
		id: 'configuration',
		label: 'Configuration',
		href: '/docs/reference/configuration',
		description: 'Look up configuration precedence, exports, and runtime boundaries.',
		keywords: ['config', 'environment', 'secrets', 'settings']
	},
	{
		id: 'decorators',
		label: 'Decorators',
		href: '/docs/reference/decorators',
		description: 'Look up model, field, and generated-surface metadata.',
		keywords: ['decorators', 'smrt', 'field', 'metadata']
	},
	{
		id: 'collections',
		label: 'Collections and relationships',
		href: '/docs/reference/collections',
		description: 'Look up query, loading, relationship, and projection contracts.',
		keywords: ['collections', 'relationships', 'profiles', 'queries', 'projections']
	},
	{
		id: 'interfaces',
		label: 'Generated interfaces',
		href: '/docs/reference/interfaces',
		description: 'See how one model becomes interfaces for people and for agents.',
		keywords: ['generated', 'interfaces', 'REST', 'MCP', 'WebMCP', 'CLI']
	},
	{
		id: 'authorization',
		label: 'Authorization and security',
		href: '/docs/reference/authorization',
		description: 'Look up permissions, guards, row security, and secure defaults.',
		keywords: ['authorization', 'security', 'permissions', 'RLS', 'authentication']
	},
	{
		id: 'field-policies',
		label: 'Field policy API',
		href: '/docs/reference/field-policies',
		description: 'Look up field-policy resolution and operation contracts.',
		keywords: ['field policy', 'forms', 'personalization', 'permissions']
	},
	{
		id: 'terminology',
		label: 'Terminology and SAADL',
		href: '/docs/reference/terminology',
		description:
			'Look up the canonical terms once you have read the framework concept introduction.',
		keywords: ['terminology', 'SAADL', 'Software as Agentic Domain Logic']
	},
	{
		id: 'versions',
		label: 'Versions and support status',
		href: '/docs/reference/versions',
		description: 'Check release alignment, package status, and support evidence.',
		keywords: ['versions', 'support', 'status', 'release', 'compatibility']
	},
	{
		id: 'evidence',
		label: 'Evidence',
		href: '/docs/reference/evidence',
		description: 'Check each site claim against the released source it was verified in.',
		keywords: ['evidence', 'claims', 'sources', 'audit', 'verified']
	},
	{
		id: 'faq',
		label: 'FAQ',
		href: '/docs/reference/faq',
		description: 'Find short answers and links to the complete contract.',
		keywords: ['FAQ', 'questions', 'answers']
	}
];

export function getReferenceFamily(id: string): ReferenceFamily | undefined {
	return referenceFamilies.find((family) => family.id === id);
}

const guideFamily = new Map<string, string>([
	['configuration', 'configuration'],
	['decorators', 'decorators'],
	['collections', 'collections'],
	['relationships', 'collections'],
	['profile-relationships', 'collections'],
	['field-naming', 'collections'],
	['interfaces', 'interfaces'],
	['security', 'authorization'],
	['authorization', 'authorization'],
	['field-policies', 'field-policies'],
	['control-interaction', 'components'],
	['saadl', 'terminology'],
	['terminology', 'terminology'],
	['versions', 'versions'],
	['have-sdk', 'api'],
	['invoice-email', 'api'],
	['sdk-xlsx-workbook', 'api'],
	['smrt-workbook-import', 'api'],
	['ai-and-retrieval', 'api'],
	['testing', 'api']
]);

export function referenceFamilyForSlug(slug: string): ReferenceFamily | undefined {
	return getReferenceFamily(guideFamily.get(slug) ?? slug);
}
