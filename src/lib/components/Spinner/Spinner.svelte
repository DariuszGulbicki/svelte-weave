<script lang="ts">
	import type { SpinnerProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = SpinnerProps & { [key: string]: unknown };

	export let size: NonNullable<SpinnerProps['size']> = 'md';
	export let label = 'Loading…';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn('sw-spinner', `sw-spinner--${size}`, className);
</script>

<span class={classes} {style} role="status" aria-label={label} {...$$restProps}>
	<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
		<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2.5" opacity="0.2" />
		<path
			stroke="currentColor"
			stroke-width="2.5"
			stroke-linecap="round"
			d="M12 2a10 10 0 0 1 10 10"
		/>
	</svg>
	<span class="sw-sr-only">{label}</span>
</span>

<style>
	.sw-spinner {
		display: inline-block;
		color: var(--sw-spinner-color, var(--sw-primary));
		line-height: 0;
		vertical-align: middle;
	}

	.sw-spinner--sm { width: var(--sw-spinner-size-sm, 1rem);   height: var(--sw-spinner-size-sm, 1rem); }
	.sw-spinner--md { width: var(--sw-spinner-size-md, 1.5rem); height: var(--sw-spinner-size-md, 1.5rem); }
	.sw-spinner--lg { width: var(--sw-spinner-size-lg, 2.5rem); height: var(--sw-spinner-size-lg, 2.5rem); }

	.sw-spinner svg {
		width: 100%;
		height: 100%;
		animation: sw-spin 0.75s linear infinite;
	}

	@keyframes sw-spin { to { transform: rotate(360deg); } }

	.sw-sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border: 0;
	}
</style>
