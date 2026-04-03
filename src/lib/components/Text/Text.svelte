<script lang="ts">
	import type { TextProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = TextProps & { [key: string]: unknown };

	/** HTML element to render. */
	export let as: NonNullable<TextProps['as']> = 'p';
	export let variant: NonNullable<TextProps['variant']> = 'body';
	export let size: TextProps['size'] = undefined;
	export let weight: TextProps['weight'] = undefined;
	export let align: TextProps['align'] = undefined;
	export let truncate = false;
	export let muted = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn(
		'sw-text',
		`sw-text--${variant}`,
		size   && `sw-text--${size}`,
		weight && `sw-text--${weight}`,
		align  && `sw-text--${align}`,
		truncate && 'sw-text--truncate',
		muted    && 'sw-text--muted',
		className
	);
</script>

<svelte:element this={as} class={classes} {style} {...$$restProps}>
	<slot />
</svelte:element>

<style>
	.sw-text {
		margin: 0;
		color: var(--sw-text);
		line-height: var(--sw-text-line-height, 1.6);
		font-size: var(--sw-font-size-md);
	}

	.sw-text--body    { font-size: var(--sw-font-size-md); }
	.sw-text--lead    { font-size: var(--sw-font-size-lg); color: var(--sw-text-muted); }
	.sw-text--caption { font-size: var(--sw-font-size-sm); color: var(--sw-text-muted); }
	.sw-text--overline {
		font-size: 0.6875rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--sw-text-muted);
		font-weight: var(--sw-font-weight-semibold);
	}
	.sw-text--code {
		font-family: ui-monospace, 'Cascadia Code', 'Fira Code', monospace;
		font-size: 0.875em;
		background: var(--sw-secondary);
		padding: 0.125em 0.375em;
		border-radius: var(--sw-radius-sm);
	}

	.sw-text--sm { font-size: var(--sw-font-size-sm); }
	.sw-text--md { font-size: var(--sw-font-size-md); }
	.sw-text--lg { font-size: var(--sw-font-size-lg); }

	.sw-text--normal   { font-weight: var(--sw-font-weight-normal); }
	.sw-text--medium   { font-weight: var(--sw-font-weight-medium); }
	.sw-text--semibold { font-weight: var(--sw-font-weight-semibold); }
	.sw-text--bold     { font-weight: 700; }

	.sw-text--left   { text-align: left; }
	.sw-text--center { text-align: center; }
	.sw-text--right  { text-align: right; }

	.sw-text--truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.sw-text--muted    { color: var(--sw-text-muted); }
</style>
