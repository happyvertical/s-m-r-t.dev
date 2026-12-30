import { libraryCookbooks } from '@happyvertical/smrt-planner/core';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Page from './+page.svelte';

vi.mock('$app/navigation', () => ({ goto: vi.fn(), replaceState: vi.fn() }));

beforeEach(() => {
	sessionStorage.clear();
});

afterEach(() => {
	cleanup();
});

describe('demo: cookbook index and straightforward custom stack chooser (#462)', () => {
	it('lands on the ready-to-go cookbook index with links that launch each app directly', () => {
		const { container } = render(Page);

		expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
		const cookbookLinks = [...container.querySelectorAll<HTMLAnchorElement>('a.cookbook-link')].map(
			(a) => a.getAttribute('href')
		);

		expect(cookbookLinks).toHaveLength(libraryCookbooks.length);
		for (const cookbook of libraryCookbooks) {
			expect(cookbookLinks).toContain(`/build-a-boilerplate?cookbook=${cookbook.id}`);
		}
		expect(container.querySelector('canvas')).toBeNull();
		const copy = container.textContent?.replace(/\s+/g, ' ') ?? '';
		expect(copy).toMatch(/Every app here has an assistant you can talk to/i);
		expect(copy).toMatch(/no server behind the scenes/i);
		expect(copy).toMatch(/small starter model/i);
		expect(copy).toMatch(
			/in a real app your assistant runs on a full-strength model that's much smarter/i
		);
	});

	it('switches to the custom stack chooser, toggles capabilities, and builds the planner handoff link', async () => {
		const { container } = render(Page);

		await fireEvent.click(screen.getByRole('button', { name: /^Custom\b/i }));
		expect(
			screen.getByRole('heading', { level: 2, name: /Pick the features your app needs/i })
		).toBeTruthy();

		const customersCheckbox = screen.getByRole('checkbox', { name: /Customers/i });
		await fireEvent.click(customersCheckbox);

		const openLink = [
			...container.querySelectorAll<HTMLAnchorElement>('.selection-actions a')
		].find((a) => a.textContent?.includes('Open in planner'));
		expect(openLink?.getAttribute('href')).toBe('/build-a-boilerplate?features=customers');
	});

	it('uses no banned phrases', () => {
		const { container } = render(Page);

		expect(container.textContent).not.toMatch(
			/business software|software agents?|AI decision engine|domain-specific|world models/i
		);
	});
});
