<script lang="ts">
	// EngineTag — demo component showing the canonical "Path A" engine pattern.
	// Demonstrates the full look system: prop overrides, class merging, animations.
	import type { WeaveDisplayProps, Size, Variant, WeaveFeaturesParams, WeaveRevealInput } from '$lib/types.js';
	import { buildClass } from '$lib/engine/class.js';
	import { cn } from '$lib/utils.js';
	import { weaveFeatures } from '$lib/animations/actions.js';
	import { resolveDefaultLook } from '$lib/engine/defaults.js';
	import { resolveLook, resolveLookProps } from '$lib/engine/looks.js';
	import WeaveIcon from '$lib/icons/WeaveIcon.svelte';

	type TagVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
	type TagSize = 'sm' | 'md' | 'lg';

	type $$Props = WeaveDisplayProps & {
		variant?: TagVariant;
		size?: TagSize;
		pill?: boolean;
		[key: string]: unknown;
	};

	// Look-overridable props default to `undefined` — the look fills them in
	export let variant: TagVariant | undefined = undefined;   // effective default: 'primary'
	export let size: TagSize | undefined = undefined;         // effective default: 'md'
	export let pill: boolean | undefined = undefined;         // effective default: false
	export let disabled: boolean = false;
	export let style: string | undefined = undefined;

	export let iconLeft: $$Props['iconLeft'] = undefined;
	export let iconRight: $$Props['iconRight'] = undefined;

	export let look: $$Props['look'] = resolveDefaultLook('EngineTag');
	export let reveal: $$Props['reveal'] = undefined;
	export let clickEffect: $$Props['clickEffect'] = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	// ── Look resolution ────────────────────────────────────────────────────
	$: lookDef   = resolveLook(look);
	$: lookProps = resolveLookProps('EngineTag', look);

	// Effective values: explicit prop → look prop → component default
	$: effectiveVariant = variant ?? lookProps.variant as TagVariant ?? 'primary';
	$: effectiveSize    = size    ?? lookProps.size    as TagSize    ?? 'md';
	$: effectivePill    = pill    ?? lookProps.pill    as boolean    ?? false;

	$: classes = cn(
		buildClass(
			'sw-engine-tag',
			[effectiveVariant, effectiveSize, look && `look-${look}`],
			{ pill: effectivePill, disabled },
		),
		lookProps.class as string | undefined,
		className,
	);

	$: features = {
		reveal:      reveal      ?? lookProps.reveal      as WeaveRevealInput ?? lookDef.reveal,
		clickEffect: clickEffect ?? lookProps.clickEffect as string           ?? lookDef.clickEffect,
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

	/* ── Look CSS modifiers ───────────────────────────────────────────────
	 * These classes are always generated — use them for pure-CSS looks.
	 * Consumers can also define these in their own app.css instead.
	 *
	 * Note: looks with only prop overrides (no CSS) need no entry here.
	 *       The .sw-engine-tag--look-{name} class is still on the element
	 *       if you want to style it later.
	 */
</style>
