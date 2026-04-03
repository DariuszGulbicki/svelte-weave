<script lang="ts">
	import type { TooltipProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = TooltipProps & { [key: string]: unknown };

	export let content = '';
	export let placement: NonNullable<TooltipProps['placement']> = 'top';
	export let delay = 0;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };
</script>

<!--
  Pure-CSS tooltip — no JS needed, SSR-safe.
  The bubble appears on :hover/:focus-within via CSS.
  Override --sw-tooltip-delay on the wrapper to customize the show delay.
-->
<span
	class="sw-tooltip-wrap"
	style="--sw-tooltip-delay:{delay}ms"
	{...$$restProps}
>
	<slot />
	{#if content}
		<span
			class={cn('sw-tooltip-bubble', `sw-tooltip-bubble--${placement}`, className)}
			role="tooltip"
			{style}
		>{content}</span>
	{/if}
</span>

<style>
	.sw-tooltip-wrap {
		position: relative;
		display: inline-flex;
		align-items: center;
	}

	.sw-tooltip-bubble {
		position: absolute;
		background: var(--sw-tooltip-bg, #1e293b);
		color: var(--sw-tooltip-color, #f8fafc);
		font-size: var(--sw-tooltip-font-size, 0.75rem);
		padding: var(--sw-tooltip-py, 0.25rem) var(--sw-tooltip-px, 0.5rem);
		border-radius: var(--sw-tooltip-radius, var(--sw-radius-sm));
		white-space: nowrap;
		max-width: var(--sw-tooltip-max-width, 16rem);
		word-break: break-word;
		pointer-events: none;
		opacity: 0;
		z-index: 9999;
		line-height: 1.4;
		/* Delay shows only on enter, dismisses instantly on leave */
		transition: opacity 0.1s ease var(--sw-tooltip-delay, 0ms);
	}

	/* Show on hover or keyboard focus within the wrapper */
	.sw-tooltip-wrap:hover .sw-tooltip-bubble,
	.sw-tooltip-wrap:focus-within .sw-tooltip-bubble {
		opacity: 1;
	}

	/* Placement */
	.sw-tooltip-bubble--top {
		bottom: calc(100% + 0.375rem);
		left: 50%;
		transform: translateX(-50%);
	}
	.sw-tooltip-bubble--bottom {
		top: calc(100% + 0.375rem);
		left: 50%;
		transform: translateX(-50%);
	}
	.sw-tooltip-bubble--left {
		right: calc(100% + 0.375rem);
		top: 50%;
		transform: translateY(-50%);
	}
	.sw-tooltip-bubble--right {
		left: calc(100% + 0.375rem);
		top: 50%;
		transform: translateY(-50%);
	}
</style>
