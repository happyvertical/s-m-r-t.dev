import { libraryCookbooks, recipes } from '@happyvertical/smrt-planner/core';
import { describe, expect, it } from 'vitest';
import {
	buildHref,
	cookbookHref,
	customPlannerHref,
	isCustomPlannerReset,
	isMappable,
	noticeFor,
	parseCookbookId,
	parseFeatures,
	recipesFor,
	seedFor,
	splitSelection
} from './build-handoff';
import { features } from '$lib/data/features';

describe('feature recipes', () => {
	const catalog = new Set(recipes.map((recipe) => recipe.id));

	it('names only recipes that exist in the planner catalog', () => {
		for (const feature of features) {
			for (const recipe of feature.recipes) {
				expect(catalog.has(recipe), `${feature.id}: ${recipe}`).toBe(true);
			}
		}
	});
});

describe('cookbook and custom build hand-off (#462)', () => {
	it('round-trips a known library cookbook through ?cookbook=', () => {
		const sample = libraryCookbooks[0]!;
		const href = cookbookHref(sample.id);
		expect(href).toBe(`/build-a-boilerplate?cookbook=${encodeURIComponent(sample.id)}`);
		expect(parseCookbookId(href.slice(href.indexOf('?')))).toBe(sample.id);
		expect(parseCookbookId('?cookbook=not-a-real-cookbook')).toBeNull();
		expect(parseCookbookId('')).toBeNull();
	});

	it('builds a clean blank custom planner link or feature-seeded link', () => {
		expect(customPlannerHref()).toBe('/build-a-boilerplate?custom=1');
		expect(isCustomPlannerReset('?custom=1')).toBe(true);
		expect(isCustomPlannerReset('?custom=0')).toBe(false);
		expect(customPlannerHref(['chat', 'customers'])).toBe(
			'/build-a-boilerplate?features=customers,chat'
		);
	});

	it('round-trips a feature selection through the build query', () => {
		const href = buildHref(['chat', 'customers', 'nope', 'chat']);
		expect(href).toBe('/build-a-boilerplate?features=customers,chat');
		expect(parseFeatures(href.slice(href.indexOf('?')))).toEqual(['customers', 'chat']);
		expect(buildHref([])).toBe('/build-a-boilerplate');
		expect(parseFeatures('?features=x,y')).toEqual([]);
	});

	it('collects each recipe once and seeds the assistant with the feature names', () => {
		expect(recipesFor(['chat', 'chat'])).toEqual(['chat.rooms']);
		const seed = seedFor(['customers', 'chat']);
		expect(seed.id).toBe('custom-selection:customers,chat');
		expect(seed.messages[0].content).toContain('Customers, Chat');
	});

	it('marks every feature without a recipe as add-via-CLI/code', () => {
		const empty = features.filter((feature) => feature.recipes.length === 0);
		expect(empty.length).toBeGreaterThan(0);
		for (const feature of empty) expect(isMappable(feature.id), feature.id).toBe(false);
		const { mapped, unmapped } = splitSelection(features.map((feature) => feature.id));
		expect(unmapped).toEqual(empty.map((feature) => feature.id));
		expect(mapped.length + unmapped.length).toBe(features.length);
	});

	it('names the unmapped features to the assistant and in the notice', () => {
		const off = features.find((feature) => feature.recipes.length === 0)!;
		const seed = seedFor(['chat', off.id]);
		expect(seed.messages[1].content).toContain(`no recipe yet for ${off.word}`);
		expect(noticeFor(['chat', off.id])).toEqual({
			on: 'Switched on: Chat',
			off: `Add via CLI or code: ${off.word}`
		});
		expect(noticeFor([])).toEqual({ on: null, off: null });
	});
});
