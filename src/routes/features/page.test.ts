import { describe, expect, it } from 'vitest';
import { features, featureSections } from '$lib/data/features';
import { load as landingLoad } from './+page.server';
import { entries as sectionEntries, load as sectionLoad } from './[section]/+page.server';
import { entries as featureEntries, load as featureLoad } from './[section]/[feature]/+page.server';

const redirectTarget = (fn: () => unknown) => {
	try {
		fn();
	} catch (response) {
		return response as { status: number; location: string };
	}
	throw new Error('expected a redirect');
};

describe('/features legacy redirect routes', () => {
	it('redirects /features to /domains in one hop', () => {
		expect(redirectTarget(() => landingLoad({} as never))).toMatchObject({
			status: 301,
			location: '/domains'
		});
	});

	it('prerenders a 301 for every section and every feature', () => {
		const sections = sectionEntries();
		const pages = featureEntries();
		for (const section of featureSections) {
			expect(sections).toContainEqual({ section: section.id });
			const res = redirectTarget(() => sectionLoad({ params: { section: section.id } } as never));
			expect(res.status).toBe(301);
			expect(res.location).toMatch(/^\/domains\//);
		}
		for (const item of features) {
			expect(pages).toContainEqual({ section: item.section, feature: item.id });
			const res = redirectTarget(() =>
				featureLoad({ params: { section: item.section, feature: item.id } } as never)
			);
			expect(res.status).toBe(301);
			if (`${item.section}/${item.id}` === 'grow/affiliates') {
				expect(res.location).toBe('/docs/reference/packages/smrt-sales');
			} else if (['grow/ads', 'grow/analytics'].includes(`${item.section}/${item.id}`)) {
				expect(res.location).toBe('/domains/content-comms');
			} else if (`${item.section}/${item.id}` === 'talk/support') {
				expect(res.location).toBe('/domains/operations-modules');
			} else {
				expect(res.location).toMatch(/^\/domains\//);
			}
		}
	});
});
