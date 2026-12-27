import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import { describe, expect, it } from 'vitest';
import { redirectRoutes } from '$lib/server/route-inventory';

const source = readFileSync(
	resolve(process.cwd(), 'infra/modules/havesmrt/url-rewrite.js'),
	'utf8'
);

function invokeRewrite(uri: string) {
	const context: Record<string, unknown> = {};
	vm.runInNewContext(source, context);
	const fn = context.handler as (_event: {
		request: { uri: string; querystring: Record<string, { value: string }> };
	}) => {
		statusCode?: number;
		headers?: { location?: { value: string } };
		uri?: string;
	};
	return fn({ request: { uri, querystring: {} } });
}

describe('CloudFront url-rewrite HTTP 301 parity', () => {
	it('stays within the 10 KB CloudFront Functions size limit', () => {
		expect(Buffer.byteLength(source, 'utf8')).toBeLessThan(10240);
	});

	it('returns HTTP 301 directly for every legacy /why-smrt, /start, /features, /domains alias, /blocks, /modules, and /packages/<slug> redirect', () => {
		const guarded = redirectRoutes.filter((route) =>
			/^\/(features|domains\/|blocks|modules|packages\/|faq|sdk|saadl|themes)|^\/(why-smrt|start|components|docs\/agents|docs\/interaction)$/.test(
				route.path
			)
		);
		expect(guarded.length).toBeGreaterThan(150);

		for (const route of guarded) {
			const res = invokeRewrite(route.path);
			expect(res.statusCode, `${route.path} did not return 301`).toBe(301);
			expect(res.headers?.location?.value, route.path).toBe(route.target);
		}

		// /packages is now a live page and must rewrite to /packages.html instead of redirecting.
		const pkgIndex = invokeRewrite('/packages');
		expect(pkgIndex.statusCode).toBeUndefined();
		expect(pkgIndex.uri).toBe('/packages.html');

		// Unknown paths must fall through so S3 serves 404 rather than a bogus 301.
		for (const unknownPath of ['/features/sell/does-not-exist', '/features/unknown']) {
			const res = invokeRewrite(unknownPath);
			expect(res.statusCode, unknownPath).toBeUndefined();
		}
	});
});
