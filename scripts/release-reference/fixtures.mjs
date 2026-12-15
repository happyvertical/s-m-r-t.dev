import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export const versions = [
	{
		version: '1.0.0',
		slug: 'invoice-email-v1',
		retiredSlugs: [],
		declarations: [
			['dispatchFixture', '(): void'],
			['scheduleFixture', '(after: string): boolean']
		]
	},
	{
		version: '1.1.0',
		slug: 'invoice-email',
		retiredSlugs: ['invoice-email-v1'],
		declarations: [
			['scheduleFixture', '(after: number): boolean'],
			['previewFixture', '(): string']
		]
	}
];

export function createFixture(root, { version, slug, retiredSlugs, declarations }) {
	const name = '@happyvertical/smrt-messages';
	const directory = path.join(root, 'node_modules', name);
	mkdirSync(directory, { recursive: true });
	const json = (filename, data) => writeFileSync(filename, JSON.stringify(data));
	json(path.join(root, 'package.json'), {
		type: 'module',
		dependencies: { [name]: version, '@happyvertical/smrt-core': version }
	});
	json(path.join(directory, 'package.json'), {
		name,
		version,
		type: 'module',
		exports: { '.': { types: './index.d.ts', import: './index.js' } }
	});
	writeFileSync(
		path.join(directory, 'index.js'),
		`export { ${declarations.map(([symbol]) => symbol).join(', ')} } from './runtime.js';\n`
	);
	writeFileSync(
		path.join(directory, 'runtime.js'),
		declarations.map(([symbol]) => `export function ${symbol}() {}\n`).join('') +
			'throw new Error("Reference fixtures must never execute package code");\n'
	);
	writeFileSync(
		path.join(directory, 'index.d.ts'),
		declarations
			.map(
				([symbol, signature]) =>
					`/** Fixture declaration for ${symbol}. */\nexport declare function ${symbol}${signature};\n`
			)
			.join('')
	);
	writeFileSync(
		path.join(root, 'pnpm-lock.yaml'),
		`packages:\n  '${name}@${version}':\n    resolution: {integrity: sha512-Zml4dHVyZQ==}\n`
	);
	return {
		slug,
		retiredSlugs,
		title: 'Invoice email fixture',
		intent: 'Release reference fixture for sending invoice email.',
		bindings: declarations.map(([symbol]) => ({ importPath: name, symbol }))
	};
}
