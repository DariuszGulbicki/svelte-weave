<script lang="ts">
	import type { AccordionProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { setContext } from 'svelte';
	import { writable } from 'svelte/store';

	type $$Props = AccordionProps & { [key: string]: unknown };

	export let multiple = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const openItems = writable<Set<string>>(new Set());

	setContext('sw-accordion', {
		multiple,
		openItems,
		toggle: (id: string) => {
			openItems.update((set) => {
				const next = new Set(set);
				if (next.has(id)) {
					next.delete(id);
				} else {
					if (!multiple) next.clear();
					next.add(id);
				}
				return next;
			});
		}
	});

	$: classes = cn('sw-accordion', className);
</script>

<div class={classes} {style} {...$$restProps}>
	<slot />
</div>

<style>
	.sw-accordion {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--sw-accordion-border, var(--sw-border));
		border-radius: var(--sw-accordion-radius, var(--sw-radius));
		overflow: hidden;
	}
</style>
