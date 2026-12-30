/**
 * Hand-off from `/demo` (ready-made cookbooks and custom capability selection)
 * into `build-a-boilerplate` (#367, #462).
 *
 * - `?cookbook=<id>` launches a curated library cookbook straight into its
 *   live assembled application workspace.
 * - `?features=<id,id,...>` resets any active demo cookbook and switches on the
 *   planner recipes behind the chosen capabilities.
 * - `?custom=1` resets any active demo cookbook and opens the planner's
 *   custom recipe picker directly.
 */

import { getLibraryCookbook } from '@happyvertical/smrt-planner/core';
import { BUILD_PATH } from '$lib/data/doors';
import { features, getFeature } from '$lib/data/features';

export { BUILD_PATH };
export const COOKBOOK_PARAM = 'cookbook';
export const CUSTOM_PARAM = 'custom';
export const FEATURES_PARAM = 'features';
const STORAGE_KEY = 'smrt-map-selection';

const featureIds = new Set(features.map((feature) => feature.id));

/** Known feature ids only, de-duplicated, in the catalog's own order. */
export function normalizeSelection(ids: Iterable<string>): string[] {
	const wanted = new Set(ids);
	return features.filter((feature) => wanted.has(feature.id)).map((feature) => feature.id);
}

export function buildHref(ids: Iterable<string>): string {
	const selected = normalizeSelection(ids);
	return selected.length ? `${BUILD_PATH}?${FEATURES_PARAM}=${selected.join(',')}` : BUILD_PATH;
}

/** Direct URL to launch a ready-to-go cookbook application in the browser. */
export function cookbookHref(id: string): string {
	return `${BUILD_PATH}?${COOKBOOK_PARAM}=${encodeURIComponent(id)}`;
}

/** Direct URL to open the custom planner, pre-seeded with `ids` or blank. */
export function customPlannerHref(ids: Iterable<string> = []): string {
	const selected = normalizeSelection(ids);
	return selected.length
		? `${BUILD_PATH}?${FEATURES_PARAM}=${selected.join(',')}`
		: `${BUILD_PATH}?${CUSTOM_PARAM}=1`;
}

/** Known library cookbook id from `window.location.search`, or `null`. */
export function parseCookbookId(search: string): string | null {
	const raw = new URLSearchParams(search).get(COOKBOOK_PARAM)?.trim() ?? '';
	if (!raw) return null;
	return getLibraryCookbook(raw)?.id ?? null;
}

/** True when `?custom=1` asks for a clean blank planner session. */
export function isCustomPlannerReset(search: string): boolean {
	return new URLSearchParams(search).get(CUSTOM_PARAM) === '1';
}

export function parseFeatures(search: string): string[] {
	const value = new URLSearchParams(search).get(FEATURES_PARAM) ?? '';
	return normalizeSelection(value.split(',').filter((id) => featureIds.has(id)));
}

/** The recipe ids the selected features switch on, once each. */
export function recipesFor(ids: Iterable<string>): string[] {
	const recipes = new Set<string>();
	for (const id of normalizeSelection(ids)) {
		for (const recipe of getFeature(id)?.recipes ?? []) recipes.add(recipe);
	}
	return [...recipes];
}

export function loadSelection(): string[] {
	try {
		const raw = sessionStorage.getItem(STORAGE_KEY);
		const parsed: unknown = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed)
			? normalizeSelection(parsed.filter((id) => typeof id === 'string'))
			: [];
	} catch {
		return [];
	}
}

export function saveSelection(ids: Iterable<string>): void {
	try {
		sessionStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeSelection(ids)));
	} catch {
		// Storage can be blocked; the selection then lasts for the page only.
	}
}

/** A feature the planner can switch on: it has at least one recipe (smrt#4409). */
export function isMappable(id: string): boolean {
	return (getFeature(id)?.recipes.length ?? 0) > 0;
}

/** The selection split by whether the planner has a recipe for each feature. */
export function splitSelection(ids: Iterable<string>): { mapped: string[]; unmapped: string[] } {
	const selected = normalizeSelection(ids);
	return {
		mapped: selected.filter(isMappable),
		unmapped: selected.filter((id) => !isMappable(id))
	};
}

const wordFor = (id: string) => getFeature(id)?.word ?? id;

/** The sentence the landing notice shows; `null` when nothing was selected. */
export function noticeFor(ids: string[]): { on: string | null; off: string | null } {
	const { mapped, unmapped } = splitSelection(ids);
	return {
		on: mapped.length ? `Switched on: ${mapped.map(wordFor).join(', ')}` : null,
		off: unmapped.length ? `Add via CLI or code: ${unmapped.map(wordFor).join(', ')}` : null
	};
}

/** Plain earlier turns for the planner's assistant; the visitor replies next. */
export function seedFor(ids: string[]): {
	id: string;
	messages: { role: 'user' | 'assistant'; content: string }[];
} {
	const { mapped, unmapped } = splitSelection(ids);
	const picked = [...mapped, ...unmapped].map(wordFor).join(', ');
	const parts: string[] = [];
	if (mapped.length) {
		parts.push(
			`The recipes behind ${mapped.map(wordFor).join(', ')} are switched on in your plan.`
		);
	}
	if (unmapped.length) {
		parts.push(
			`The planner has no recipe yet for ${unmapped.map(wordFor).join(', ')}, so ${unmapped.length === 1 ? 'it is' : 'they are'} not in your plan. Say so if it comes up.`
		);
	}
	const total = mapped.length + unmapped.length;
	return {
		id: `custom-selection:${ids.join(',')}`,
		messages: [
			{ role: 'user', content: `I picked these capabilities for a custom smrt app: ${picked}.` },
			{
				role: 'assistant',
				content: `${parts.join(' ')} Tell me what your app is for and who uses it, and I will ask what I still need to know about ${total === 1 ? 'it' : 'them'}.`
			}
		]
	};
}
