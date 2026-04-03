<script lang="ts">
	import type { PopoverProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { clickOutside } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';

	type $$Props = PopoverProps & { [key: string]: unknown };

	export let open = false;
	export let placement: NonNullable<PopoverProps['placement']> = 'bottom-start';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ open: void; close: void }>();

	function toggle() {
		open = !open;
		dispatch(open ? 'open' : 'close');
	}

	function close() {
		open = false;
		dispatch('close');
	}

	$: popoverClasses = cn('sw-popover', `sw-popover--${placement}`, className);
</script>

<div
	class="sw-popover-wrap"
	use:clickOutside={close}
	{...$$restProps}
>
	<slot name="trigger" {open} {toggle} {close} />

	{#if open}
		<div class={popoverClasses} {style} role="dialog">
			<slot {close} />
		</div>
	{/if}
</div>

<style>
	.sw-popover-wrap {
		position: relative;
		display: inline-flex;
	}

	.sw-popover {
		position: absolute;
		background: var(--sw-popover-bg, var(--sw-bg));
		border: 1px solid var(--sw-popover-border, var(--sw-border));
		border-radius: var(--sw-popover-radius, var(--sw-radius));
		box-shadow: var(--sw-popover-shadow, var(--sw-shadow-lg));
		padding: var(--sw-popover-p, var(--sw-spacing-md));
		z-index: 300;
		min-width: 12rem;
		animation: sw-popover-in 0.15s ease both;
	}

	.sw-popover--bottom-start { top: calc(100% + 0.375rem); left: 0; }
	.sw-popover--bottom-end   { top: calc(100% + 0.375rem); right: 0; }
	.sw-popover--top-start    { bottom: calc(100% + 0.375rem); left: 0; }
	.sw-popover--top-end      { bottom: calc(100% + 0.375rem); right: 0; }
	.sw-popover--right        { left: calc(100% + 0.375rem); top: 0; }
	.sw-popover--left         { right: calc(100% + 0.375rem); top: 0; }

	@keyframes sw-popover-in {
		from { opacity: 0; transform: scale(0.97) translateY(-0.25rem); }
		to   { opacity: 1; transform: scale(1) translateY(0); }
	}
</style>
