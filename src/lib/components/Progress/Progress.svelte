<script lang="ts">
	import type { ProgressProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = ProgressProps & { [key: string]: unknown };

	export let value = 0;
	export let max = 100;
	export let variant: NonNullable<ProgressProps['variant']> = 'primary';
	export let size: NonNullable<ProgressProps['size']> = 'md';
	export let label: ProgressProps['label'] = undefined;
	export let showPercent = false;
	export let striped = false;
	export let animated = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: pct = Math.min(100, Math.max(0, (value / max) * 100));

	$: classes = cn('sw-progress', `sw-progress--${variant}`, `sw-progress--${size}`, className);
	$: fillClasses = cn(
		'sw-progress__fill',
		striped && 'sw-progress__fill--striped',
		animated && 'sw-progress__fill--animated'
	);
</script>

{#if label || showPercent}
	<div class="sw-progress__header">
		{#if label}<span class="sw-progress__label">{label}</span>{/if}
		{#if showPercent}<span class="sw-progress__pct">{Math.round(pct)}%</span>{/if}
	</div>
{/if}
<div
	class={classes}
	{style}
	role="progressbar"
	aria-valuenow={value}
	aria-valuemin={0}
	aria-valuemax={max}
	aria-label={label}
	{...$$restProps}
>
	<div class={fillClasses} style="width:{pct}%"></div>
</div>

<style>
	.sw-progress__header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: var(--sw-spacing-xs);
		font-size: var(--sw-font-size-sm);
		color: var(--sw-text);
	}
	.sw-progress__label { font-weight: var(--sw-font-weight-medium); }
	.sw-progress__pct   { color: var(--sw-text-muted); }

	.sw-progress {
		background: var(--sw-progress-bg, var(--sw-secondary));
		border-radius: var(--sw-progress-radius, 9999px);
		overflow: hidden;
		width: 100%;
	}

	.sw-progress--sm { height: 0.25rem; }
	.sw-progress--md { height: var(--sw-progress-height, 0.5rem); }
	.sw-progress--lg { height: 0.75rem; }

	.sw-progress__fill {
		height: 100%;
		border-radius: inherit;
		transition: width 0.4s ease;
	}

	.sw-progress--primary   .sw-progress__fill { background: var(--sw-primary); }
	.sw-progress--success   .sw-progress__fill { background: var(--sw-success); }
	.sw-progress--warning   .sw-progress__fill { background: var(--sw-warning); }
	.sw-progress--danger    .sw-progress__fill { background: var(--sw-danger); }
	.sw-progress--secondary .sw-progress__fill { background: var(--sw-secondary-foreground); }

	.sw-progress__fill--striped {
		background-image: linear-gradient(
			45deg,
			rgba(255,255,255,0.15) 25%, transparent 25%,
			transparent 50%, rgba(255,255,255,0.15) 50%,
			rgba(255,255,255,0.15) 75%, transparent 75%
		);
		background-size: 1rem 1rem;
	}
	.sw-progress__fill--animated { animation: sw-progress-stripe 1s linear infinite; }
	@keyframes sw-progress-stripe {
		from { background-position: 1rem 0; }
		to   { background-position: 0 0; }
	}
</style>
