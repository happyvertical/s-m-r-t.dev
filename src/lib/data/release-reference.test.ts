import { expect, test } from 'vitest';
import { searchDocs, searchEntries } from '$lib/data/search';
import feed from './release-reference.generated.json';
import smrtWorkbook from './smrt-workbook-reference.generated.json';
import {
	releaseReferencePath,
	sdkReferencePath,
	smrtWorkbookReferencePath
} from '$lib/release-reference';

test('indexes released public bindings in the same reference the guide serves', () => {
	for (const [referencePath, currentFeed] of [
		[releaseReferencePath, feed],
		[smrtWorkbookReferencePath, smrtWorkbook]
	] as const) {
		for (const { label, importPath } of currentFeed.bindings) {
			expect(searchDocs(label)).toEqual(
				expect.arrayContaining([
					expect.objectContaining({
						label,
						href: expect.stringContaining(referencePath + '#'),
						keywords: expect.arrayContaining([expect.stringContaining(importPath)])
					})
				])
			);
		}
		expect(
			searchEntries.some(({ href }) =>
				currentFeed.retiredSlugs.some(
					(slug) =>
						href === `/docs/reference/${slug}` || href.startsWith(`/docs/reference/${slug}#`)
				)
			)
		).toBe(false);
		if (currentFeed.retiredSlugs.length) expect(searchDocs('dispatchFixture')).toEqual([]);
	}
});

test('finds the published SDK XLSX recipe in public site search', () => {
	expect(searchDocs('read xlsx with the sdk')).toEqual(
		expect.arrayContaining([
			expect.objectContaining({ label: 'Read XLSX with the SDK', href: sdkReferencePath })
		])
	);
	expect(searchDocs('getSpreadsheets')).toEqual(
		expect.arrayContaining([
			expect.objectContaining({ href: expect.stringContaining(sdkReferencePath + '#') })
		])
	);
});
