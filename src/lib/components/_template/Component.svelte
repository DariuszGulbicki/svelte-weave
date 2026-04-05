<!--
  SVELTE-WEAVE COMPONENT TEMPLATE
  =================================
  Steps to add a new component:
  1. Copy this folder:   Copy-Item -Recurse src/lib/components/_template src/lib/components/MyComponent
  2. Rename Component.svelte → MyComponent.svelte
  3. Add MyComponentProps to src/lib/types.ts  (extend WeaveDisplayProps or WeaveInteractiveProps)
  4. Update this folder's index.ts
  5. Add the export to src/lib/index.ts
  6. Add --sw-mycomp-* vars to src/lib/styles/variables.css if needed
  7. Add a demo to src/routes/+page.svelte

  KEY CONCEPT — LOOK SYSTEM
  ─────────────────────────────────────────────────────────────────────────
  A "look" is a named bundle of prop overrides that consumers define in a
  weave.config.ts file. Think "glass", "chunky", "minimal" — looks describe
  the full visual character across your whole component set.

  As a component author, you participate in the look system by:
  1. Letting look-overridable props default to `undefined` (not a hardcoded value)
  2. Computing the "effective" value with `??` chaining: explicit prop → look prop → component default
  3. Merging the look's CSS class string via `cn()` before the consumer's `class`

  This lets consumers write one config and get 10 different button appearances
  without touching a single line of HTML or CSS themselves.

  The CSS class modifier `.sw-{component}--look-{name}` is always generated —
  so pure-CSS looks (no prop overrides) work too.

  ═══════════════════════════════════════════════════════════════════════════
  PATH A — DISPLAY COMPONENT (recommended for most components)
  ═══════════════════════════════════════════════════════════════════════════
  Use for: Badge, Alert, Card, Tag, Banner, Chip, etc.
  Delete the "PATH B" section below when using this path.
-->
<script lang="ts">
	// TODO: replace 'Component' with 'MyComponent' and update the Props import
	import type { WeaveDisplayProps, Size, Variant, WeaveFeaturesParams, WeaveRevealInput } from '$lib/types.js';
	import { buildClass } from '$lib/engine/class.js';
	import { cn } from '$lib/utils.js';
	import { weaveFeatures } from '$lib/animations/actions.js';
	import { resolveDefaultLook } from '$lib/engine/defaults.js';
	import { resolveLook, resolveLookProps } from '$lib/engine/looks.js';

	// TODO: replace with your component's own Props interface from types.ts
	type $$Props = WeaveDisplayProps & { [key: string]: unknown };

	// ── Props ──────────────────────────────────────────────────────────────
	// Look-overridable props default to `undefined` so the look can fill them in.
	// Non-overridable props (disabled, style) keep concrete defaults — no look
	// would ever usefully change whether something is disabled.
	export let variant: Variant | undefined = undefined;   // effective default: 'primary'
	export let size: Size | undefined = undefined;         // effective default: 'md'
	export let disabled = false;
	export let style: string | undefined = undefined;

	// look: resolves from context → module default → undefined (see engine/defaults.ts)
	// TODO: replace 'Component' with your component name, e.g. resolveDefaultLook('Button')
	export let look: $$Props['look'] = resolveDefaultLook('Component');

	// Universal animation props — always present via WeaveComponentProps
	export let reveal: $$Props['reveal'] = undefined;
	export let clickEffect: $$Props['clickEffect'] = undefined;

	// `class` alias — required because `class` is a reserved word
	let className: string | undefined = undefined;
	export { className as class };

	// ── Look resolution ────────────────────────────────────────────────────
	// lookDef  — global animation defaults for this look (clickEffect, reveal)
	// lookProps — per-component prop overrides for 'Component' in this look
	// TODO: replace 'Component' with your component name, e.g. resolveLookProps('Button', look)
	$: lookDef   = resolveLook(look);
	$: lookProps = resolveLookProps('Component', look);

	// Effective values: explicit prop wins → look prop wins → component default
	$: effectiveVariant = variant ?? lookProps.variant as Variant ?? 'primary';
	$: effectiveSize    = size    ?? lookProps.size    as Size    ?? 'md';

	// ── Class ──────────────────────────────────────────────────────────────
	// cn() merges: structural BEM classes, the look's class string, consumer's class.
	// Order matters — consumer's className is always last so it wins over look classes.
	// TODO: rename 'sw-component' to match your component, e.g. 'sw-badge'
	$: classes = cn(
		buildClass('sw-component', [effectiveVariant, effectiveSize, look && `look-${look}`], { disabled }),
		lookProps.class as string | undefined,
		className,
	);

	// ── Universal features (animations) ───────────────────────────────────
	// Priority: explicit prop → look component override → look global default
	$: features = {
		reveal:      reveal      ?? lookProps.reveal      as WeaveRevealInput ?? lookDef.reveal,
		clickEffect: clickEffect ?? lookProps.clickEffect as string           ?? lookDef.clickEffect,
	} satisfies WeaveFeaturesParams;
</script>

<!--
  Author owns the root element. use:weaveFeatures is the only required wiring.
  Add opt-in features (icons, loading) below when your component needs them.
  See Button.svelte for a full interactive example with icons + loading.
-->
<div class={classes} {style} use:weaveFeatures={features} {...$$restProps}>
	<slot />
</div>

<!--
  ═══════════════════════════════════════════════════════════════════════════
  PATH B — INTERACTIVE COMPONENT (button, anchor, input root)
  ═══════════════════════════════════════════════════════════════════════════
  Use for: Button variants, MenuItem, LinkCard, custom interactive elements.
  Wire icons/loading manually as shown. Delete PATH A above when using this path.

  <script lang="ts">
    import type { WeaveInteractiveProps, Size, Variant, WeaveFeaturesParams, WeaveRevealInput } from '$lib/types.js';
    import { buildClass } from '$lib/engine/class.js';
    import { cn } from '$lib/utils.js';
    import WeaveIcon from '$lib/icons/WeaveIcon.svelte';
    import Spinner from '$lib/components/Spinner/Spinner.svelte';
    import { weaveFeatures } from '$lib/animations/actions.js';
    import { resolveDefaultLook } from '$lib/engine/defaults.js';
    import { resolveLook, resolveLookProps } from '$lib/engine/looks.js';

    type $$Props = WeaveInteractiveProps & { [key: string]: unknown };

    // Look-overridable props default to undefined
    export let variant: Variant | undefined = undefined;   // effective default: 'primary'
    export let size: Size | undefined = undefined;         // effective default: 'md'
    export let disabled = false;
    export let loading = false;
    export let href: $$Props['href'] = undefined;
    export let target: $$Props['target'] = undefined;
    export let rel: $$Props['rel'] = undefined;
    export let iconLeft: $$Props['iconLeft'] = undefined;
    export let iconRight: $$Props['iconRight'] = undefined;
    export let look: $$Props['look'] = resolveDefaultLook('Component');
    export let reveal: $$Props['reveal'] = undefined;
    export let clickEffect: $$Props['clickEffect'] = undefined;
    export let style: string | undefined = undefined;
    let className: string | undefined = undefined;
    export { className as class };

    $: lookDef   = resolveLook(look);
    $: lookProps = resolveLookProps('Component', look);  // TODO: rename 'Component'

    $: effectiveVariant = variant ?? lookProps.variant as Variant ?? 'primary';
    $: effectiveSize    = size    ?? lookProps.size    as Size    ?? 'md';

    $: classes = cn(
      buildClass('sw-component', [effectiveVariant, effectiveSize, look && `look-${look}`], { disabled, loading }),
      lookProps.class as string | undefined,
      className,
    );
    $: tag = href ? 'a' : 'button';
    $: features = {
      reveal:      reveal      ?? lookProps.reveal      as WeaveRevealInput ?? lookDef.reveal,
      clickEffect: clickEffect ?? lookProps.clickEffect as string           ?? lookDef.clickEffect,
    } satisfies WeaveFeaturesParams;
  </script>

  <svelte:element
    this={tag}
    class={classes}
    {style}
    {href}
    {target}
    {rel}
    disabled={!href && (disabled || loading) ? true : undefined}
    aria-busy={loading || undefined}
    use:weaveFeatures={features}
    {...$$restProps}
  >
    {#if loading}
      <Spinner size="sm" aria-hidden="true" />
    {:else if $$slots['icon-left']}
      <slot name="icon-left" />
    {:else if iconLeft !== undefined}
      <WeaveIcon icon={iconLeft} class="sw-component__icon" />
    {/if}

    <slot />

    {#if $$slots['icon-right']}
      <slot name="icon-right" />
    {:else if iconRight !== undefined}
      <WeaveIcon icon={iconRight} class="sw-component__icon" />
    {/if}
  </svelte:element>
-->

<style>
	/*
	 * Use CSS custom properties (--sw-*) for ALL values — never hardcode colors/sizes.
	 * Scoped CSS works normally here since the root element is owned by this component.
	 * TODO: rename .sw-component to match your component, e.g. .sw-badge
	 *
	 * ── Look CSS modifiers ──
	 * Consumers can theme a look purely via CSS as well as (or instead of) prop overrides.
	 * The class is always .sw-{component}--look-{name}  e.g. .sw-badge--look-glass
	 * Add these in the consuming app's CSS, or in this <style> block as built-in looks.
	 *
	 * Example:
	 * .sw-component--look-glass {
	 *   backdrop-filter: blur(12px);
	 *   background: oklch(1 0 0 / 0.1);
	 *   border: 1px solid oklch(1 0 0 / 0.2);
	 * }
	 */
	.sw-component {
		/* TODO: core structural styles */
		display: inline-flex;
		align-items: center;
		gap: var(--sw-spacing-xs);
		border-radius: var(--sw-radius);
		transition: var(--sw-transition);
	}

	/* ── Size variants ── */
	.sw-component--sm { font-size: var(--sw-font-size-sm); padding: var(--sw-spacing-xs) var(--sw-spacing-sm); }
	.sw-component--md { font-size: var(--sw-font-size-md); padding: var(--sw-spacing-sm) var(--sw-spacing-md); }
	.sw-component--lg { font-size: var(--sw-font-size-lg); padding: var(--sw-spacing-md) var(--sw-spacing-lg); }

	/* ── Color variants ── */
	.sw-component--primary   { background-color: var(--sw-primary);   color: var(--sw-primary-foreground); }
	.sw-component--secondary { background-color: var(--sw-secondary); color: var(--sw-secondary-foreground); }
	.sw-component--outline   { background: transparent; border: 1px solid var(--sw-border); color: var(--sw-text); }
	.sw-component--ghost     { background: transparent; color: var(--sw-text); }
	.sw-component--danger    { background-color: var(--sw-danger);    color: var(--sw-danger-foreground); }
	.sw-component--success   { background-color: var(--sw-success);   color: var(--sw-success-foreground); }
	.sw-component--warning   { background-color: var(--sw-warning);   color: var(--sw-warning-foreground); }

	/* ── States ── */
	.sw-component--disabled { opacity: 0.5; cursor: not-allowed; pointer-events: none; }
	.sw-component:focus-visible { outline: 2px solid var(--sw-primary); outline-offset: 2px; }
</style>
