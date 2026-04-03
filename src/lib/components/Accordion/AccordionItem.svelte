<script lang="ts">
	import type { AccordionItemProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { getContext } from 'svelte';

	type $$Props = AccordionItemProps & { [key: string]: unknown };

	export let id: string;
	export let title: string;
	export let disabled = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const ctx = getContext<any>('sw-accordion');
	$: openItems = ctx?.openItems;
	$: isOpen = $openItems?.has(id) ?? false;

	// Standalone usage (no Accordion parent) — manage own state
	let standaloneOpen = false;
	$: open = ctx ? isOpen : standaloneOpen;

	function toggle() {
		if (disabled) return;
		if (ctx) {
			ctx.toggle(id);
		} else {
			standaloneOpen = !standaloneOpen;
		}
	}

	$: classes = cn(
		'sw-accordion-item',
		open && 'sw-accordion-item--open',
		disabled && 'sw-accordion-item--disabled',
		className
	);

	const triggerId = `sw-acc-trigger-${id}`;
	const panelId   = `sw-acc-panel-${id}`;
</script>

<div class={classes} {style} {...$$restProps}>
	<button
		class="sw-accordion-item__trigger"
		id={triggerId}
		aria-expanded={open}
		aria-controls={panelId}
		{disabled}
		type="button"
		on:click={toggle}
	>
		<span class="sw-accordion-item__title">{title}</span>
		<svg
			class="sw-accordion-item__chevron"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2.5"
			aria-hidden="true"
		>
			<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
		</svg>
	</button>

	{#if open}
		<div class="sw-accordion-item__panel" id={panelId} role="region" aria-labelledby={triggerId}>
			<div class="sw-accordion-item__content">
				<slot />
			</div>
		</div>
	{/if}
</div>

<style>
	.sw-accordion-item {
		border-bottom: 1px solid var(--sw-accordion-border, var(--sw-border));
	}
	.sw-accordion-item:last-child { border-bottom: none; }

	.sw-accordion-item__trigger {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--sw-spacing-md);
		padding: var(--sw-accordion-header-py, var(--sw-spacing-md)) var(--sw-spacing-lg);
		background: none;
		border: none;
		cursor: pointer;
		text-align: left;
		font-family: inherit;
		font-size: var(--sw-font-size-md);
		font-weight: var(--sw-font-weight-medium);
		color: var(--sw-text);
		transition: background var(--sw-transition);
	}
	.sw-accordion-item__trigger:hover { background: var(--sw-secondary); }
	.sw-accordion-item__trigger:focus-visible {
		outline: none;
		box-shadow: inset 0 0 0 2px var(--sw-ring);
		border-radius: 0;
	}
	.sw-accordion-item--disabled .sw-accordion-item__trigger {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.sw-accordion-item__chevron {
		width: 1.125rem;
		height: 1.125rem;
		flex-shrink: 0;
		color: var(--sw-text-muted);
		transition: transform var(--sw-transition);
	}
	.sw-accordion-item--open .sw-accordion-item__chevron {
		transform: rotate(180deg);
	}

	.sw-accordion-item__content {
		padding: 0 var(--sw-spacing-lg) var(--sw-accordion-content-pb, var(--sw-spacing-md));
		color: var(--sw-text);
		font-size: var(--sw-font-size-md);
		line-height: 1.6;
	}
</style>
