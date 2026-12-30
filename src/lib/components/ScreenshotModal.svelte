<script lang="ts">
	export interface ModalShot {
		src: string;
		alt: string;
		chromeTitle: string;
		badge?: string;
		caption: string;
		/** File pixels per CSS pixel, so a hi-dpi file is not enlarged at 1:1. */
		pixelRatio?: number;
	}

	let {
		shots = [],
		activeIndex = null,
		onclose,
		onselect
	}: {
		shots: readonly ModalShot[];
		activeIndex: number | null;
		onclose: () => void;
		onselect?: (_index: number) => void;
	} = $props();

	let dialogEl: HTMLDialogElement | undefined = $state();
	let stageEl: HTMLDivElement | undefined = $state();
	let nativeZoom = $state(false);
	let dragging = $state(false);
	let dragOrigin = { x: 0, y: 0, scrollLeft: 0, scrollTop: 0 };
	const current = $derived(
		activeIndex !== null && activeIndex >= 0 && activeIndex < shots.length
			? shots[activeIndex]
			: null
	);

	$effect(() => {
		if (!dialogEl) return;
		if (current) {
			if (!dialogEl.open) {
				nativeZoom = false;
				dialogEl.showModal();
			}
		} else if (dialogEl.open) {
			nativeZoom = false;
			dialogEl.close();
		}
	});

	function step(delta: number) {
		if (activeIndex === null || shots.length < 2) return;
		nativeZoom = false;
		const next = (activeIndex + delta + shots.length) % shots.length;
		onselect?.(next);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!current) return;
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			step(-1);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			step(1);
		}
	}

	function handleBackdropClick(event: MouseEvent) {
		if (event.target === dialogEl) onclose();
	}

	function handleStagePointerDown(event: PointerEvent) {
		if (!nativeZoom || !stageEl || event.button !== 0) return;
		dragging = true;
		dragOrigin = {
			x: event.clientX,
			y: event.clientY,
			scrollLeft: stageEl.scrollLeft,
			scrollTop: stageEl.scrollTop
		};
		stageEl.setPointerCapture?.(event.pointerId);
	}

	function handleStagePointerMove(event: PointerEvent) {
		if (!dragging || !stageEl) return;
		stageEl.scrollLeft = dragOrigin.scrollLeft - (event.clientX - dragOrigin.x);
		stageEl.scrollTop = dragOrigin.scrollTop - (event.clientY - dragOrigin.y);
	}

	function handleStagePointerEnd(event: PointerEvent) {
		if (!dragging) return;
		dragging = false;
		stageEl?.releasePointerCapture?.(event.pointerId);
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<dialog
	bind:this={dialogEl}
	class="shot-modal"
	aria-label={current?.chromeTitle ?? 'Component screenshot preview'}
	{onclose}
	onclick={handleBackdropClick}
>
	{#if current}
		<div class="modal-frame">
			<header class="modal-bar">
				<div class="bar-title">
					<i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i>
					<strong>{current.chromeTitle}</strong>
					{#if current.badge}
						<em>{current.badge}</em>
					{/if}
				</div>
				<div class="bar-controls">
					<button
						type="button"
						class="nav-btn"
						aria-pressed={nativeZoom}
						onclick={() => (nativeZoom = !nativeZoom)}
					>
						{nativeZoom ? 'Fit width' : 'Actual size (1:1)'}
					</button>
					{#if shots.length > 1 && activeIndex !== null}
						<span class="counter">{activeIndex + 1} / {shots.length}</span>
						<button
							type="button"
							class="nav-btn"
							onclick={() => step(-1)}
							aria-label="Previous screenshot"
						>
							← Prev
						</button>
						<button
							type="button"
							class="nav-btn"
							onclick={() => step(1)}
							aria-label="Next screenshot"
						>
							Next →
						</button>
					{/if}
					<button
						type="button"
						class="close-btn"
						onclick={onclose}
						aria-label="Close screenshot preview"
					>
						Close ✕
					</button>
				</div>
			</header>

			<!-- Native-resolution panning uses pointer drag; keyboard users scroll via native dialog/overflow scrollbars. -->
			<div
				bind:this={stageEl}
				class="modal-stage"
				class:native-zoom={nativeZoom}
				class:dragging
				role="region"
				aria-label={current.chromeTitle}
				onpointerdown={handleStagePointerDown}
				onpointermove={handleStagePointerMove}
				onpointerup={handleStagePointerEnd}
				onpointercancel={handleStagePointerEnd}
			>
				<!-- With a density, no src: browsers add it as a 1x candidate that wins on 1x screens. -->
				<img
					src={current.pixelRatio ? undefined : current.src}
					srcset={current.pixelRatio ? `${current.src} ${current.pixelRatio}x` : undefined}
					alt={current.alt}
					draggable="false"
				/>
			</div>

			<footer class="modal-caption">
				<p>{current.caption}</p>
			</footer>
		</div>
	{/if}
</dialog>

<style>
	.shot-modal {
		width: min(1140px, calc(100vw - 28px));
		max-height: calc(100vh - 28px);
		margin: auto;
		padding: 0;
		border: 1px solid var(--site-line-strong);
		border-radius: 16px;
		background: var(--site-surface);
		color: var(--site-ink);
		box-shadow: 0 32px 80px rgb(0 0 0 / 55%);
		overflow: hidden;
	}
	.shot-modal::backdrop {
		background: rgb(10 8 7 / 78%);
		backdrop-filter: blur(4px);
	}
	.modal-frame {
		display: flex;
		flex-direction: column;
		max-height: calc(100vh - 30px);
	}
	.modal-bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 10px 16px;
		padding: 12px 16px;
		border-bottom: 1px solid var(--site-line);
		background: var(--site-sunken);
	}
	.bar-title {
		display: flex;
		align-items: center;
		gap: 7px;
		min-width: 0;
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
	}
	.bar-title i {
		flex: 0 0 auto;
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--site-line-strong);
	}
	.bar-title i:first-child {
		background: var(--site-accent);
	}
	.bar-title strong {
		margin-left: 4px;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.bar-title em {
		padding: 2px 8px;
		border-radius: 999px;
		background: var(--site-surface);
		border: 1px solid var(--site-line);
		color: var(--site-accent);
		font-size: 0.7rem;
		font-style: normal;
		font-weight: 700;
		white-space: nowrap;
	}
	.bar-controls {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.counter {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
		margin-right: 4px;
	}
	.nav-btn,
	.close-btn {
		min-height: 34px;
		padding: 0 12px;
		border: 1px solid var(--site-line-strong);
		border-radius: 8px;
		background: var(--site-surface);
		color: var(--site-ink);
		font-family: var(--site-font-sans);
		font-size: 0.82rem;
		font-weight: 600;
		cursor: pointer;
	}
	.close-btn {
		border-color: var(--site-fill);
		background: var(--site-fill);
		color: var(--site-on-fill);
	}
	.nav-btn:hover {
		border-color: var(--site-accent);
	}
	.close-btn:hover {
		filter: brightness(1.08);
	}
	.nav-btn[aria-pressed='true'] {
		border-color: var(--site-accent);
		background: var(--site-accent-soft);
		color: var(--site-accent-strong);
	}
	.modal-stage {
		overflow: auto;
		background: var(--site-paper);
	}
	.modal-stage img {
		display: block;
		width: 100%;
		height: auto;
	}
	.modal-stage.native-zoom {
		-webkit-overflow-scrolling: touch;
		user-select: none;
		touch-action: pan-x pan-y;
		cursor: grab;
	}
	.modal-stage.native-zoom.dragging {
		cursor: grabbing;
	}
	.modal-stage.native-zoom img {
		width: auto;
		max-width: none;
		height: auto;
		margin: 0 auto;
	}
	.modal-caption {
		padding: 13px 18px;
		border-top: 1px solid var(--site-line);
		background: var(--site-surface);
		color: var(--site-muted);
		font-size: 0.9rem;
	}
	.modal-caption p {
		margin: 0;
	}
</style>
