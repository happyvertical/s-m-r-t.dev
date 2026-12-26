/**
 * Legacy `/features/<section>` and `/features/<section>/<feature>` redirect
 * tables, updated to target the canonical `/domains/*` and `/docs/*` pages in
 * one hop (zero redirect chains).
 */

import { movedHref } from '$lib/data/doc-moves';
import type { FeatureSectionId } from '$lib/data/features';

/** The 9 post-#375 `/features/<section>` groups mapped to canonical domain pages. */
export const featureSectionDomainTargets: Record<FeatureSectionId, string> = {
	sell: '/domains/operations-modules',
	buy: '/domains/operations-modules',
	make: '/domains/operations-modules',
	team: '/domains/operations-modules',
	publish: '/domains/content-comms',
	talk: '/domains/content-comms',
	grow: '/domains/operations-modules',
	plan: '/domains/operations-modules',
	assistant: '/domains/agent-integration'
};

/**
 * Specific `/features/<section>/<feature>` overrides where an individual feature
 * belongs to a narrower domain or replacement package page.
 */
export const featureOverrideTargets: Record<string, string> = {
	'grow/affiliates': '/docs/reference/packages/smrt-sales',
	'grow/ads': '/domains/content-comms',
	'grow/analytics': '/domains/content-comms',
	'talk/support': '/domains/operations-modules',
	'team/approvals': '/domains/workflows-approvals',
	'team/roles': '/domains/core-data',
	'assistant/agents': '/domains/agent-integration',
	'assistant/tools': '/domains/agent-integration',
	'assistant/memory': '/domains/ai-inference'
};

/** Pre-#375 section id → canonical domain or Docs page. */
export const legacySectionTargets: Record<string, string> = {
	agents: '/domains/agent-integration',
	basics: '/docs/foundations',
	screens: '/docs/ui',
	content: '/domains/content-comms',
	messaging: '/domains/content-comms',
	commerce: '/domains/operations-modules',
	operations: '/domains/operations-modules',
	marketing: '/domains/operations-modules',
	world: '/domains/operations-modules'
};

/** Pre-#375 `section/feature` → final non-redirect destination. */
export const legacyFeatureTargets: Record<string, string> = {
	'agents/tools': '/domains/agent-integration',
	'agents/blueprint': '/docs/capabilities/agent-legible-applications',
	'agents/agents': '/domains/agent-integration',
	'agents/forms': '/docs/capabilities/agent-assisted-forms',
	'agents/memory': '/domains/ai-inference',
	'agents/approvals': '/domains/workflows-approvals',
	'agents/ingestion': '/docs/reference/packages/smrt-ingestion',
	'agents/jobs': '/docs/reference/packages/smrt-jobs',
	'agents/webhooks': '/docs/reference/packages/smrt-webhooks',
	'agents/facts': '/docs/reference/packages/smrt-facts',
	'basics/records': '/docs/foundations/objects-and-collections',
	'basics/fields': '/docs/reference/packages/smrt-fields',
	'basics/flags': '/docs/reference/packages/smrt-features',
	'basics/people': '/docs/foundations/users-and-profiles',
	'basics/tenants': '/docs/foundations/tenants',
	'basics/realtime': '/docs/capabilities/live-data',
	'basics/reports': '/domains/operations-modules',
	'screens/shell': movedHref('applicationShell'),
	'screens/mobile': '/docs/capabilities/mobile',
	'content/articles': '/domains/content-comms',
	'content/assets': '/domains/content-comms',
	'content/images': '/domains/content-comms',
	'content/voice': '/domains/content-comms',
	'content/video': '/domains/content-comms',
	'content/comments': '/domains/content-comms',
	'messaging/chat': '/domains/content-comms',
	'messaging/email': '/domains/content-comms',
	'messaging/slack': '/domains/content-comms',
	'messaging/social': '/domains/content-comms',
	'commerce/commerce': '/domains/operations-modules',
	'commerce/products': '/domains/operations-modules',
	'commerce/ledgers': '/docs/reference/packages/smrt-ledgers',
	'commerce/subscriptions': '/domains/operations-modules',
	'operations/inventory': '/domains/operations-modules',
	'operations/manufacturing': '/domains/operations-modules',
	'operations/projects': '/domains/operations-modules',
	'operations/support': '/domains/operations-modules',
	'operations/timesheets': '/domains/operations-modules',
	'operations/expenses': '/domains/operations-modules',
	'operations/hr': '/domains/operations-modules',
	// #377: People left the map for Docs, and HR became Employees.
	'team/people': '/docs/foundations/users-and-profiles',
	'team/hr': '/domains/operations-modules',
	'marketing/campaigns': '/domains/operations-modules',
	'marketing/ads': '/domains/content-comms',
	'marketing/affiliates': '/docs/reference/packages/smrt-sales',
	'marketing/sales': '/docs/reference/packages/smrt-sales',
	'marketing/analytics': '/domains/content-comms',
	'marketing/properties': '/docs/reference/packages/smrt-properties',
	'world/events': '/domains/operations-modules',
	'world/places': '/domains/operations-modules',
	'world/tags': '/docs/reference/packages/smrt-tags'
};

export function featureDomainTarget(section: string, feature?: string): string {
	if (feature) {
		const key = `${section}/${feature}`;
		if (featureOverrideTargets[key]) return featureOverrideTargets[key];
		if (legacyFeatureTargets[key]) return legacyFeatureTargets[key];
	}
	if (section in featureSectionDomainTargets) {
		return featureSectionDomainTargets[section as FeatureSectionId];
	}
	return legacySectionTargets[section] ?? '/domains';
}
