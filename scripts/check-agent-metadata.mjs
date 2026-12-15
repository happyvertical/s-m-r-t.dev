#!/usr/bin/env node
/** Check the production artifact without JavaScript; --origin also verifies HTTP MIME/status. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function checkMetadata(html, pathname) {
	const scripts = [
		...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)
	];
	assert.equal(scripts.length, 1, `${pathname}: expected one JSON-LD graph`);
	assert(!/[<>&]/.test(scripts[0][1]), `${pathname}: unescaped JSON-LD delimiter`);
	const graph = JSON.parse(scripts[0][1])['@graph'];
	for (const type of ['WebSite', 'Organization', 'SoftwareSourceCode']) {
		assert(
			graph.some((node) => node['@type'] === type),
			`${pathname}: missing ${type}`
		);
	}
	if (/^\/(foundations|capabilities|guides|tooling|reference|starters)(\/|$)/.test(pathname)) {
		for (const type of ['TechArticle', 'BreadcrumbList']) {
			assert(
				graph.some((node) => node['@type'] === type),
				`${pathname}: missing ${type}`
			);
		}
	}
	assert(
		/<link\b(?=[^>]*rel="alternate")(?=[^>]*type="text\/plain")(?=[^>]*href="\/llms.txt")[^>]*>/.test(
			html
		),
		`${pathname}: missing discovery link`
	);
	assert(/<h1[\s>]/.test(html), `${pathname}: no server-rendered heading`);
}

// CloudFront serves /404.html, with status 404, for a path that has no object.
export function checkNotFound(html) {
	assert(
		/<h1[\s>][^]*We couldn't find that page\./.test(html),
		'/404.html: not the not-found page'
	);
	// Served for a missing path at any depth, so no relative asset URL may remain.
	assert(
		!/="\.{1,2}\/_app\//.test(html) && !/new URL\("\."/.test(html),
		'/404.html: relative asset URL'
	);
	assert(/="\/_app\/immutable\//.test(html), '/404.html: no absolute /_app/ asset URL');
	assert(/<meta\b[^>]*name="robots"[^>]*content="noindex"/.test(html), '/404.html: not noindex');
}

async function main() {
	const originIndex = process.argv.indexOf('--origin');
	const origin = originIndex < 0 ? null : process.argv[originIndex + 1];
	if (originIndex >= 0)
		assert(origin && /^https?:\/\//.test(origin), '--origin requires an HTTP(S) URL');
	async function read(path, mime) {
		if (!origin) return readFile(resolve('build', path.slice(1)), 'utf8');
		const response = await fetch(new URL(path, origin), {
			signal: AbortSignal.timeout(30000),
			redirect: 'error'
		});
		assert.equal(response.status, 200, `${path}: HTTP ${response.status}`);
		assert(
			response.headers.get('content-type')?.toLowerCase().startsWith(mime),
			`${path}: expected ${mime}, got ${response.headers.get('content-type')}`
		);
		return response.text();
	}
	const sitemap = await read('/sitemap.xml', 'application/xml');
	const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
		(match) => new URL(match[1]).pathname
	);
	assert(paths.length > 0, 'empty sitemap');
	for (const path of ['/llms.txt', '/llms-full.txt']) {
		assert((await read(path, 'text/plain')).length > 100, `${path}: empty text`);
	}
	// Every advertised Markdown URL must work, including on the actual static host.
	for (let offset = 0; offset < paths.length; offset += 12) {
		await Promise.all(
			paths.slice(offset, offset + 12).map(async (path) => {
				const md = path === '/' ? '/index.md' : `${path}.md`;
				assert((await read(md, 'text/markdown')).length > 50, `${md}: empty Markdown`);
			})
		);
	}
	const samples = origin
		? [
				'/',
				'/docs/reference/security',
				'/docs/tooling/app-mcp',
				'/docs/tooling/developer-discovery',
				'/docs/capabilities/agent-legible-applications'
			]
		: paths;
	for (const path of samples) {
		const file = origin ? path : path === '/' ? '/index.html' : `${path}.html`;
		checkMetadata(await read(file, 'text/html'), path);
	}
	checkNotFound(await read('/404.html', 'text/html'));
	if (origin) {
		const legacy = await fetch(new URL('/docs/agent-tooling', origin), {
			signal: AbortSignal.timeout(30000),
			redirect: 'manual'
		});
		const destination = '/docs/tooling/developer-discovery';
		if (legacy.status === 301 || legacy.status === 308) {
			assert.equal(new URL(legacy.headers.get('location'), origin).pathname, destination);
		} else {
			assert.equal(legacy.status, 200, '/docs/agent-tooling: expected a static redirect');
			assert(
				(await legacy.text()).includes(`url=${destination}`),
				'/docs/agent-tooling: wrong redirect destination'
			);
		}
	}
	console.log(
		`agent metadata: ${paths.length} Markdown files, both text indexes, ${samples.length} no-JS HTML pages passed${origin ? ` at ${origin}` : ''}.`
	);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
	await main();
