<script lang="ts">
	import type { MenuItemProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = MenuItemProps & { [key: string]: unknown };

	export let href: MenuItemProps['href'] = undefined;
	export let disabled = false;
	export let variant: NonNullable<MenuItemProps['variant']> = 'default';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn(
		'sw-menu-item',
		`sw-menu-item--${variant}`,
		disabled && 'sw-menu-item--disabled',
		className
	);
</script>

<li role="none" {style}>
	{#if href}
		<a class={classes} {href} role="menuitem" on:click {...$$restProps}>
			{#if $$slots.icon}<span class="sw-menu-item__icon"><slot name="icon" /></span>{/if}
			<slot />
		</a>
	{:else}
		<button
			class={classes}
			type="button"
			role="menuitem"
			{disabled}
			on:click
			{...$$restProps}
		>
			{#if $$slots.icon}<span class="sw-menu-item__icon"><slot name="icon" /></span>{/if}
			<slot />
		</button>
	{/if}
</li>

<style>
	.sw-menu-item {
		width: 100%;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: var(--sw-menu-item-py, 0.4375rem) var(--sw-menu-item-px, 0.75rem);
		font-family: inherit;
		font-size: var(--sw-font-size-sm);
		color: var(--sw-text);
		background: none;
		border: none;
		text-align: left;
		text-decoration: none;
		cursor: pointer;
		white-space: nowrap;
		transition: background var(--sw-transition), color var(--sw-transition);
	}
	.sw-menu-item:hover,
	.sw-menu-item:focus-visible {
		background: var(--sw-menu-item-hover, var(--sw-secondary));
		outline: none;
	}
	.sw-menu-item--danger { color: var(--sw-danger); }
	.sw-menu-item--disabled { opacity: 0.45; cursor: not-allowed; pointer-events: none; }

	.sw-menu-item__icon {
		display: inline-flex;
		align-items: center;
		--sw-icon-size: 1rem;
	}
</style>
