import { cleanup, fireEvent, render, within } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { KITCHEN_COMMAND } from '$lib/commands';
import { domainPath, domains } from '$lib/data/domains';
import { contentRoutes, stripQueryAndHash } from '$lib/server/route-inventory';
import { toolingGuides } from '$lib/data/tooling';
import { whyNavEntries, whyTopics } from '$lib/data/why-topics';
import { SMRT_VERSION } from '$lib/version';
import Landing from './+page.svelte';
import WhyPage from './why/+page.svelte';
import BuildingBlocksPage from './why/building-blocks/+page.svelte';
import WhyTopicPage from './why/[slug]/+page.svelte';
import PackagesOverview from './packages/+page.svelte';
import DomainsIndex from './domains/+page.svelte';
import BuildPage from './build/+page.svelte';
import Demo from './demo/+page.svelte';
import Tools from './tools/+page.svelte';

vi.mock('$app/navigation', () => ({ goto: vi.fn(), replaceState: vi.fn() }));

beforeEach(() => {
	vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
	// eslint-disable-next-line no-unused-vars
	HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
		this.open = true;
	});
	// eslint-disable-next-line no-unused-vars
	HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
		this.open = false;
	});
});

afterEach(() => {
	cleanup();
	document.head.innerHTML = '';
	vi.restoreAllMocks();
});

const pages = {
	'/': Landing,
	'/why': WhyPage,
	'/why/building-blocks': BuildingBlocksPage,
	'/packages': PackagesOverview,
	'/domains': DomainsIndex,
	'/build': BuildPage,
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

const text = (node: Element | null | undefined) =>
	node?.textContent?.replace(/\s+/g, ' ').trim() ?? '';

describe('/ (the landing page)', () => {
	it('leads with agentic software, a built-in brain, dashboards people can talk to, and 3-door CTAs', () => {
		const { container } = render(Landing);

		expect(text(container.querySelector('h1'))).toBe(
			'Build agentic software — a brain for your app, and dashboards people can talk to.'
		);
		expect([...container.querySelectorAll('h1 em')].map(text)).toEqual(['agentic software']);
		expect(text(container.querySelector('.sub'))).toContain('refactors the wheel');
		expect(
			[...container.querySelectorAll('.cta a')].map((a) => [text(a), a.getAttribute('href')])
		).toEqual([
			['Start building', '/build'],
			['Why smrt?', '/why']
		]);
	});

	it('prints the kitchen command Getting Started prints, at the documented release', () => {
		const { container } = render(Landing);

		expect(text(container.querySelector('.cmd'))).toBe(KITCHEN_COMMAND);
		expect(KITCHEN_COMMAND).toBe(`npx -y @happyvertical/smrt-cli@${SMRT_VERSION} kitchen my-app`);
	});

	it('links every headache card to its deep dive and consolidates domains into one section', () => {
		const { container } = render(Landing);

		expect([...container.querySelectorAll('h2')].map(text)).toEqual([
			'Six headaches smrt takes off your plate.',
			"What's in the box — and the shared wiring every part inherits.",
			'See how it looks in TypeScript.',
			'Three ways to a running app.',
			'Agents are welcome here too.'
		]);

		const headacheLinks = [...container.querySelectorAll('.problems a.problem-card')].map((a) =>
			a.getAttribute('href')
		);
		expect(headacheLinks).toEqual(whyNavEntries.map((item) => item.href));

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

		await fireEvent.click(panel.getByRole('tab', { name: 'Built-in assistant' }));
		expect(text(status)).toBe('Showing Built-in assistant layer');
		const assistantPanel = container.querySelector('#panel-assistant') as HTMLElement;
		expect(assistantPanel.hidden).toBe(false);
		expect(text(assistantPanel)).toContain('mountAssistantRoutes');
	});

	it('links only to non-redirect pages and /llms.txt', () => {
		const { container } = render(Landing);
		const served = new Set(contentRoutes.map((route) => route.path));
		const paths = [...container.querySelectorAll('a')]
			.map((a) => stripQueryAndHash(a.getAttribute('href') ?? ''))
			.filter((path) => path !== '/llms.txt');

		expect(paths.length).toBeGreaterThan(14);
		for (const path of paths) expect(served.has(path), path).toBe(true);
	});

	it('keeps banned words out of the copy', () => {
		const { container } = render(Landing);

		expect(text(container)).not.toMatch(
			new RegExp(['domain-specific', 'software agents', 'SM' + 'RT\\b'].join('|'))
		);
	});
});

describe('/why and /build', () => {
	it('renders the refactor-the-wheel thesis, 6 headache deep-dive cards, and readiness levels on /why', () => {
		const { container } = render(WhyPage);
		const content = text(container);

		expect(content).toContain('refactors the wheel');
		expect(content).toContain('Six headaches — and how smrt eliminates each one.');
		expect(content).toContain('Typical split stack vs smrt stack.');
		expect(content).toContain('Three separate trust boundaries.');
		expect(content).toContain('Release readiness contract.');
		expect(content).toContain('Roadmap / External');
	});

	it('renders the three build tracks on /build', () => {
		const { container } = render(BuildPage);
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

describe('/why/building-blocks and /why/[slug]', () => {
	it('renders the six building-block families and opens ScreenshotModal on thumbnail click', async () => {
		const { container } = render(BuildingBlocksPage);
		expect(container.querySelectorAll('.family-card')).toHaveLength(6);

		const enlargeBtn = container.querySelector('button.thumb-btn') as HTMLButtonElement;
		expect(enlargeBtn).toBeTruthy();
		await fireEvent.click(enlargeBtn);

		const dialog = container.querySelector('dialog.shot-modal') as HTMLDialogElement;
		expect(dialog.open).toBe(true);
		expect(dialog.querySelector('img')?.getAttribute('src')).toMatch(
			/^\/screenshots\/(families|why)\//
		);
	});

	it.each(whyTopics.map((topic) => [topic.slug, topic] as const))(
		'renders /why/%s with screenshots, modal lightbox, and step-by-step stages',
		async (slug, topic) => {
			const { container } = render(WhyTopicPage, { props: { data: { topic } } });

			expect(container.querySelectorAll('h1')).toHaveLength(1);
			expect(text(container.querySelector('h1'))).toBe(topic.title);
			expect(container.querySelectorAll('.stage-card').length).toBe(topic.stages.length);

			const zoomBtn = container.querySelector('button.shot-zoom-btn') as HTMLButtonElement;
			expect(zoomBtn).toBeTruthy();
			await fireEvent.click(zoomBtn);
			const dialog = container.querySelector('dialog.shot-modal') as HTMLDialogElement;
			expect(dialog.open).toBe(true);

			if (slug === 'human-review') {
				expect(container.querySelector('#try-staged-form')).toBeTruthy();
			}
			if (slug === 'ai-tuning') {
				expect(container.querySelector('#try-directive-queue')).toBeTruthy();
				const textarea = container.querySelector('textarea') as HTMLTextAreaElement;
				expect(textarea).toBeTruthy();
				const initialValue = textarea.value;
				await fireEvent.input(textarea, { target: { value: 'Edited directive instruction' } });
				await fireEvent.click(
					within(container.querySelector('.live-widget') as HTMLElement).getByRole('button', {
						name: 'Approve'
					})
				);
				await fireEvent.click(
					within(container.querySelector('.live-widget') as HTMLElement).getByRole('button', {
						name: 'Reset proposal'
					})
				);
				expect((container.querySelector('textarea') as HTMLTextAreaElement).value).toBe(
					initialValue
				);
			}
		}
	);
});

describe('/packages filters', () => {
	it('filters packages by readiness and capability/interface pills', async () => {
		const { container } = render(PackagesOverview);
		const readinessGroup = within(
			container.querySelector('[aria-label="Filter by readiness"]') as HTMLElement
		);
		await fireEvent.click(readinessGroup.getByRole('button', { name: /Experimental/ }));
		expect(container.textContent).toContain('smrt-approvals');
		expect(container.textContent).not.toContain('smrt-core');

		await fireEvent.click(readinessGroup.getByRole('button', { name: 'All readiness' }));
		const surfaceGroup = within(
			container.querySelector('[aria-label="Filter by capabilities and interfaces"]') as HTMLElement
		);
		await fireEvent.click(surfaceGroup.getByRole('button', { name: /^MCP\b/ }));
		expect(container.textContent).toContain('packages matching');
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
