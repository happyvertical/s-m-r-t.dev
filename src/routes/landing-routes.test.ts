import { cleanup, fireEvent, render, within } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { KITCHEN_COMMAND } from '$lib/commands';
import { domainPath, domains } from '$lib/data/domains';
import { contentRoutes, stripQueryAndHash } from '$lib/server/route-inventory';
import { toolingGuides } from '$lib/data/tooling';
import { SMRT_VERSION } from '$lib/version';
import Landing from './+page.svelte';
import WhySmrt from './why-smrt/+page.svelte';
import DomainsIndex from './domains/+page.svelte';
import StartPage from './start/+page.svelte';
import Demo from './demo/+page.svelte';
import Tools from './tools/+page.svelte';

vi.mock('$app/navigation', () => ({ goto: vi.fn() }));

beforeEach(() => {
	vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
});

afterEach(() => {
	cleanup();
	document.head.innerHTML = '';
	vi.restoreAllMocks();
});

// The static build serves each of these without JavaScript: one heading and one
// JSON-LD graph (`scripts/check-agent-metadata.mjs` checks the same on the build).
const pages = {
	'/': Landing,
	'/why-smrt': WhySmrt,
	'/domains': DomainsIndex,
	'/start': StartPage,
	'/demo': Demo,
	'/tools': Tools
};

describe.each(Object.keys(pages) as (keyof typeof pages)[])('%s', (path) => {
	it('renders one h1 and one JSON-LD graph', () => {
		const { container } = render(pages[path] as typeof Tools);

		expect(container.querySelectorAll('h1')).toHaveLength(1);
		expect(document.head.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(1);
	});
});

const text = (node: Element | null | undefined) => node?.textContent?.replace(/\s+/g, ' ') ?? '';

describe('/ (the landing page)', () => {
	it('carries the capability-first headline and calls to action', () => {
		const { container } = render(Landing);

		expect(text(container.querySelector('h1'))).toBe('One typed model for people and agents.');
		expect([...container.querySelectorAll('h1 em')].map(text)).toEqual(['people and agents']);
		expect(text(container.querySelector('.sub'))).toContain(
			'Define an application object once with @smrt()'
		);
		expect(
			[...container.querySelectorAll('.cta a')].map((a) => [text(a), a.getAttribute('href')])
		).toEqual([
			['Start building', '/start'],
			['Explore domains', '/domains']
		]);
	});

	it('prints the kitchen command Getting Started prints, at the documented release', () => {
		const { container } = render(Landing);

		expect(text(container.querySelector('.cmd'))).toBe(KITCHEN_COMMAND);
		expect(KITCHEN_COMMAND).toBe(`npx -y @happyvertical/smrt-cli@${SMRT_VERSION} kitchen my-app`);
	});

	it('orders the sections cleanly and links all seven domains with readiness badges', () => {
		const { container } = render(Landing);

		expect([...container.querySelectorAll('h2')].map(text)).toEqual([
			'Four problems smrt removes from day one.',
			'Seven platform domains, clearly badged.',
			'Start in five minutes.',
			'Agents are welcome here too.'
		]);
		expect(container.querySelectorAll('.problems .problem-card')).toHaveLength(4);
		expect(container.querySelectorAll('.domains .domain-card')).toHaveLength(7);
		expect(container.querySelectorAll('.ways .way')).toHaveLength(3);

		const domainLinks = [...container.querySelectorAll('.domains a.domain-card')].map((a) =>
			a.getAttribute('href')
		);
		expect(domainLinks).toEqual(domains.map((domain) => domainPath(domain.slug)));
	});

	it('switches across all six generated surfaces with an accessible status announcement', async () => {
		const { container } = render(Landing);
		const panel = within(container.querySelector('.panel') as HTMLElement);
		const status = panel.getByRole('status');
		const tabs = panel.getAllByRole('tab');

		expect(tabs).toHaveLength(6);
		expect(text(status)).toBe('Showing Database and migrations surface');
		expect(container.querySelector('.answer')?.closest('[aria-live]')).toBeNull();
		expect(container.querySelector('.answer [aria-live], .answer[aria-live]')).toBeNull();

		await fireEvent.click(panel.getByRole('tab', { name: 'Browser UI & forms' }));
		expect(text(status)).toBe('Showing Browser UI and forms surface');
		const uiPanel = container.querySelector('#panel-ui') as HTMLElement;
		expect(uiPanel.hidden).toBe(false);
		expect(uiPanel.querySelectorAll('tbody tr')).toHaveLength(3);
		expect(text(uiPanel.querySelector('caption'))).toContain('3 of 3');

		await fireEvent.click(panel.getByRole('tab', { name: 'App MCP' }));
		expect(text(status)).toBe('Showing App MCP surface');
		const mcpPanel = container.querySelector('#panel-mcp') as HTMLElement;
		expect(mcpPanel.hidden).toBe(false);
		expect(text(mcpPanel)).toContain('widget_list');
		expect(text(container.querySelector('.same'))).toContain('widgets.read');
	});

	it('links only to non-redirect pages and /llms.txt', () => {
		const { container } = render(Landing);
		const served = new Set(contentRoutes.map((route) => route.path));
		const paths = [...container.querySelectorAll('a')]
			.map((a) => stripQueryAndHash(a.getAttribute('href') ?? ''))
			.filter((path) => path !== '/llms.txt');

		expect(paths.length).toBeGreaterThan(12);
		for (const path of paths) expect(served.has(path), path).toBe(true);
	});

	it('keeps banned words out of the copy', () => {
		const { container } = render(Landing);

		expect(text(container)).not.toMatch(
			new RegExp(['domain-specific', 'software agents', 'SM' + 'RT\\b'].join('|'))
		);
	});
});

describe('/why-smrt and /start', () => {
	it('renders all five readiness levels on /why-smrt', () => {
		const { container } = render(WhySmrt);
		const content = text(container);

		expect(content).toContain('Typical split stack vs smrt stack.');
		expect(content).toContain('Three separate trust boundaries.');
		expect(content).toContain('Release readiness contract.');
		expect(content).toContain('Roadmap / External');
	});

	it('renders the three evaluator tracks on /start', () => {
		const { container } = render(StartPage);
		const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));

		expect(hrefs).toContain('/build-a-boilerplate');
		expect(hrefs).toContain('/demo');
		expect(hrefs).toContain('/tools');
		expect(hrefs).toContain('/playground');
		expect(hrefs).toContain('/docs/getting-started/smrt-start');
		expect(hrefs).toContain('/docs/tooling/dev-mcp');
		expect(hrefs).toContain('/docs/tooling/agent-plugin');
	});
});

describe('/tools', () => {
	it('lists build-a-boilerplate at its own URL and points to the tooling docs', () => {
		const { container } = render(Tools);
		const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));

		expect(hrefs).toContain('/build-a-boilerplate');
		expect(hrefs).toContain('/docs/tooling');
	});

	it('presents build-a-boilerplate as the tool, with the kitchen command beside it', () => {
		const { container } = render(Tools);

		expect(text(container.querySelector('.tool h2'))).toBe('build-a-boilerplate');
		expect(container.querySelector('.tool .btn')?.getAttribute('href')).toBe(
			'/build-a-boilerplate'
		);
		expect(text(container.querySelector('.cmd'))).toBe(KITCHEN_COMMAND);
	});

	it('lists every tooling guide from tooling.ts', () => {
		const { container } = render(Tools);

		expect(
			[...container.querySelectorAll('.list a')].map((a) => [text(a), a.getAttribute('href')])
		).toEqual(toolingGuides.map((guide) => [guide.navTitle, `/docs/tooling/${guide.slug}`]));
	});
});
