<script lang="ts">
	import type { TabsProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { setContext, createEventDispatcher } from 'svelte';
	import { writable } from 'svelte/store';

	type $$Props = TabsProps & { [key: string]: unknown };

	export let active = '';
	export let variant: NonNullable<TabsProps['variant']> = 'underline';
	export let fullWidth = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ change: string }>();
	const activeStore = writable(active);
	$: activeStore.set(active);

	setContext('sw-tabs', {
		active: activeStore,
		variant,
		setActive: (id: string) => {
			activeStore.set(id);
			active = id;
			dispatch('change', id);
		}
	});

	$: classes = cn(
		'sw-tabs',
		`sw-tabs--${variant}`,
		fullWidth && 'sw-tabs--full',
		className
	);
</script>

<div class={classes} {style} {...$$restProps}>
	<div class="sw-tabs__list" role="tablist">
		<slot name="tabs" />
	</div>
	<div class="sw-tabs__panels">
		<slot />
	</div>
</div>

<style>
	.sw-tabs { display: flex; flex-direction: column; }

	/* Underline variant */
	.sw-tabs--underline .sw-tabs__list {
		display: flex;
		border-bottom: 1px solid var(--sw-tabs-border, var(--sw-border));
		gap: 0;
	}

	/* Pills variant */
	.sw-tabs--pills .sw-tabs__list {
		display: inline-flex;
		background: var(--sw-secondary);
		border-radius: var(--sw-radius);
		padding: 0.25rem;
		gap: 0.25rem;
	}

	.sw-tabs--full .sw-tabs__list { width: 100%; }
	.sw-tabs--full :global(.sw-tab) { flex: 1; justify-content: center; }

	.sw-tabs__panels { display: block; }
</style>
