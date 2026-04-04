<script lang="ts">
	// EngineTag — demo component built with the svelte-weave engine.
	// Shows "Path A" from the template: WeaveBase handles icons, spinner, click
	// animations, and $$restProps forwarding — no manual wiring needed.
	import type { WeaveDisplayProps } from '$lib/engine/props.js';
	import { buildClass } from '$lib/engine/class.js';
	import WeaveBase from '$lib/engine/WeaveBase.svelte';

	type Variant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
	type Size = 'sm' | 'md' | 'lg';

	type $$Props = WeaveDisplayProps & {
		variant?: Variant;
		size?: Size;
		pill?: boolean;
		clickEffect?: string;
		[key: string]: unknown;
	};

	export let variant: Variant = 'primary';
	export let size: Size = 'md';
	export let pill: boolean = false;
	export let disabled: boolean = false;
	export let clickEffect: string | undefined = undefined;
	export let style: string | undefined = undefined;

	// Icons — declared so they flow into WeaveBase
	export let iconLeft: $$Props['iconLeft'] = undefined;
	export let iconRight: $$Props['iconRight'] = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = buildClass('sw-engine-tag', [variant, size], { pill, disabled }, className);
</script>

<WeaveBase
	tag="span"
	{classes}
	{style}
	{disabled}
	{iconLeft}
	{iconRight}
	{clickEffect}
	{...$$restProps}
>
	<slot name="icon-left" slot="icon-left" />
	<slot />
	<slot name="icon-right" slot="icon-right" />
</WeaveBase>

<style>
	/* All selectors are :global because the root element lives inside WeaveBase */
	:global(.sw-engine-tag) {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		border-radius: var(--sw-radius);
		font-size: var(--sw-font-size-sm);
		font-weight: var(--sw-font-weight-medium);
		line-height: 1;
		transition: var(--sw-transition);
		cursor: default;
		user-select: none;
	}

	/* Sizes */
	:global(.sw-engine-tag--sm) { padding: 0.125rem 0.375rem; font-size: 0.75rem; }
	:global(.sw-engine-tag--md) { padding: 0.25rem 0.625rem; }
	:global(.sw-engine-tag--lg) { padding: 0.375rem 0.875rem; font-size: var(--sw-font-size-md); }

	/* Variants */
	:global(.sw-engine-tag--primary)   { background: var(--sw-primary-100);  color: var(--sw-primary-800); }
	:global(.sw-engine-tag--secondary) { background: var(--sw-secondary);    color: var(--sw-secondary-foreground); }
	:global(.sw-engine-tag--success)   { background: var(--sw-success-100);  color: var(--sw-success-800); }
	:global(.sw-engine-tag--warning)   { background: var(--sw-warning-100);  color: var(--sw-warning-800); }
	:global(.sw-engine-tag--danger)    { background: var(--sw-danger-100);   color: var(--sw-danger-800); }
	:global(.sw-engine-tag--outline)   { background: transparent; border: 1px solid var(--sw-border); color: var(--sw-text); }

	/* Modifiers */
	:global(.sw-engine-tag--pill)     { border-radius: var(--sw-radius-full); }
	:global(.sw-engine-tag--disabled) { opacity: 0.5; pointer-events: none; }
</style>
