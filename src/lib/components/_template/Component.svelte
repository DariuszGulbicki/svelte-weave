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

  ═══════════════════════════════════════════════════════════════════════════
  PATH A — DISPLAY COMPONENT (recommended for most components)
  ═══════════════════════════════════════════════════════════════════════════
  Use for: Badge, Alert, Card, Tag, Banner, Chip, etc.
  Icons, animations, and loading are wired automatically by <WeaveBase>.
  Delete the "PATH B" section below when using this path.
-->
<script lang="ts">
	// TODO: replace 'Component' with 'MyComponent' and update the Props import
	import type { WeaveDisplayProps, Size, Variant } from '$lib/types.js';
	import { buildClass } from '$lib/engine/class.js';
	import WeaveBase from '$lib/engine/WeaveBase.svelte';

	// TODO: replace with your component's own Props interface from types.ts
	type $$Props = WeaveDisplayProps & { [key: string]: unknown };

	// ── Props ──────────────────────────────────────────────────────────────
	export let variant: Variant = 'primary';
	export let size: Size = 'md';
	export let disabled = false;
	export let style: string | undefined = undefined;

	// Icons — forwarded to WeaveBase; no manual wiring needed
	export let iconLeft: $$Props['iconLeft'] = undefined;
	export let iconRight: $$Props['iconRight'] = undefined;

	// `class` alias — required because `class` is a reserved word
	let className: string | undefined = undefined;
	export { className as class };

	// ── Class ──────────────────────────────────────────────────────────────
	// buildClass(base, [modifiers], { booleanFlags }, consumerClass)
	// TODO: rename 'sw-component' to match your component, e.g. 'sw-badge'
	$: classes = buildClass(
		'sw-component',
		[variant, size],
		{ disabled },
		className
	);
</script>

<!--
  WeaveBase handles:  icons (left/right) • loading spinner • click animations • $$restProps forwarding
  Add `loading` and `clickEffect` props above (and to your Props interface) if your component needs them.
-->
<WeaveBase {classes} {style} {disabled} {iconLeft} {iconRight} {...$$restProps}>
	<slot name="icon-left" slot="icon-left" />
	<slot />
	<slot name="icon-right" slot="icon-right" />
</WeaveBase>

<!--
  ═══════════════════════════════════════════════════════════════════════════
  PATH B — INTERACTIVE COMPONENT (button, anchor, input root)
  ═══════════════════════════════════════════════════════════════════════════
  Use for: Button variants, MenuItem, LinkCard, custom interactive elements.
  Wire icons/animations manually as shown — this is identical to Button.svelte.
  Delete the "PATH A" section above (and WeaveBase import) when using this path.

  <script lang="ts">
    import type { WeaveInteractiveProps, Size, Variant } from '$lib/types.js';
    import { buildClass } from '$lib/engine/class.js';
    import WeaveIcon from '$lib/icons/WeaveIcon.svelte';
    import Spinner from '$lib/components/Spinner/Spinner.svelte';
    import { clickEffect as clickEffectAction } from '$lib/animations/actions.js';

    type $$Props = WeaveInteractiveProps & { [key: string]: unknown };

    export let variant: Variant = 'primary';
    export let size: Size = 'md';
    export let disabled = false;
    export let loading = false;
    export let href: $$Props['href'] = undefined;
    export let target: $$Props['target'] = undefined;
    export let rel: $$Props['rel'] = undefined;
    export let iconLeft: $$Props['iconLeft'] = undefined;
    export let iconRight: $$Props['iconRight'] = undefined;
    export let clickEffect: string | undefined = undefined;
    export let style: string | undefined = undefined;
    let className: string | undefined = undefined;
    export { className as class };

    $: classes = buildClass('sw-component', [variant, size], { disabled, loading }, className);
    $: tag = href ? 'a' : 'button';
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
    use:clickEffectAction={clickEffect}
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
	 * IMPORTANT: Use :global() for all selectors here.
	 * WeaveBase renders the root element as a child component, so Svelte's scoped
	 * CSS hash won't reach it without :global(). This is safe because your class
	 * name (e.g. .sw-badge, .sw-chip) is unique across the library.
	 *
	 * Use --sw-* CSS variables for ALL values — never hardcode colors/sizes.
	 */
	:global(.sw-component) {
		/* TODO: core structural styles */
		display: inline-flex;
		align-items: center;
		gap: var(--sw-spacing-xs);
		border-radius: var(--sw-radius);
		transition: var(--sw-transition);
	}

	/* ── Size variants ── */
	:global(.sw-component--sm) { font-size: var(--sw-font-size-sm); padding: var(--sw-spacing-xs) var(--sw-spacing-sm); }
	:global(.sw-component--md) { font-size: var(--sw-font-size-md); padding: var(--sw-spacing-sm) var(--sw-spacing-md); }
	:global(.sw-component--lg) { font-size: var(--sw-font-size-lg); padding: var(--sw-spacing-md) var(--sw-spacing-lg); }

	/* ── Color variants ── */
	:global(.sw-component--primary)   { background-color: var(--sw-primary);   color: var(--sw-primary-foreground); }
	:global(.sw-component--secondary) { background-color: var(--sw-secondary); color: var(--sw-secondary-foreground); }
	:global(.sw-component--outline)   { background: transparent; border: 1px solid var(--sw-border); color: var(--sw-text); }
	:global(.sw-component--ghost)     { background: transparent; color: var(--sw-text); }
	:global(.sw-component--danger)    { background-color: var(--sw-danger);    color: var(--sw-danger-foreground); }
	:global(.sw-component--success)   { background-color: var(--sw-success);   color: var(--sw-success-foreground); }
	:global(.sw-component--warning)   { background-color: var(--sw-warning);   color: var(--sw-warning-foreground); }

	/* ── States ── */
	:global(.sw-component--disabled) { opacity: 0.5; cursor: not-allowed; pointer-events: none; }
	:global(.sw-component:focus-visible) { outline: 2px solid var(--sw-primary); outline-offset: 2px; }
</style>
