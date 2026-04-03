<script lang="ts">
	import type { DividerProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = DividerProps & { [key: string]: unknown };

	export let orientation: NonNullable<DividerProps['orientation']> = 'horizontal';
	export let label: DividerProps['label'] = undefined;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn(
		'sw-divider',
		`sw-divider--${orientation}`,
		label && 'sw-divider--labeled',
		className
	);
</script>

<div class={classes} {style} aria-hidden="true" {...$$restProps}>
	{#if label}<span class="sw-divider__label">{label}</span>{/if}
</div>

<style>
	.sw-divider {
		display: flex;
		align-items: center;
		color: var(--sw-divider-label-color, var(--sw-text-muted));
		font-size: var(--sw-divider-label-size, 0.8125rem);
	}

	.sw-divider--horizontal {
		width: 100%;
		margin: var(--sw-divider-my, var(--sw-spacing-md)) 0;
	}

	.sw-divider--horizontal::before,
	.sw-divider--horizontal::after {
		content: '';
		flex: 1;
		border-top: var(--sw-divider-thickness, 1px) solid var(--sw-divider-color, var(--sw-border));
	}

	.sw-divider--labeled::before { margin-right: var(--sw-divider-gap, var(--sw-spacing-md)); }
	.sw-divider--labeled::after  { margin-left:  var(--sw-divider-gap, var(--sw-spacing-md)); }

	.sw-divider--vertical {
		display: inline-flex;
		align-self: stretch;
		width: var(--sw-divider-thickness, 1px);
		background: var(--sw-divider-color, var(--sw-border));
		margin: 0 var(--sw-divider-mx, var(--sw-spacing-md));
	}
</style>
