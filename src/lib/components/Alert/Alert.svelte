<script lang="ts">
	import type { AlertProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';

	type $$Props = AlertProps & { [key: string]: unknown };

	export let variant: NonNullable<AlertProps['variant']> = 'info';
	export let title: AlertProps['title'] = undefined;
	export let dismissible = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ dismiss: void }>();
	let dismissed = false;

	// Default icons per variant
	const defaultIcons: Record<string, string> = {
		info:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" d="M12 16v-4M12 8h.01"/></svg>`,
		success: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 12l2.5 2.5L16 9"/></svg>`,
		warning: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>`,
		danger:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" d="M15 9l-6 6M9 9l6 6"/></svg>`,
	};

	$: resolvedIcon = defaultIcons[variant];
	$: classes = cn('sw-alert', `sw-alert--${variant}`, className);
</script>

{#if !dismissed}
	<div class={classes} {style} role="alert" {...$$restProps}>
		{#if resolvedIcon}
			<span class="sw-alert__icon" aria-hidden="true">{@html resolvedIcon}</span>
		{/if}

		<div class="sw-alert__body">
			{#if title}<p class="sw-alert__title">{title}</p>{/if}
			<div class="sw-alert__content"><slot /></div>
		</div>

		{#if dismissible}
			<button
				class="sw-alert__close"
				type="button"
				aria-label="Dismiss"
				on:click={() => { dismissed = true; dispatch('dismiss'); }}
			>
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<path stroke-linecap="round" d="M18 6L6 18M6 6l12 12" />
				</svg>
			</button>
		{/if}
	</div>
{/if}

<style>
	.sw-alert {
		display: flex;
		align-items: flex-start;
		gap: var(--sw-spacing-md);
		border-radius: var(--sw-alert-radius, var(--sw-radius));
		padding: var(--sw-alert-py, var(--sw-spacing-md)) var(--sw-alert-px, var(--sw-spacing-lg));
		border: var(--sw-alert-border-width, 1px) solid transparent;
		font-size: var(--sw-font-size-sm);
		line-height: 1.5;
	}

	.sw-alert--info    { background: var(--sw-primary-50);  border-color: var(--sw-primary-200);  color: var(--sw-primary-800); }
	.sw-alert--success { background: var(--sw-success-50);  border-color: var(--sw-success-200);  color: var(--sw-success-800); }
	.sw-alert--warning { background: var(--sw-warning-50);  border-color: var(--sw-warning-200);  color: var(--sw-warning-800); }
	.sw-alert--danger  { background: var(--sw-danger-50);   border-color: var(--sw-danger-200);   color: var(--sw-danger-800); }

	.sw-alert__icon {
		flex-shrink: 0;
		width: var(--sw-alert-icon-size, 1.25rem);
		height: var(--sw-alert-icon-size, 1.25rem);
		line-height: 0;
	}
	:global(.sw-alert__icon > svg) { width: 100%; height: 100%; }

	.sw-alert__body { flex: 1; min-width: 0; }
	.sw-alert__title {
		font-weight: var(--sw-font-weight-semibold);
		margin: 0 0 0.25rem;
	}
	.sw-alert__content { margin: 0; }

	.sw-alert__close {
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 1.25rem;
		height: 1.25rem;
		background: none;
		border: none;
		cursor: pointer;
		opacity: 0.6;
		color: currentColor;
		padding: 0;
		border-radius: var(--sw-radius-sm);
		transition: opacity var(--sw-transition);
	}
	.sw-alert__close:hover { opacity: 1; }
	.sw-alert__close svg { width: 1rem; height: 1rem; }
</style>
