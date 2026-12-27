import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SITE_ORIGIN } from '$lib/site';
import { searchItems } from '$lib/data/navigation';
import { searchDocs } from '$lib/data/search';
import { GET as sitemap } from '../../routes/sitemap.xml/+server';

const llms = readFileSync('scripts/agent-docs/source.txt', 'utf8').replaceAll(
	'{{SITE_ORIGIN}}',
	SITE_ORIGIN
);

describe('Why? discovery surfaces', () => {
	it('registers the canonical 3-door and deep-dive pages in navigation, search, and the sitemap', async () => {
		const home = searchItems.filter((item) => item.href === '/');
		const why = searchItems.filter((item) => item.href === '/why');

		expect(home).toHaveLength(1);
		expect(home[0]?.label).toBe('Home');
		expect(home[0]?.keywords).toEqual(
			expect.arrayContaining(['SAADL', 'Software as Agentic Domain Logic'])
		);
		expect(why).toHaveLength(1);
		expect(why[0]?.label).toBe('Why?');
		expect(searchDocs('home')[0]).toMatchObject({
			label: 'Home',
			href: '/',
			kind: 'page'
		});
		const oldName = ['s', 'm', 'r', 't'].join('-');
		expect(searchDocs(oldName)[0]).toMatchObject({ label: 'Home', href: '/' });
		expect(searchDocs(`why ${oldName}`)[0]).toMatchObject({ label: 'Why?', href: '/why' });
		expect(searchDocs('why smrt')[0]).toMatchObject({ label: 'Why?', href: '/why' });
		expect(searchDocs('application stack')[0]).toMatchObject({ label: 'Home', href: '/' });
		expect(searchDocs('agentic software')[0]).toMatchObject({ label: 'Home', href: '/' });
		expect(searchDocs('building blocks')[0]).toMatchObject({
			label: 'Six building-block families',
			href: '/why/building-blocks'
		});
		expect(searchDocs('browse all packages')[0]).toMatchObject({
			label: 'Browse all packages',
			href: '/packages'
		});
		expect(searchDocs('features map')[0]).toMatchObject({ label: 'Demo', href: '/demo' });
		expect(searchDocs('tools')[0]).toMatchObject({ label: 'Tools', href: '/tools' });

		const sitemapXml = await (await sitemap({} as never)).text();
		expect(sitemapXml).toContain(`<loc>${SITE_ORIGIN}</loc>`);
		expect(sitemapXml).toContain(`<loc>${SITE_ORIGIN}/why</loc>`);
		expect(sitemapXml).toContain(`<loc>${SITE_ORIGIN}/why/building-blocks</loc>`);
		expect(sitemapXml).toContain(`<loc>${SITE_ORIGIN}/why/ai-tuning</loc>`);
		expect(sitemapXml).toContain(`<loc>${SITE_ORIGIN}/packages</loc>`);
		expect(sitemapXml).toContain(`<loc>${SITE_ORIGIN}/domains</loc>`);
		expect(sitemapXml).toContain(`<loc>${SITE_ORIGIN}/build</loc>`);
		expect(sitemapXml).not.toContain(`<loc>${SITE_ORIGIN}/why-smrt</loc>`);
		expect(sitemapXml).not.toContain(`<loc>${SITE_ORIGIN}/start</loc>`);
		expect(sitemapXml).not.toContain(`<loc>${SITE_ORIGIN}/features</loc>`);
	});

	it('publishes the thesis, canonical technical routes, and runtime boundary for crawlers', () => {
		expect(llms).toContain(
			'> smrt is an MIT-licensed TypeScript framework for agentic software—giving you mutually compatible building blocks'
		);
		expect(llms).toContain('three doors: Why?, Build, and Docs');
		expect(llms).toContain('seven platform domain inventories');
		expect(llms).not.toContain('Build a boilerplate');
		expect(llms).toContain(SITE_ORIGIN + '/why');
		expect(llms).toContain(SITE_ORIGIN + '/why/building-blocks');
		expect(llms).toContain(SITE_ORIGIN + '/why/ai-tuning');
		expect(llms).toContain(SITE_ORIGIN + '/packages');
		expect(llms).toContain(SITE_ORIGIN + '/domains');
		expect(llms).toContain(SITE_ORIGIN + '/build');
		expect(llms).toContain(SITE_ORIGIN + '/build-a-boilerplate');
		expect(llms).toContain(SITE_ORIGIN + '/docs —');
		expect(llms).toContain(SITE_ORIGIN + '/docs/framework/agents');
		expect(llms).toContain(SITE_ORIGIN + '/docs/reference/evidence');
		expect(llms).toContain('Awareness is not authority');
		expect(llms).toContain(SITE_ORIGIN + '/docs/capabilities/agent-legible-applications');
		expect(llms).toContain(SITE_ORIGIN + '/docs/tooling/app-mcp');
		expect(llms).toContain(
			'Runtime provenance in the development MCP: read-only and only when configured'
		);
		expect(llms).toContain('never executes the project’s application entry');
		expect(llms).not.toMatch(/\b\d+\.\d+\.\d+\b/);
	});
});
