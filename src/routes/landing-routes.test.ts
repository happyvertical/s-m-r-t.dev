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
	it('carries the agentic headline, above-the-fold summary card, and calls to action', () => {
		const { container } = render(Landing);

		expect(text(container.querySelector('h1'))).toBe(
			'Apps where people and agents work safely together.'
		);
		expect([...container.querySelectorAll('h1 em')].map(text)).toEqual(['people and agents']);
		expect(text(container.querySelector('.sub'))).toContain('built-in in-app assistant');
		expect(text(container.querySelector('.hero-map'))).toContain('Built-in in-app assistant');
		expect(text(container.querySelector('.hero-map'))).toContain('Background agent harness');
		expect(
			[...container.querySelectorAll('.cta a')].map((a) => [text(a), a.getAttribute('href')])
		).toEqual([
			['Start building', '/start'],
			['How agent permissions work', '/why-smrt']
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
			'Six problems smrt takes off your plate.',
			'One built-in agent stack. Clear permissions everywhere.',
			'See the built-in agent and permission wiring in real code.',
			'Seven platform domains, clearly badged.',
			'Start in five minutes.',
			'Agents are welcome here too.'
		]);
		expect(container.querySelectorAll('.problems .problem-card')).toHaveLength(6);
		expect(container.querySelectorAll('.layers-list li')).toHaveLength(4);
		expect(container.querySelectorAll('.domains .domain-card')).toHaveLength(7);
		expect(container.querySelectorAll('.ways .way')).toHaveLength(3);

		const domainLinks = [...container.querySelectorAll('.domains a.domain-card')].map((a) =>
			a.getAttribute('href')
		);
		expect(domainLinks).toEqual(domains.map((domain) => domainPath(domain.slug)));
	});

	it('switches across all six agent and permission layers with an accessible status announcement', async () => {
		const { container } = render(Landing);
		const panel = within(container.querySelector('.panel') as HTMLElement);
		const status = panel.getByRole('status');
		const tabs = panel.getAllByRole('tab');

		expect(tabs).toHaveLength(6);
		expect(text(status)).toBe('Showing Opt-in model and fields layer');
		expect(container.querySelector('.answer')?.closest('[aria-live]')).toBeNull();
		expect(container.querySelector('.answer [aria-live], .answer[aria-live]')).toBeNull();

		await fireEvent.click(panel.getByRole('tab', { name: 'Built-in assistant' }));
		expect(text(status)).toBe('Showing Built-in assistant layer');
		const assistantPanel = container.querySelector('#panel-assistant') as HTMLElement;
		expect(assistantPanel.hidden).toBe(false);
		expect(text(assistantPanel)).toContain('mountAssistantRoutes');

		await fireEvent.click(panel.getByRole('tab', { name: 'Background harness' }));
		expect(text(status)).toBe('Showing Background harness layer');
		const harnessPanel = container.querySelector('#panel-harness') as HTMLElement;
		expect(harnessPanel.hidden).toBe(false);
		expect(text(harnessPanel)).toContain('runHeadlessToolTurn');
		expect(text(harnessPanel)).toContain('HarnessOrchestrator');
		expect(text(container.querySelector('.same'))).toContain('support_cases.read');
		expect(text(container.querySelector('.same'))).toContain('support_cases.triage');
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
	it('renders agent permissions, built-in assistant stack, and all five readiness levels on /why-smrt', () => {
		const { container } = render(WhySmrt);
		const content = text(container);

		expect(content).toContain('How agent permissions work.');
		expect(content).toContain('Built-in assistant, background harness, and scheduled agents.');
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
