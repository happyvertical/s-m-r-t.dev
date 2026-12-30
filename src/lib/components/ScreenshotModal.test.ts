import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ScreenshotModal, { type ModalShot } from './ScreenshotModal.svelte';

const sampleShots: ModalShot[] = [
	{
		src: '/screenshots/families/users-list.png',
		alt: 'User List preview',
		chromeTitle: 'User List · @happyvertical/smrt-users',
		badge: 'Accounts',
		caption: 'Manage users and memberships.'
	},
	{
		src: '/screenshots/families/permission-picker.png',
		alt: 'Permission Picker preview',
		chromeTitle: 'Permission Picker · @happyvertical/smrt-ui',
		badge: 'Permissions',
		caption: 'Assign normalized scopes.'
	}
];

beforeEach(() => {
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
	vi.restoreAllMocks();
});

describe('ScreenshotModal', () => {
	it('stays closed when activeIndex is null and opens when an index is selected', () => {
		const onclose = vi.fn();
		const { container } = render(ScreenshotModal, {
			props: { shots: sampleShots, activeIndex: null, onclose }
		});
		const dialog = container.querySelector('dialog') as HTMLDialogElement;
		expect(dialog.open).toBe(false);

		render(ScreenshotModal, {
			props: { shots: sampleShots, activeIndex: 0, onclose }
		});
		expect(screen.getByText('User List · @happyvertical/smrt-users')).toBeTruthy();
		expect(screen.getByText('1 / 2')).toBeTruthy();
		expect(screen.getByAltText('User List preview').getAttribute('src')).toBe(
			'/screenshots/families/users-list.png'
		);
	});

	it('steps between screenshots via buttons and keyboard arrows and closes on Close', async () => {
		const onclose = vi.fn();
		const onselect = vi.fn();
		render(ScreenshotModal, {
			props: { shots: sampleShots, activeIndex: 0, onclose, onselect }
		});

		await fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));
		expect(onselect).toHaveBeenCalledWith(1);

		await fireEvent.click(screen.getByRole('button', { name: 'Previous screenshot' }));
		expect(onselect).toHaveBeenCalledWith(1);

		await fireEvent.keyDown(window, { key: 'ArrowRight' });
		expect(onselect).toHaveBeenLastCalledWith(1);

		await fireEvent.keyDown(window, { key: 'ArrowLeft' });
		expect(onselect).toHaveBeenLastCalledWith(1);

		const zoomBtn = screen.getByRole('button', { name: 'Actual size (1:1)' });
		expect(zoomBtn.getAttribute('aria-pressed')).toBe('false');
		await fireEvent.click(zoomBtn);
		expect(screen.getByRole('button', { name: 'Fit width' }).getAttribute('aria-pressed')).toBe(
			'true'
		);

		const img = screen.getByAltText('User List preview');
		expect(img.getAttribute('draggable')).toBe('false');
		const stage = img.closest('.modal-stage') as HTMLElement;
		stage.scrollLeft = 20;
		stage.scrollTop = 30;
		await fireEvent.pointerDown(stage, { button: 0, clientX: 100, clientY: 120, pointerId: 1 });
		await fireEvent.pointerMove(stage, { clientX: 70, clientY: 95, pointerId: 1 });
		await fireEvent.pointerUp(stage, { pointerId: 1 });
		expect(stage.scrollLeft).toBe(50);
		expect(stage.scrollTop).toBe(55);

		await fireEvent.click(screen.getByRole('button', { name: 'Close screenshot preview' }));
		expect(onclose).toHaveBeenCalledTimes(1);
	});

	it('passes the pixel ratio to the image only for hi-dpi shots', async () => {
		const shots = [{ ...sampleShots[0], pixelRatio: 2.5 }, sampleShots[1]];
		const { rerender } = render(ScreenshotModal, {
			props: { shots, activeIndex: 0, onclose: vi.fn() }
		});
		expect(screen.getByAltText('User List preview').getAttribute('srcset')).toBe(
			'/screenshots/families/users-list.png 2.5x'
		);
		expect(screen.getByAltText('User List preview').hasAttribute('src')).toBe(false);

		await rerender({ activeIndex: 1 });
		const plain = screen.getByAltText('Permission Picker preview');
		expect(plain.hasAttribute('srcset')).toBe(false);
		expect(plain.getAttribute('src')).toBe('/screenshots/families/permission-picker.png');
	});
});
