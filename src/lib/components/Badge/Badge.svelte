<script lang="ts">
	import type { BadgeProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = BadgeProps & { [key: string]: unknown };

	export let variant: NonNullable<BadgeProps['variant']> = 'primary';
	export let size: NonNullable<BadgeProps['size']> = 'md';
	export let dot = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn(
		'sw-badge',
		`sw-badge--${variant}`,
		`sw-badge--${size}`,
		dot && 'sw-badge--dot',
		className
	);
</script>

<span class={classes} {style} {...$$restProps}>
	{#if dot}<span class="sw-badge__dot" aria-hidden="true"></span>{/if}
	<slot />
</span>

<style>
	.sw-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		border-radius: var(--sw-badge-radius, 9999px);
		font-size: var(--sw-badge-font-size, 0.75rem);
		font-weight: var(--sw-badge-font-weight, var(--sw-font-weight-medium));
		padding: var(--sw-badge-py, 0.1875rem) var(--sw-badge-px, 0.625rem);
		line-height: 1;
		white-space: nowrap;
	}

	.sw-badge--sm { font-size: 0.6875rem; padding: 0.1rem 0.4rem; }
	.sw-badge--lg { font-size: 0.875rem;  padding: 0.3rem 0.8rem; }

	.sw-badge--primary   { background: var(--sw-primary-100);  color: var(--sw-primary-700); }
	.sw-badge--secondary { background: var(--sw-secondary);    color: var(--sw-secondary-foreground); }
	.sw-badge--success   { background: var(--sw-success-100);  color: var(--sw-success-700); }
	.sw-badge--warning   { background: var(--sw-warning-100);  color: var(--sw-warning-700); }
	.sw-badge--danger    { background: var(--sw-danger-100);   color: var(--sw-danger-700); }
	.sw-badge--outline   {
		background: transparent;
		color: var(--sw-text);
		box-shadow: inset 0 0 0 1px var(--sw-border);
	}

	.sw-badge--dot { padding-left: calc(var(--sw-badge-px, 0.625rem) - 0.25rem); }

	.sw-badge__dot {
		width: 0.375rem;
		height: 0.375rem;
		border-radius: 9999px;
		background: currentColor;
		flex-shrink: 0;
	}
</style>
