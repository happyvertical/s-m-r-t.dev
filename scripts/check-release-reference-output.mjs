import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { SITE_ORIGIN } from '../src/lib/site.js';

export async function checkReferenceOutput(directory, feed) {
	const { slug, title, bindings, retiredSlugs } = feed;
	const read = (file) => readFile(resolve(directory, file), 'utf8');
	const reference = `docs/reference/${slug}`;
	const referenceUrl = `${SITE_ORIGIN}/${reference}`;
	const guide = 'docs/tooling/developer-discovery';
	const [html, markdown, sitemap, llms, full, guideHtml] = await Promise.all([
		read(`${reference}.html`),
		read(`${reference}.md`),
		read('sitemap.xml'),
		read('llms.txt'),
		read('llms-full.txt'),
		read(`${guide}.html`)
	]);
	const dom = new JSDOM(html);
	try {
		const main = dom.window.document.querySelector('#main-content')?.textContent;
		assert(main?.includes(title), `${reference}: missing reference title`);
		for (const { label, importPath, signatures, version, name } of bindings) {
			assert(main.includes(importPath), `${reference}: missing ${importPath}`);
			assert(main.includes(`${name}@${version}`), `${reference}: missing release provenance`);
			for (const signature of signatures)
				assert(main.includes(signature), `${reference}: missing ${signature}`);
			if (name.startsWith('@happyvertical/smrt-')) {
				const packagePath = `docs/reference/packages/${name.split('/')[1]}`;
				const packageHtml = await read(`${packagePath}.html`);
				assert(
					packageHtml.includes(label) && packageHtml.includes(`href="/${reference}#`),
					`${packagePath}: missing reference to ${label}`
				);
			}
		}
	} finally {
		dom.window.close();
	}
	const marker = `<!-- Source: ${referenceUrl} -->`;
	assert(markdown.startsWith(marker), `${reference}: page Markdown source is missing`);
	assert(full.includes(markdown.trim()), `${reference}: llms-full.txt omitted the reference`);
	assert(llms.includes(`](${referenceUrl})`), `${reference}: absent from llms.txt`);
	assert(sitemap.includes(`<loc>${referenceUrl}</loc>`), `${reference}: absent from sitemap`);
	assert(
		guideHtml.includes(`href="/${reference}"`),
		'Discovery guide does not link to current reference'
	);

	for (const [from, destination] of [
		['docs/agent-tooling', guide],
		...retiredSlugs.map((retired) => [`docs/reference/${retired}`, reference])
	]) {
		const redirect = await read(`${from}.html`);
		assert(
			redirect.includes(`url=/${destination}`),
			`/${from}: missing redirect to /${destination}`
		);
		assert(!sitemap.includes(`<loc>${SITE_ORIGIN}/${from}</loc>`), `/${from}: redirect in sitemap`);
		assert(!llms.includes(`](${SITE_ORIGIN}/${from})`), `/${from}: redirect in llms.txt`);
	}
}

async function checkSdkOutput(directory, sdk) {
	const read = (file) => readFile(resolve(directory, file), 'utf8');
	const reference = `docs/reference/${sdk.slug}`;
	const url = `${SITE_ORIGIN}/${reference}`;
	const [html, markdown, sitemap, llms, full] = await Promise.all([
		read(`${reference}.html`),
		read(`${reference}.md`),
		read('sitemap.xml'),
		read('llms.txt'),
		read('llms-full.txt')
	]);
	for (const detail of [sdk.binding.importPath, sdk.binding.symbol, sdk.digest, sdk.example.url]) {
		assert(html.includes(detail), `${reference}: missing SDK catalog evidence ${detail}`);
	}
	assert(markdown.startsWith(`<!-- Source: ${url} -->`), `${reference}: missing page Markdown`);
	assert(full.includes(markdown.trim()), `${reference}: llms-full.txt omitted SDK reference`);
	assert(llms.includes(`](${url})`), `${reference}: absent from llms.txt`);
	assert(sitemap.includes(`<loc>${url}</loc>`), `${reference}: absent from sitemap`);
}

async function checkSmrtWorkbookOutput(directory, feed) {
	await checkReferenceOutput(directory, feed);
	const reference = `docs/reference/${feed.slug}`;
	const html = await readFile(resolve(directory, `${reference}.html`), 'utf8');
	for (const detail of [`${feed.catalog.name}@${feed.catalog.version}`, feed.catalog.digest]) {
		assert(html.includes(detail), `${reference}: missing smrt catalog evidence ${detail}`);
	}
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
	const feed = JSON.parse(
		await readFile(
			new URL('../src/lib/data/release-reference.generated.json', import.meta.url),
			'utf8'
		)
	);
	const sdk = JSON.parse(
		await readFile(new URL('../src/lib/data/sdk-reference.generated.json', import.meta.url), 'utf8')
	);
	const smrtWorkbook = JSON.parse(
		await readFile(
			new URL('../src/lib/data/smrt-workbook-reference.generated.json', import.meta.url),
			'utf8'
		)
	);
	await checkReferenceOutput('build', feed);
	await checkSdkOutput('build', sdk);
	await checkSmrtWorkbookOutput('build', smrtWorkbook);
	console.log('Release reference HTML, redirects, sitemap, and agent exports verified.');
}
