import { expect, test } from 'vitest';
import { searchDocs, searchEntries } from '$lib/data/search';
import feed from './release-reference.generated.json';
import { releaseReferencePath } from '$lib/release-reference';

test('indexes released public bindings in the same reference the guide serves', () => {
	for (const { label, importPath } of feed.bindings) {
		expect(searchDocs(label)).toEqual(
			expect.arrayContaining([
				expect.objectContaining({
					label,
					href: expect.stringContaining(releaseReferencePath + '#'),
					keywords: expect.arrayContaining([expect.stringContaining(importPath)])
				})
			])
		);
	}
	expect(
		searchEntries.some(({ href }) =>
			feed.retiredSlugs.some(
				(slug) => href === `/docs/reference/${slug}` || href.startsWith(`/docs/reference/${slug}#`)
			)
		)
	).toBe(false);
	if (feed.retiredSlugs.length) expect(searchDocs('dispatchFixture')).toEqual([]);
});
