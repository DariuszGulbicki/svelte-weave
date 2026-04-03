<script lang="ts">
	import type { TabProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { getContext } from 'svelte';

	type $$Props = TabProps & { [key: string]: unknown };

	export let id: string;
	export let disabled = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const ctx = getContext<any>('sw-tabs');
	$: active     = ctx?.active;
	$: variant    = ctx?.variant ?? 'underline';
	$: isActive   = $active === id;

	$: classes = cn(
		'sw-tab',
		`sw-tab--${variant}`,
		isActive && 'sw-tab--active',
		disabled && 'sw-tab--disabled',
		className
	);
</script>

<button
	class={classes}
	{style}
	role="tab"
	aria-selected={isActive}
	aria-controls={`sw-panel-${id}`}
	id={`sw-tab-${id}`}
	{disabled}
	tabindex={isActive ? 0 : -1}
	on:click={() => !disabled && ctx?.setActive(id)}
	on:keydown
	{...$$restProps}
>
	<slot />
</button>

<style>
	.sw-tab {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		font-family: inherit;
		font-size: var(--sw-font-size-md);
		font-weight: var(--sw-font-weight-medium);
		cursor: pointer;
		background: none;
		border: none;
		white-space: nowrap;
		transition: color var(--sw-transition), background var(--sw-transition);
		padding: var(--sw-tab-py, var(--sw-spacing-sm)) var(--sw-tab-px, var(--sw-spacing-lg));
	}
	.sw-tab--disabled { opacity: 0.45; cursor: not-allowed; pointer-events: none; }

	/* Underline variant */
	.sw-tab--underline {
		color: var(--sw-tab-inactive-color, var(--sw-text-muted));
		border-bottom: 2px solid transparent;
		margin-bottom: -1px;
	}
	.sw-tab--underline:hover { color: var(--sw-tab-inactive-hover, var(--sw-text)); }
	.sw-tab--underline.sw-tab--active {
		color: var(--sw-tab-active-color, var(--sw-primary));
		border-bottom-color: var(--sw-tab-active-border, var(--sw-primary));
	}

	/* Pills variant */
	.sw-tab--pills {
		color: var(--sw-tab-inactive-color, var(--sw-text-muted));
		border-radius: var(--sw-radius-sm);
	}
	.sw-tab--pills:hover { color: var(--sw-text); background: color-mix(in oklch, var(--sw-secondary-hover) 60%, transparent); }
	.sw-tab--pills.sw-tab--active {
		background: var(--sw-bg);
		color: var(--sw-text);
		box-shadow: var(--sw-shadow-sm);
	}
</style>
