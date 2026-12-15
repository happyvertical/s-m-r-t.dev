import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { constants } from 'node:fs';
import { cp, mkdir, mkdtemp, readFile, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkReferenceOutput } from './check-release-reference-output.mjs';
import { generate, writeReference } from './generate-release-reference.mjs';
import { createFixture, versions } from './release-reference/fixtures.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const temporary = await mkdtemp(path.join(tmpdir(), 'smrt-reference-build-'));
const cwd = path.join(temporary, 'site');
const input = path.join(temporary, 'inputs');
try {
	await mkdir(cwd);
	await mkdir(input);
	for (const file of [
		'src',
		'static',
		'scripts',
		'package.json',
		'pnpm-lock.yaml',
		'svelte.config.js',
		'vite.config.ts',
		'vitest.config.ts',
		'tsconfig.json'
	]) {
		await cp(path.join(root, file), path.join(cwd, file), {
			recursive: true,
			mode: constants.COPYFILE_FICLONE
		});
	}
	await symlink(path.join(root, 'node_modules'), path.join(cwd, 'node_modules'), 'dir');
	for (const fixture of versions) {
		const feed = generate(input, createFixture(input, fixture));
		writeReference(path.join(cwd, 'src/lib/data/release-reference.generated.json'), feed);
		// The real site build renders the generated fixture through its ordinary routes.
		// The production build separately checks its checked-in feed against the real lockfile.
		execFileSync('pnpm', ['exec', 'vite', 'build'], { cwd, stdio: 'inherit' });
		execFileSync(process.execPath, ['scripts/generate-agent-docs.mjs'], { cwd, stdio: 'inherit' });
		execFileSync('pnpm', ['exec', 'vitest', 'run', 'src/lib/data/release-reference.test.ts'], {
			cwd,
			stdio: 'inherit'
		});
		const build = path.join(cwd, 'build');
		await checkReferenceOutput(build, feed);
		if (fixture.retiredSlugs.length) {
			const obsolete = 'dispatchFixture';
			for (const file of [
				`docs/reference/${fixture.slug}.html`,
				`docs/reference/${fixture.slug}.md`,
				'llms-full.txt'
			]) {
				assert(
					!(await readFile(path.join(build, file), 'utf8')).includes(obsolete),
					`${file}: retains removed export`
				);
			}
		}
		await rm(build, { recursive: true });
	}
	console.log('Both offline fixture releases rendered and passed discovery checks.');
} finally {
	await rm(temporary, { recursive: true, force: true });
}
