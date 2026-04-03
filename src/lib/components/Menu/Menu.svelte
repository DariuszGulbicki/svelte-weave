<script lang="ts">
	import type { MenuProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { clickOutside } from '$lib/utils.js';

	type $$Props = MenuProps & { [key: string]: unknown };

	export let open = false;
	export let placement: NonNullable<MenuProps['placement']> = 'bottom-start';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn('sw-menu-wrap', className);
	$: dropdownClasses = cn('sw-menu__dropdown', `sw-menu__dropdown--${placement}`);
</script>

<div class={classes} {style} use:clickOutside={() => (open = false)} {...$$restProps}>
	<slot name="trigger" {open} toggle={() => (open = !open)} close={() => (open = false)} />

	{#if open}
		<ul class={dropdownClasses} role="menu">
			<slot close={() => (open = false)} />
		</ul>
	{/if}
</div>

<style>
	.sw-menu-wrap {
		position: relative;
		display: inline-flex;
	}

	.sw-menu__dropdown {
		position: absolute;
		background: var(--sw-menu-bg, var(--sw-bg));
		border: 1px solid var(--sw-menu-border, var(--sw-border));
		border-radius: var(--sw-menu-radius, var(--sw-radius));
		box-shadow: var(--sw-menu-shadow, var(--sw-shadow-lg));
		min-width: var(--sw-menu-min-width, 10rem);
		list-style: none;
		margin: 0;
		padding: 0.375rem 0;
		z-index: 300;
		min-width: max(var(--sw-menu-min-width, 10rem), 100%);
	}

	/* Placement */
	.sw-menu__dropdown--bottom-start  { top: calc(100% + 0.375rem); left: 0; }
	.sw-menu__dropdown--bottom-end    { top: calc(100% + 0.375rem); right: 0; }
	.sw-menu__dropdown--top-start     { bottom: calc(100% + 0.375rem); left: 0; }
	.sw-menu__dropdown--top-end       { bottom: calc(100% + 0.375rem); right: 0; }
</style>
