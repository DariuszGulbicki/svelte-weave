<!--
  WeaveBase — Universal display/layout component wrapper
  ========================================================
  Automatically handles:
    • Class generation via buildClass() (BEM modifiers + flags)
    • Left/right icon slots and props (with loading-spinner priority)
    • Click animation via use:clickEffect
    • $$restProps forwarding (aria-*, data-*, on:*, etc.)

  Use this for DISPLAY components (Badge, Alert, Card, Tag, etc.).
  Do NOT use for <button> / <a> roots — write those root elements yourself
  to preserve event forwarding and accessibility semantics. Use buildClass()
  and the engine type mix-ins directly in those cases.

  Quick usage:
  ────────────
  <script lang="ts">
    import WeaveBase from '$lib/engine/WeaveBase.svelte';
    import type { WeaveDisplayProps } from '$lib/engine/index.js';
    import { buildClass } from '$lib/engine/index.js';

    type $$Props = MyProps & { [key: string]: unknown };
    export let variant: string = 'default';
    export let size: string = 'md';
    // icons, class, style, disabled come free from WeaveDisplayProps
    export let iconLeft: $$Props['iconLeft'] = undefined;
    export let iconRight: $$Props['iconRight'] = undefined;
    let className: string | undefined = undefined;
    export { className as class };
    $: classes = buildClass('sw-mycomp', [variant, size], { disabled }, className);
  </script>

  <WeaveBase {classes} {iconLeft} {iconRight} {style} {disabled} {...$$restProps}>
    <slot />
  </WeaveBase>
-->
<script lang="ts">
	import type { IconInput, WeaveBaseProps } from '$lib/types.js';
	import type { WithIcons, WithLoading, WithAnimations } from '$lib/engine/props.js';
	import WeaveIcon from '$lib/icons/WeaveIcon.svelte';
	import Spinner from '$lib/components/Spinner/Spinner.svelte';
	import { clickEffect as clickEffectAction } from '$lib/animations/actions.js';

	// ── Props ──────────────────────────────────────────────────────────────────

	/**
	 * Pre-computed class string. Build this with buildClass() in the parent component
	 * and pass the result here. This keeps all style logic in the parent.
	 */
	export let classes: string = '';

	/** Inline style string forwarded to the root element. */
	export let style: string | undefined = undefined;

	/** Whether the component is disabled. Forwarded as HTML attribute. */
	export let disabled: boolean | undefined = undefined;

	/**
	 * HTML tag to render as.
	 * @default 'div'
	 */
	export let tag: string = 'div';

	// Icons (WithIcons)
	export let iconLeft: IconInput | undefined = undefined;
	export let iconRight: IconInput | undefined = undefined;

	// Loading (WithLoading)
	export let loading: boolean | undefined = undefined;
	export let loadingText: string | undefined = undefined;

	// Click animation (WithAnimations)
	export let clickEffect: string | undefined = undefined;
</script>

<!--
  svelte:element renders as whatever `tag` is ('div', 'span', 'article', etc.).
  $$restProps forwards aria-*, data-*, and any unrecognised attributes.
  `use:clickEffectAction` resolves to a no-op when `clickEffect` is undefined.
-->
<svelte:element
	this={tag}
	class={classes}
	{style}
	use:clickEffectAction={clickEffect}
	{...disabled !== undefined ? { disabled } : {}}
	{...$$restProps}
>
	<!-- Left icon area: loading spinner > icon-left slot > iconLeft prop -->
	{#if loading}
		<Spinner size="sm" aria-hidden="true" />
		{#if loadingText}
			<span class="sw-base__loading-text">{loadingText}</span>
		{/if}
	{:else if $$slots['icon-left']}
		<slot name="icon-left" />
	{:else if iconLeft !== undefined}
		<WeaveIcon icon={iconLeft} class="sw-base__icon sw-base__icon--left" />
	{/if}

	<!-- Default content slot -->
	<slot />

	<!-- Right icon area: icon-right slot > iconRight prop -->
	{#if $$slots['icon-right']}
		<slot name="icon-right" />
	{:else if iconRight !== undefined}
		<WeaveIcon icon={iconRight} class="sw-base__icon sw-base__icon--right" />
	{/if}
</svelte:element>

<style>
	/* Icon slots within WeaveBase-wrapped components */
	:global(.sw-base__icon) {
		flex-shrink: 0;
		width: var(--sw-icon-size, 1em);
		height: var(--sw-icon-size, 1em);
	}

	/* Loading text is visually hidden but available to screen readers when loadingText is not set */
	.sw-base__loading-text {
		display: contents;
	}
</style>
