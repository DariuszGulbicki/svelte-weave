<script lang="ts">
	import type { HeadingProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = HeadingProps & { [key: string]: unknown };

	export let level: NonNullable<HeadingProps['level']> = 2;
	/** Override visual size without changing the semantic heading level. */
	export let size: HeadingProps['size'] = undefined;
	export let truncate = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: visualSize = size ?? level;
	$: classes = cn(
		'sw-heading',
		`sw-heading--${visualSize}`,
		truncate && 'sw-heading--truncate',
		className
	);
</script>

<svelte:element this={`h${level}`} class={classes} {style} {...$$restProps}>
	<slot />
</svelte:element>

<style>
	.sw-heading {
		font-family: inherit;
		font-weight: var(--sw-heading-weight, var(--sw-font-weight-semibold));
		line-height: var(--sw-heading-line-height, 1.25);
		color: var(--sw-text);
		margin: 0;
	}

	.sw-heading--1 { font-size: 2.25rem;  letter-spacing: -0.025em; }
	.sw-heading--2 { font-size: 1.875rem; letter-spacing: -0.02em; }
	.sw-heading--3 { font-size: 1.5rem;   letter-spacing: -0.015em; }
	.sw-heading--4 { font-size: 1.25rem;  letter-spacing: -0.01em; }
	.sw-heading--5 { font-size: 1.125rem; }
	.sw-heading--6 { font-size: 1rem; }

	.sw-heading--truncate {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
