<script lang="ts">
	import type { ModalProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';
	import { BROWSER } from 'esm-env';

	type $$Props = ModalProps & { [key: string]: unknown };

	export let open = false;
	export let title: ModalProps['title'] = undefined;
	export let description: ModalProps['description'] = undefined;
	export let closable = true;
	export let size: NonNullable<ModalProps['size']> = 'md';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ close: void }>();

	function close() {
		if (!closable) return;
		open = false;
		dispatch('close');
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && open && closable) close();
	}

	// Prevent body scroll when open
	$: if (BROWSER) {
		document.body.style.overflow = open ? 'hidden' : '';
	}

	import { onDestroy } from 'svelte';
	onDestroy(() => { if (BROWSER) document.body.style.overflow = ''; });

	$: classes = cn('sw-modal', `sw-modal--${size}`, className);
</script>

<svelte:window on:keydown={handleKeydown} />

{#if open}
	<!-- svelte-ignore a11y-click-events-have-key-events -->
	<!-- svelte-ignore a11y-no-static-element-interactions -->
	<div
		class="sw-modal-backdrop"
		on:click={(e) => { if (e.target === e.currentTarget) close(); }}
		aria-hidden="true"
	></div>

	<div
		class="sw-modal-positioner"
		role="dialog"
		aria-modal="true"
		aria-label={title}
		aria-describedby={description ? 'sw-modal-desc' : undefined}
		{style}
		{...$$restProps}
	>
		<div class={classes}>
			<!-- Header -->
			{#if title !== undefined || closable}
				<div class="sw-modal__header">
					{#if title}<h2 class="sw-modal__title">{title}</h2>{/if}
					{#if description}<p class="sw-modal__desc" id="sw-modal-desc">{description}</p>{/if}
					{#if closable}
						<button class="sw-modal__close" type="button" aria-label="Close dialog" on:click={close}>
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
								<path stroke-linecap="round" d="M18 6L6 18M6 6l12 12" />
							</svg>
						</button>
					{/if}
				</div>
			{/if}

			<!-- Body -->
			<div class="sw-modal__body"><slot /></div>

			<!-- Footer -->
			{#if $$slots.footer}
				<div class="sw-modal__footer"><slot name="footer" /></div>
			{/if}
		</div>
	</div>
{/if}

<style>
	.sw-modal-backdrop {
		position: fixed;
		inset: 0;
		background: var(--sw-modal-backdrop, rgba(0,0,0,0.5));
		z-index: 400;
		animation: sw-fade-in 0.15s ease both;
	}

	.sw-modal-positioner {
		position: fixed;
		inset: 0;
		z-index: 401;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
		pointer-events: none;
	}

	.sw-modal {
		background: var(--sw-modal-bg, var(--sw-bg));
		border-radius: var(--sw-modal-radius, var(--sw-radius-lg));
		box-shadow: var(--sw-modal-shadow, var(--sw-shadow-lg));
		width: 100%;
		max-height: calc(100vh - 2rem);
		overflow-y: auto;
		pointer-events: auto;
		display: flex;
		flex-direction: column;
		animation: sw-modal-in 0.2s ease both;
	}

	.sw-modal--sm { max-width: 24rem; }
	.sw-modal--md { max-width: var(--sw-modal-max-width, 32rem); }
	.sw-modal--lg { max-width: 48rem; }
	.sw-modal--xl { max-width: 64rem; }
	.sw-modal--full { max-width: 100%; margin: 0; border-radius: 0; height: 100vh; max-height: 100vh; }

	.sw-modal__header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: var(--sw-spacing-md);
		padding: var(--sw-modal-p, var(--sw-spacing-xl));
		padding-bottom: var(--sw-spacing-md);
		border-bottom: 1px solid var(--sw-border);
	}

	.sw-modal__title {
		font-size: var(--sw-font-size-lg);
		font-weight: var(--sw-font-weight-semibold);
		color: var(--sw-text);
		margin: 0;
		line-height: 1.25;
	}
	.sw-modal__desc {
		font-size: var(--sw-font-size-sm);
		color: var(--sw-text-muted);
		margin: 0.25rem 0 0;
	}

	.sw-modal__close {
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 1.75rem;
		background: none;
		border: none;
		cursor: pointer;
		color: var(--sw-text-muted);
		margin: -0.25rem -0.25rem -0.25rem 0;
		border-radius: var(--sw-radius);
		padding: 0;
		transition: background var(--sw-transition), color var(--sw-transition);
	}
	.sw-modal__close:hover { background: var(--sw-secondary); color: var(--sw-text); }
	.sw-modal__close svg { width: 1.125rem; height: 1.125rem; }

	.sw-modal__body { padding: var(--sw-modal-p, var(--sw-spacing-xl)); flex: 1; }

	.sw-modal__footer {
		padding: var(--sw-spacing-md) var(--sw-modal-p, var(--sw-spacing-xl));
		border-top: 1px solid var(--sw-border);
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: var(--sw-spacing-sm);
	}

	@keyframes sw-modal-in {
		from { opacity: 0; transform: scale(0.96) translateY(-0.5rem); }
		to   { opacity: 1; transform: scale(1) translateY(0); }
	}
	@keyframes sw-fade-in {
		from { opacity: 0; }
		to   { opacity: 1; }
	}
</style>
