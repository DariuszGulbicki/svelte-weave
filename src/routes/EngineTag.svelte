<script lang="ts">
	// EngineTag — demo component built with the svelte-weave engine.
	// Shows the canonical "Path A" pattern from the template:
	//   - look prop with resolveDefaultLook
	//   - buildClass with look modifier
	//   - weaveFeatures with look fallback animations
	import type { WeaveDisplayProps } from '$lib/engine/props.js';
	import { buildClass } from '$lib/engine/class.js';
	import { weaveFeatures } from '$lib/animations/actions.js';
	import { resolveDefaultLook } from '$lib/engine/defaults.js';
	import { resolveLook } from '$lib/engine/looks.js';
	import WeaveIcon from '$lib/icons/WeaveIcon.svelte';
	import type { WeaveFeaturesParams } from '$lib/types.js';

	type TagVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
	type TagSize = 'sm' | 'md' | 'lg';

	type $$Props = WeaveDisplayProps & {
		variant?: TagVariant;
		size?: TagSize;
		pill?: boolean;
		[key: string]: unknown;
	};

	export let variant: TagVariant = 'primary';
	export let size: TagSize = 'md';
	export let pill: boolean = false;
	export let disabled: boolean = false;
	export let style: string | undefined = undefined;

	// look — reads context → module default → undefined
	export let look: $$Props['look'] = resolveDefaultLook('EngineTag');

	// Icons
	export let iconLeft: $$Props['iconLeft'] = undefined;
	export let iconRight: $$Props['iconRight'] = undefined;

	// Explicit animation props (override look defaults)
	export let reveal: $$Props['reveal'] = undefined;
	export let clickEffect: $$Props['clickEffect'] = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = buildClass('sw-engine-tag', [variant, size, look && `look-${look}`], { pill, disabled }, className);

	$: lookConfig = resolveLook(look);
	$: features = {
		reveal:      reveal      ?? lookConfig.reveal,
		clickEffect: clickEffect ?? lookConfig.clickEffect,
	} satisfies WeaveFeaturesParams;
</script>

<span class={classes} {style} use:weaveFeatures={features} {...$$restProps}>
	{#if $$slots['icon-left']}
		<slot name="icon-left" />
	{:else if iconLeft !== undefined}
		<WeaveIcon icon={iconLeft} class="sw-engine-tag__icon" />
	{/if}
	<slot />
	{#if $$slots['icon-right']}
		<slot name="icon-right" />
	{:else if iconRight !== undefined}
		<WeaveIcon icon={iconRight} class="sw-engine-tag__icon" />
	{/if}
</span>

<style>
	.sw-engine-tag {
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
	.sw-engine-tag--sm { padding: 0.125rem 0.375rem; font-size: 0.75rem; }
	.sw-engine-tag--md { padding: 0.25rem 0.625rem; }
	.sw-engine-tag--lg { padding: 0.375rem 0.875rem; font-size: var(--sw-font-size-md); }

	/* Color variants */
	.sw-engine-tag--primary   { background: var(--sw-primary-100);  color: var(--sw-primary-800); }
	.sw-engine-tag--secondary { background: var(--sw-secondary);    color: var(--sw-secondary-foreground); }
	.sw-engine-tag--success   { background: var(--sw-success-100);  color: var(--sw-success-800); }
	.sw-engine-tag--warning   { background: var(--sw-warning-100);  color: var(--sw-warning-800); }
	.sw-engine-tag--danger    { background: var(--sw-danger-100);   color: var(--sw-danger-800); }
	.sw-engine-tag--outline   { background: transparent; border: 1px solid var(--sw-border); color: var(--sw-text); }

	/* Modifiers */
	.sw-engine-tag--pill     { border-radius: var(--sw-radius-full); }
	.sw-engine-tag--disabled { opacity: 0.5; pointer-events: none; }

	/* ── Looks ────────────────────────────────────────────────────────────
	 * Authors define what each look means for this specific component.
	 * The class name is always .sw-{component}--look-{name}
	 */

	/* smooth: pill shape with subtle shadow */
	.sw-engine-tag--look-smooth {
		border-radius: var(--sw-radius-full);
		box-shadow: var(--sw-shadow-sm);
		letter-spacing: 0.01em;
	}

	/* sharp: no border-radius, uppercase */
	.sw-engine-tag--look-sharp {
		border-radius: 0;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.7rem;
	}

	/* minimal: outline only, very light background */
	.sw-engine-tag--look-minimal {
		background: transparent;
		border: 1px solid currentColor;
		opacity: 0.85;
	}
</style>
