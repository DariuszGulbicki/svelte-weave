<script lang="ts">
	import type { TabPanelProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { getContext } from 'svelte';

	type $$Props = TabPanelProps & { [key: string]: unknown };

	export let id: string;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const { active } = getContext<any>('sw-tabs') ?? { active: { subscribe: () => () => {} } };
	$: isActive = $active === id;
</script>

{#if isActive}
	<div
		class={cn('sw-tab-panel', className)}
		{style}
		id={`sw-panel-${id}`}
		role="tabpanel"
		aria-labelledby={`sw-tab-${id}`}
		tabindex="0"
		{...$$restProps}
	>
		<slot />
	</div>
{/if}

<style>
	.sw-tab-panel {
		padding-top: var(--sw-tab-panel-pt, var(--sw-spacing-lg));
		outline: none;
	}
	.sw-tab-panel:focus-visible {
		box-shadow: 0 0 0 3px var(--sw-ring);
		border-radius: var(--sw-radius-sm);
	}
</style>
