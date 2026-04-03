<script lang="ts">
	import type { ToastItem } from './toast.js';
	import { cn } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';

	export let item: ToastItem;

	const dispatch = createEventDispatcher<{ dismiss: string }>();

	const icons: Record<string, string> = {
		success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 12l2.5 2.5L16 9"/></svg>`,
		error:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" d="M15 9l-6 6M9 9l6 6"/></svg>`,
		warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>`,
		info:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" d="M12 16v-4M12 8h.01"/></svg>`,
	};

	$: classes = cn('sw-toast', `sw-toast--${item.variant}`);
</script>

<div class={classes} role="status" aria-live="polite">
	<span class="sw-toast__icon" aria-hidden="true">{@html icons[item.variant]}</span>
	<div class="sw-toast__body">
		{#if item.title}<p class="sw-toast__title">{item.title}</p>{/if}
		<p class="sw-toast__msg">{item.message}</p>
	</div>
	<button
		class="sw-toast__close"
		type="button"
		aria-label="Dismiss"
		on:click={() => dispatch('dismiss', item.id)}
	>
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
			<path stroke-linecap="round" d="M18 6L6 18M6 6l12 12" />
		</svg>
	</button>
</div>

<style>
	.sw-toast {
		display: flex;
		align-items: flex-start;
		gap: var(--sw-spacing-md);
		background: var(--sw-toast-bg, var(--sw-bg));
		border-radius: var(--sw-toast-radius, var(--sw-radius));
		box-shadow: var(--sw-toast-shadow, var(--sw-shadow-lg));
		padding: var(--sw-toast-py, var(--sw-spacing-md)) var(--sw-toast-px, var(--sw-spacing-lg));
		max-width: var(--sw-toast-max-width, 24rem);
		width: 100%;
		border-left: 4px solid transparent;
		animation: sw-toast-in 0.25s ease both;
	}

	.sw-toast--success { border-left-color: var(--sw-success); }
	.sw-toast--error   { border-left-color: var(--sw-danger); }
	.sw-toast--warning { border-left-color: var(--sw-warning); }
	.sw-toast--info    { border-left-color: var(--sw-primary); }

	.sw-toast__icon {
		flex-shrink: 0;
		width: 1.25rem;
		height: 1.25rem;
		line-height: 0;
		margin-top: 0.0625rem;
	}
	:global(.sw-toast__icon > svg) { width: 100%; height: 100%; }
	.sw-toast--success .sw-toast__icon { color: var(--sw-success); }
	.sw-toast--error   .sw-toast__icon { color: var(--sw-danger); }
	.sw-toast--warning .sw-toast__icon { color: var(--sw-warning); }
	.sw-toast--info    .sw-toast__icon { color: var(--sw-primary); }

	.sw-toast__body { flex: 1; min-width: 0; }
	.sw-toast__title { font-weight: var(--sw-font-weight-semibold); font-size: var(--sw-font-size-sm); margin: 0 0 0.125rem; color: var(--sw-text); }
	.sw-toast__msg   { font-size: var(--sw-font-size-sm); margin: 0; color: var(--sw-text-muted); }

	.sw-toast__close {
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 1.25rem;
		height: 1.25rem;
		background: none;
		border: none;
		cursor: pointer;
		opacity: 0.5;
		color: var(--sw-text);
		padding: 0;
		margin-top: 0.0625rem;
		border-radius: var(--sw-radius-sm);
		transition: opacity var(--sw-transition);
	}
	.sw-toast__close:hover { opacity: 1; }
	.sw-toast__close svg { width: 0.875rem; height: 0.875rem; }

	@keyframes sw-toast-in {
		from { opacity: 0; transform: translateX(1rem); }
		to   { opacity: 1; transform: translateX(0); }
	}
</style>
