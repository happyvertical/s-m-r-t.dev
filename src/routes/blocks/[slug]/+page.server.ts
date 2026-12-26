import { redirect } from '@sveltejs/kit';
import { movedHref } from '$lib/data/doc-moves';
import type { PageServerLoad } from './$types';

export const prerender = true;

/**
 * The 23 #358 building-block pages and where each goes in one hop (never
 * chaining through retired `/features/*` routes).
 */
export const _aliases: Record<string, string> = {
	'agent-tools': '/domains/agent-integration',
	'agent-legible-applications': '/docs/capabilities/agent-legible-applications',
	'agents-included': '/domains/agent-integration',
	'agent-assisted-forms': '/docs/capabilities/agent-assisted-forms',
	'learning-agents': '/domains/ai-inference',
	'approvals-and-governance': '/domains/workflows-approvals',
	ingestion: '/docs/reference/packages/smrt-ingestion',
	'jobs-and-automation': '/docs/reference/packages/smrt-jobs',
	facts: '/docs/reference/packages/smrt-facts',
	records: '/docs/foundations/objects-and-collections',
	'people-and-permissions': '/domains/core-data',
	'live-data': '/docs/capabilities/live-data',
	reports: '/domains/operations-modules',
	'content-and-media': '/domains/content-comms',
	messaging: '/domains/content-comms',
	'commerce-and-money': '/domains/operations-modules',
	operations: '/domains/operations-modules',
	'insight-and-marketing': '/domains/operations-modules',
	events: '/domains/operations-modules',
	places: '/domains/operations-modules',
	tags: '/docs/reference/packages/smrt-tags',
	'screens-and-shell': movedHref('applicationShell'),
	mobile: '/docs/capabilities/mobile'
};

export const entries = () => Object.keys(_aliases).map((slug) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	redirect(301, _aliases[params.slug] ?? '/domains');
};
