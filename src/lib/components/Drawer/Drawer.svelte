<script lang="ts">
	import type { DrawerProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';
	import { BROWSER } from 'esm-env';

	type $$Props = DrawerProps & { [key: string]: unknown };

	export let open = false;
	export let title: DrawerProps['title'] = undefined;
	export let side: NonNullable<DrawerProps['side']> = 'right';
	export let closable = true;
	export let size: DrawerProps['size'] = undefined;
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

	$: if (BROWSER) {
		document.body.style.overflow = open ? 'hidden' : '';
	}

	import { onDestroy } from 'svelte';
	onDestroy(() => { if (BROWSER) document.body.style.overflow = ''; });

	$: classes = cn('sw-drawer', `sw-drawer--${side}`, className);
	$: sizeStyle = size ? `--sw-drawer-${['left','right'].includes(side) ? 'width' : 'height'}:${size}` : '';
</script>

<svelte:window on:keydown={handleKeydown} />

{#if open}
	<!-- svelte-ignore a11y-click-events-have-key-events -->
	<!-- svelte-ignore a11y-no-static-element-interactions -->
	<div class="sw-drawer-backdrop" on:click={close} aria-hidden="true"></div>

	<div
		class={classes}
		{style}
		style:--sw-custom-size={size}
		role="dialog"
		aria-modal="true"
		aria-label={title}
		{...$$restProps}
	>
		{#if title !== undefined || closable}
			<div class="sw-drawer__header">
				{#if title}<h2 class="sw-drawer__title">{title}</h2>{/if}
				{#if closable}
					<button class="sw-drawer__close" type="button" aria-label="Close" on:click={close}>
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
							<path stroke-linecap="round" d="M18 6L6 18M6 6l12 12" />
						</svg>
					</button>
				{/if}
			</div>
		{/if}

		<div class="sw-drawer__body"><slot /></div>

		{#if $$slots.footer}
			<div class="sw-drawer__footer"><slot name="footer" /></div>
		{/if}
	</div>
{/if}

<style>
	.sw-drawer-backdrop {
		position: fixed;
		inset: 0;
		background: var(--sw-drawer-backdrop, rgba(0,0,0,0.5));
		z-index: 400;
		animation: sw-fade-in 0.2s ease both;
	}

	.sw-drawer {
		position: fixed;
		z-index: 401;
		background: var(--sw-drawer-bg, var(--sw-bg));
		box-shadow: var(--sw-drawer-shadow, var(--sw-shadow-lg));
		display: flex;
		flex-direction: column;
		overflow-y: auto;
	}

	.sw-drawer--right {
		top: 0; right: 0; bottom: 0;
		width: var(--sw-custom-size, var(--sw-drawer-width, 20rem));
		animation: sw-drawer-in-right 0.25s ease both;
	}
	.sw-drawer--left {
		top: 0; left: 0; bottom: 0;
		width: var(--sw-custom-size, var(--sw-drawer-width, 20rem));
		animation: sw-drawer-in-left 0.25s ease both;
	}
	.sw-drawer--top {
		top: 0; left: 0; right: 0;
		height: var(--sw-custom-size, var(--sw-drawer-height, 60vh));
		animation: sw-drawer-in-top 0.25s ease both;
	}
	.sw-drawer--bottom {
		bottom: 0; left: 0; right: 0;
		height: var(--sw-custom-size, var(--sw-drawer-height, 60vh));
		animation: sw-drawer-in-bottom 0.25s ease both;
	}

	.sw-drawer__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sw-spacing-md);
		padding: var(--sw-drawer-p, var(--sw-spacing-xl));
		padding-bottom: var(--sw-spacing-md);
		border-bottom: 1px solid var(--sw-border);
		flex-shrink: 0;
	}
	.sw-drawer__title {
		font-size: var(--sw-font-size-lg);
		font-weight: var(--sw-font-weight-semibold);
		margin: 0;
		color: var(--sw-text);
	}
	.sw-drawer__close {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 1.75rem;
		height: 1.75rem;
		background: none;
		border: none;
		cursor: pointer;
		color: var(--sw-text-muted);
		border-radius: var(--sw-radius);
		padding: 0;
		transition: background var(--sw-transition);
		flex-shrink: 0;
	}
	.sw-drawer__close:hover { background: var(--sw-secondary); }
	.sw-drawer__close svg { width: 1.125rem; height: 1.125rem; }

	.sw-drawer__body { padding: var(--sw-drawer-p, var(--sw-spacing-xl)); flex: 1; }

	.sw-drawer__footer {
		padding: var(--sw-spacing-md) var(--sw-drawer-p, var(--sw-spacing-xl));
		border-top: 1px solid var(--sw-border);
		display: flex;
		gap: var(--sw-spacing-sm);
		flex-shrink: 0;
	}

	@keyframes sw-fade-in         { from { opacity: 0; }               to { opacity: 1; } }
	@keyframes sw-drawer-in-right { from { transform: translateX(100%); } to { transform: translateX(0); } }
	@keyframes sw-drawer-in-left  { from { transform: translateX(-100%); } to { transform: translateX(0); } }
	@keyframes sw-drawer-in-top   { from { transform: translateY(-100%); } to { transform: translateY(0); } }
	@keyframes sw-drawer-in-bottom { from { transform: translateY(100%); }  to { transform: translateY(0); } }
</style>
