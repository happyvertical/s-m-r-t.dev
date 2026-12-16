// @vitest-environment node

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { expect, test } from 'vitest';
import { generateSmrtWorkbookReference } from '../generate-release-reference.mjs';
import { smrtSpreadsheetsPackage, smrtWorkbookCatalog } from './smrt-catalog.mjs';

const version = '1.2.3';
const spreadsheets = {
	layer: 'smrt',
	origin: 'release-catalog',
	category: 'package',
	id: smrtSpreadsheetsPackage,
	packageName: smrtSpreadsheetsPackage,
	version
};
const catalog = { schemaVersion: 1, cliVersion: version, diagnostics: [], entries: [spreadsheets] };
const contents = (data) => Buffer.from(JSON.stringify(data));

test('identifies the matched release package and hashes the shipped bytes', () => {
	const artifact = smrtWorkbookCatalog(contents(catalog), version);
	expect(artifact).toEqual({
		name: '@happyvertical/smrt-cli',
		version,
		sourcePath: 'dist/knowledge/catalog.json',
		digest: expect.stringMatching(/^sha256:[a-f0-9]{64}$/)
	});
	expect(smrtWorkbookCatalog(contents(catalog), version)).toEqual(artifact);
	expect(
		smrtWorkbookCatalog(Buffer.from(JSON.stringify(catalog, null, 2)), version).digest
	).not.toBe(artifact.digest);
});

test.each([
	[{ schemaVersion: 2 }, 'Unsupported smrt reference catalog schema'],
	[{ cliVersion: '1.2.4' }, 'release differs from the pin'],
	[{ entries: null }, 'Missing smrt reference catalog entries or diagnostics'],
	[{ diagnostics: null }, 'Missing smrt reference catalog entries or diagnostics'],
	[{ diagnostics: ['incomplete inventory'] }, 'contains diagnostics'],
	[{ entries: [] }, 'does not identify one'],
	[{ entries: [spreadsheets, spreadsheets] }, 'does not identify one'],
	[{ entries: [{ ...spreadsheets, version: '1.2.4' }] }, 'does not identify one'],
	[{ entries: [{ ...spreadsheets, category: 'component' }] }, 'does not identify one']
])('rejects an incompatible inventory %#', (changes, error) => {
	expect(() => smrtWorkbookCatalog(contents({ ...catalog, ...changes }), version)).toThrow(error);
});

test(
	'projects a compiled workbook import example from the matched packages',
	{ timeout: 30_000 },
	() => {
		const project = mkdtempSync(path.join(tmpdir(), 'smrt-workbook-reference-'));
		const cli = '@happyvertical/smrt-cli';
		const lock = [cli, smrtSpreadsheetsPackage].map(
			(name) => `  '${name}@${version}':\n    resolution: {integrity: sha512-Zml4dHVyZQ==}\n`
		);
		const installed = (name) => path.join(project, 'node_modules', name);
		const write = (file, data) => writeFileSync(file, JSON.stringify(data));
		try {
			mkdirSync(path.join(installed(cli), 'dist/knowledge'), { recursive: true });
			mkdirSync(installed(smrtSpreadsheetsPackage), { recursive: true });
			write(path.join(project, 'package.json'), {
				type: 'module',
				dependencies: {
					'@happyvertical/smrt-core': version,
					[smrtSpreadsheetsPackage]: version
				},
				devDependencies: { [cli]: version }
			});
			writeFileSync(path.join(project, 'pnpm-lock.yaml'), 'packages:\n' + lock.join(''));
			write(path.join(installed(cli), 'package.json'), { name: cli, version });
			const catalogFile = path.join(installed(cli), 'dist/knowledge/catalog.json');
			write(catalogFile, catalog);
			const entry = installed(smrtSpreadsheetsPackage);
			write(path.join(entry, 'package.json'), {
				name: smrtSpreadsheetsPackage,
				version,
				type: 'module',
				exports: { './import': { types: './index.d.ts', import: './index.js' } }
			});
			writeFileSync(
				path.join(entry, 'index.d.ts'),
				[
					'export interface RunImportOptions { target: string }',
					'/** Verify a test workbook import. */',
					'export function runImport(options: RunImportOptions): Promise<boolean>;'
				].join('\n')
			);
			const runtime = path.join(entry, 'index.js');
			writeFileSync(runtime, 'export function runImport() {}\nthrow new Error("Do not execute");');
			const feed = generateSmrtWorkbookReference(project);
			expect(feed.catalog).toMatchObject(smrtWorkbookCatalog(contents(catalog), version));
			expect(feed.bindings).toMatchObject([
				{
					label: 'runImport',
					importPath: `${smrtSpreadsheetsPackage}/import`,
					version,
					signatures: ['runImport(options: RunImportOptions): Promise<boolean>']
				}
			]);
			writeFileSync(runtime, 'export function other() {}');
			expect(() => generateSmrtWorkbookReference(project)).toThrow(
				'no verifiable named export runImport'
			);
		} finally {
			rmSync(project, { recursive: true, force: true });
		}
	}
);
