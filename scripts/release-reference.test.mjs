// @vitest-environment node

import { mkdtempSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect, test } from 'vitest';
import { generate, writeReference } from './generate-release-reference.mjs';
import { createFixture, versions } from './release-reference/fixtures.mjs';
import { pinStatus } from './check-release-pin-age.mjs';

// These integration cases compile isolated declaration graphs several times.
const compilerTest = (name, run) => test(name, { timeout: 30_000 }, run);

function fixture(run) {
	const dir = mkdtempSync(path.join(tmpdir(), 'smrt-reference-input-'));
	try {
		run(dir);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
}

compilerTest('projects added, changed and removed public declarations from two releases', () =>
	fixture((dir) => {
		const first = generate(dir, createFixture(dir, versions[0]));
		const second = generate(dir, createFixture(dir, versions[1]));
		expect(first.bindings.map(({ label }) => label)).toEqual([
			'dispatchFixture',
			'scheduleFixture'
		]);
		expect(second.bindings.map(({ label }) => label)).toEqual([
			'scheduleFixture',
			'previewFixture'
		]);
		expect(first.bindings[1].signatures[0]).toContain('after: string');
		expect(second.bindings[0].signatures[0]).toContain('after: number');
		expect(second.retiredSlugs).toEqual([first.slug]);
	})
);

compilerTest(
	'fails for a removed export, broken example, mixed release and stale or missing output',
	() =>
		fixture((dir) => {
			const selection = createFixture(dir, versions[1]);
			const [binding] = selection.bindings;
			expect(() =>
				generate(dir, { ...selection, bindings: [{ ...binding, symbol: 'dispatchFixture' }] })
			).toThrow('no longer exports');
			expect(() =>
				generate(dir, {
					...selection,
					bindings: [
						{
							...binding,
							example:
								"import { scheduleFixture } from '@happyvertical/smrt-messages'; scheduleFixture('invalid');"
						}
					]
				})
			).toThrow('example failed typechecking');
			const feed = generate(dir, selection);
			const output = path.join(dir, 'feed.json');
			expect(() => writeReference(output, feed, true)).toThrow('missing or stale');
			writeReference(output, feed);
			expect(() => writeReference(output, feed, true)).not.toThrow();
			expect(() => writeReference(output, { ...feed, slug: 'other' }, true)).toThrow(
				'missing or stale'
			);
			writeFileSync(
				path.join(dir, 'package.json'),
				JSON.stringify({
					dependencies: {
						'@happyvertical/smrt-messages': '1.0.0',
						'@happyvertical/smrt-core': '1.0.0'
					}
				})
			);
			expect(() => generate(dir, selection)).toThrow('expected exact pin');
		})
);

compilerTest('rejects declarations without the Node runtime export or referenced types', () =>
	fixture((dir) => {
		const name = '@happyvertical/smrt-messages';
		const fixturePackage = path.join(dir, 'node_modules', name);
		const selection = createFixture(dir, versions[1]);
		writeFileSync(
			path.join(fixturePackage, 'package.json'),
			JSON.stringify({
				name,
				version: versions[1].version,
				type: 'module',
				exports: { '.': { types: './index.d.ts' } }
			})
		);
		expect(() => generate(dir, selection)).toThrow('Node runtime export missing');

		createFixture(dir, versions[1]);
		unlinkSync(path.join(fixturePackage, 'index.js'));
		expect(() => generate(dir, selection)).toThrow('Node runtime export missing');

		createFixture(dir, versions[1]);
		writeFileSync(path.join(fixturePackage, 'index.js'), 'export function previewFixture() {}');
		expect(() => generate(dir, selection)).toThrow('no verifiable named export scheduleFixture');

		createFixture(dir, versions[1]);
		writeFileSync(path.join(fixturePackage, 'runtime.js'), 'export function previewFixture() {}');
		expect(() => generate(dir, selection)).toThrow('no verifiable named export scheduleFixture');

		createFixture(dir, versions[1]);
		writeFileSync(
			path.join(fixturePackage, 'index.d.ts'),
			`
import type { BrokenOptions } from './missing.js';
/** Fixture with an unresolved dependency. */
export declare function scheduleFixture(after: BrokenOptions): boolean;
`
		);
		expect(() => generate(dir, selection)).toThrow("Cannot find module './missing.js'");
	})
);

compilerTest(
	'links the selected export despite unrelated or type-suppressed wildcard conflicts',
	() =>
		fixture((dir) => {
			const fixturePackage = path.join(dir, 'node_modules', '@happyvertical/smrt-messages');
			const selection = createFixture(dir, versions[1]);
			writeFileSync(
				path.join(fixturePackage, 'index.js'),
				"// @ts-nocheck\nexport * from './runtime.js'; export * from './collision.js';"
			);
			writeFileSync(
				path.join(fixturePackage, 'runtime.js'),
				'export function scheduleFixture() {} export function previewFixture() {} export function helper() {}'
			);
			writeFileSync(path.join(fixturePackage, 'collision.js'), 'export function helper() {}');
			expect(generate(dir, selection).bindings.map(({ label }) => label)).toEqual([
				'scheduleFixture',
				'previewFixture'
			]);
			writeFileSync(
				path.join(fixturePackage, 'collision.js'),
				'export function helper() {} export function scheduleFixture() {}'
			);
			expect(() => generate(dir, selection)).toThrow(/Ambiguous import "scheduleFixture"/);
		})
);

compilerTest('links package self-reference subpaths when checking wildcard ambiguity', () =>
	fixture((dir) => {
		const name = '@happyvertical/smrt-messages';
		const fixturePackage = path.join(dir, 'node_modules', name);
		const selection = createFixture(dir, versions[1]);
		writeFileSync(
			path.join(fixturePackage, 'package.json'),
			JSON.stringify({
				name,
				version: versions[1].version,
				type: 'module',
				exports: {
					'.': { types: './index.d.ts', import: './index.js' },
					'./internal': { import: './collision.js' }
				}
			})
		);
		writeFileSync(
			path.join(fixturePackage, 'index.js'),
			`export * from './runtime.js'; export * from '${name}/internal';`
		);
		writeFileSync(path.join(fixturePackage, 'collision.js'), 'export function helper() {}');
		expect(generate(dir, selection).bindings.map(({ label }) => label)).toEqual([
			'scheduleFixture',
			'previewFixture'
		]);
		writeFileSync(
			path.join(fixturePackage, 'collision.js'),
			'export function scheduleFixture() {}'
		);
		expect(() => generate(dir, selection)).toThrow(/Ambiguous import "scheduleFixture"/);
	})
);

test('surfaces an overdue release and rejects a malformed registry result', () => {
	const published = '2026-12-11T00:00:00.000Z';
	const packument = {
		'dist-tags': { latest: '1.2.0' },
		time: { '1.1.0': published, '1.2.0': '2026-12-14T00:00:00Z' }
	};
	expect(pinStatus('package', '1.0.0', packument, Date.parse('2026-12-14T01:00:00Z'))).toContain(
		'73h | Site maintainers | Investigate'
	);
	expect(pinStatus('package', '1.2.0', packument, Date.parse('2026-12-14T01:00:00Z'))).toContain(
		'Current'
	);
	expect(() => pinStatus('package', '1.0.0', {})).toThrow('No dated latest release');
});

test('accepts the producer catalog fixture and fails closed on incompatible inputs', async () => {
	const { sdkCatalogBinding, sdkWorkbookReference } =
		await import('./release-reference/sdk-catalog.mjs');
	const { default: catalog } = await import(
		'./release-reference/sdk-capability-catalog-v1.fixture.json',
		{ with: { type: 'json' } }
	);
	const version = catalog.release.version;
	expect(sdkWorkbookReference(catalog, version, 'sha512-fixture')).toMatchObject({
		slug: 'sdk-xlsx-workbook',
		version,
		digest: catalog.digest,
		example: { id: 'xlsx-workbook-roundtrip' }
	});
	expect(sdkCatalogBinding(catalog, version, 'spreadsheet.read-xlsx')).toMatchObject({
		binding: {
			importPath: '@happyvertical/spreadsheets',
			symbol: 'getSpreadsheets',
			member: 'read',
			memberAccess: 'awaited-factory-result'
		}
	});
	expect(() =>
		sdkCatalogBinding({ ...catalog, schemaVersion: 2 }, version, 'spreadsheet.read-xlsx')
	).toThrow('Unsupported');
	expect(() =>
		sdkCatalogBinding({ ...catalog, packages: [] }, version, 'spreadsheet.read-xlsx')
	).toThrow('digest mismatch');
	expect(() => sdkCatalogBinding(catalog, '1.0.0', 'spreadsheet.read-xlsx')).toThrow(
		'does not match the pin'
	);
	expect(() => sdkCatalogBinding(catalog, version, 'unknown')).toThrow('does not verify intent');
});

test('rejects SDK source links whose normalized path leaves the pinned revision', async () => {
	const { sdkCatalogDigest, sdkWorkbookReference } =
		await import('./release-reference/sdk-catalog.mjs');
	const { default: catalog } = await import(
		'./release-reference/sdk-capability-catalog-v1.fixture.json',
		{
			with: { type: 'json' }
		}
	);
	const { version, revision } = catalog.release;
	const root = `https://github.com/happyvertical/sdk/blob/${revision}/`;

	for (const link of ['package guidance', 'round-trip example']) {
		const payload = structuredClone(catalog);
		delete payload.digest;
		const workbook = payload.capabilities.find(({ id }) => id === 'spreadsheet.read-xlsx');
		if (link === 'package guidance') {
			payload.packages.find(({ name }) => name === workbook.binding.packageName).docsUrl =
				root + '../main/packages/spreadsheets/AGENT.md';
		} else {
			workbook.example.url = root + '%2e%2e/main/packages/spreadsheets/src/spreadsheets.test.ts';
		}
		const altered = { ...payload, digest: sdkCatalogDigest(payload) };
		expect(() => sdkWorkbookReference(altered, version, 'sha512-fixture'), link).toThrow(
			'release-pinned demo evidence'
		);
	}
});
