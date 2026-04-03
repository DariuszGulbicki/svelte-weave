<script lang="ts">
	import { toast } from './toast.js';
	import ToastItem from './Toast.svelte';
	import type { ToastContainerProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = ToastContainerProps;

	export let position: NonNullable<ToastContainerProps['position']> = 'bottom-right';

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn('sw-toast-container', `sw-toast-container--${position}`, className);
</script>

{#if $toast.length}
	<div class={classes} aria-live="polite" aria-atomic="false">
		{#each $toast as item (item.id)}
			<ToastItem
				{item}
				on:dismiss={(e) => toast.dismiss(e.detail)}
			/>
		{/each}
	</div>
{/if}

<style>
	.sw-toast-container {
		position: fixed;
		z-index: 9999;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		pointer-events: none;
		padding: 1rem;
		max-width: calc(var(--sw-toast-max-width, 24rem) + 2rem);
	}
	.sw-toast-container :global(.sw-toast) {
		pointer-events: auto;
	}

	.sw-toast-container--top-left     { top: 0; left: 0; align-items: flex-start; }
	.sw-toast-container--top-center   { top: 0; left: 50%; transform: translateX(-50%); align-items: center; }
	.sw-toast-container--top-right    { top: 0; right: 0; align-items: flex-end; }
	.sw-toast-container--bottom-left  { bottom: 0; left: 0; align-items: flex-start; }
	.sw-toast-container--bottom-center { bottom: 0; left: 50%; transform: translateX(-50%); align-items: center; }
	.sw-toast-container--bottom-right { bottom: 0; right: 0; align-items: flex-end; }
</style>
