import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';
import { redirectRoutes } from '$lib/server/route-inventory';

const rewriteSource = readFileSync(
	resolve(process.cwd(), 'infra/modules/havesmrt/url-rewrite.js'),
	'utf8'
);
const movedRedirectSource = readFileSync(
	resolve(process.cwd(), 'infra/modules/havesmrt/moved-redirect.js'),
	'utf8'
);

function combinedSource(oldHost: string, newHost: string) {
	return [
		rewriteSource.replace('function handler(', 'function rewriteRequest('),
		movedRedirectSource.replace('__OLD_HOST__', oldHost).replace('__NEW_HOST__', newHost)
	].join('\n');
}

const productionSource = combinedSource('s-m-r-t.dev', 'smrt.happyvertical.com');
const stagingSource = combinedSource('staging.s-m-r-t.dev', 'staging.smrt.happyvertical.com');

function invokeCode(code: string, uri: string, host?: string) {
	const context: Record<string, unknown> = {};
	vm.runInNewContext(code, context);
	const fn = context.handler as (_event: {
		request: {
			uri: string;
			headers?: Record<string, { value: string }>;
			querystring: Record<string, { value: string }>;
		};
	}) => {
		statusCode?: number;
		headers?: { location?: { value: string } };
		uri?: string;
	};
	return fn({
		request: {
			uri,
			headers: host ? { host: { value: host } } : undefined,
			querystring: {}
		}
	});
}

describe('CloudFront url-rewrite HTTP 301 parity', () => {
	it('keeps standalone and combined production/staging functions within the 10 KB CloudFront limit', () => {
		expect(Buffer.byteLength(rewriteSource, 'utf8')).toBeLessThan(10240);
		expect(Buffer.byteLength(productionSource, 'utf8')).toBeLessThan(10240);
		expect(Buffer.byteLength(stagingSource, 'utf8')).toBeLessThan(10240);
	});

	it('returns HTTP 301 directly for every legacy /why-smrt, /start, /features, /domains alias, /blocks, /modules, and /packages/<slug> redirect', () => {
		const guarded = redirectRoutes.filter((route) =>
			/^\/(features|domains\/|blocks|modules|packages\/|faq|sdk|saadl|themes)|^\/(why-smrt|start|components|docs\/agents|docs\/interaction)$/.test(
				route.path
			)
		);
		expect(guarded.length).toBeGreaterThan(150);

		for (const route of guarded) {
			for (const [code, host] of [
				[rewriteSource, undefined],
				[productionSource, 'smrt.happyvertical.com'],
				[stagingSource, 'staging.smrt.happyvertical.com']
			] as const) {
				const res = invokeCode(code, route.path, host);
				expect(res.statusCode, `${route.path} did not return 301`).toBe(301);
				expect(res.headers?.location?.value, route.path).toBe(route.target);
			}
		}

		// /packages is now a live page and must rewrite to /packages.html instead of redirecting.
		for (const [code, host] of [
			[rewriteSource, undefined],
			[productionSource, 'smrt.happyvertical.com'],
			[stagingSource, 'staging.smrt.happyvertical.com']
		] as const) {
			const pkgIndex = invokeCode(code, '/packages', host);
			expect(pkgIndex.statusCode).toBeUndefined();
			expect(pkgIndex.uri).toBe('/packages.html');
		}

		// Legacy host requests still 301 to the canonical host in combined functions.
		const oldHostRes = invokeCode(productionSource, '/packages', 's-m-r-t.dev');
		expect(oldHostRes.statusCode).toBe(301);
		expect(oldHostRes.headers?.location?.value).toBe('https://smrt.happyvertical.com/packages');

		// Unknown paths must fall through so S3 serves 404 rather than a bogus 301.
		for (const unknownPath of ['/features/sell/does-not-exist', '/features/unknown']) {
			const res = invokeCode(productionSource, unknownPath, 'smrt.happyvertical.com');
			expect(res.statusCode, unknownPath).toBeUndefined();
		}
	});
});
