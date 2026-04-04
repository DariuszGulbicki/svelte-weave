<script lang="ts">
	// WeaveIcon — Universal icon renderer for the svelte-weave icon system.
	//
	// Accepts three forms of IconInput:
	//   1. SVG string  — raw <svg>...</svg> markup rendered via @html
	//   2. Name string — looked up via the icon registry (registerIconResolver)
	//   3. Svelte component — any component accepting width/height/class props
	//
	// See IconInput and WeaveIconProps in types.ts for full documentation.
	//
	// SECURITY: SVG strings are injected as raw HTML. Only pass content from
	// trusted sources. Never inject arbitrary user-supplied strings.
	import type { ComponentType, SvelteComponent } from 'svelte';
	import type { WeaveIconProps } from '$lib/types.js';
	import { resolveIcon } from '$lib/icons/registry.js';
	import { cn } from '$lib/utils.js';

	type $$Props = WeaveIconProps & { [key: string]: unknown };

	/** The icon source — SVG string, registered name, or Svelte component. */
	export let icon: WeaveIconProps['icon'];

	/**
	 * Width and height of the icon.
	 * - Number: treated as pixels (`20` → `"20px"`)
	 * - String: any CSS unit (`"1.5rem"`, `"100%"`)
	 * - Omitted: inherits `--sw-icon-size` (defaults to `1em`)
	 */
	export let size: WeaveIconProps['size'] = undefined;

	/** Inline style string applied to the icon wrapper / component root. */
	export let style: string | undefined = undefined;

	// `class` alias pattern (class is a reserved word)
	let className: string | undefined = undefined;
	export { className as class };

	// ── Derived state ──────────────────────────────────────────────────────────
	/** True when `icon` is a Svelte component constructor rather than a string. */
	$: isComponent = typeof icon !== 'string';
	$: iconComponent = icon as ComponentType<SvelteComponent>;

	/**
	 * Resolved SVG HTML for string-based icons.
	 * - Strings starting with '<' are treated as inline SVG and rendered directly.
	 * - Other strings are looked up via the resolver registry.
	 */
	$: iconStr = icon as string;
	$: svgHtml = !isComponent
		? (iconStr.trim().startsWith('<')
				? iconStr
				: (resolveIcon(iconStr) ?? ''))
		: '';

	/** Normalised size value as a CSS string (e.g. `"20px"`, `"1.5rem"`). */
	$: sizeStr =
		size != null ? (typeof size === 'number' ? `${size}px` : String(size)) : undefined;

	/**
	 * Merged inline style string — combines explicit size (if set) with `style` prop.
	 * Applied to the `<span>` wrapper for SVG icons; passed as `style` to components.
	 */
	$: resolvedStyle =
		[sizeStr && `width:${sizeStr};height:${sizeStr};`, style].filter(Boolean).join('') ||
		undefined;
</script>

<!--
  Component branch — Svelte component icons (Iconify, Heroicons, Tabler, etc.)
  Props passed: class, width, height, style, aria-hidden, + any extras via $$restProps.
  Most icon libraries accept at least width/height and class.
-->
{#if isComponent}
	<svelte:component
		this={iconComponent}
		class={cn('sw-icon', className)}
		width={sizeStr}
		height={sizeStr}
		style={resolvedStyle}
		aria-hidden="true"
		{...$$restProps}
	/>

<!--
  SVG / name branch — inline SVG via {@html}.
  Wrapped in a <span> so we can consistently apply class, style, and aria attrs.
-->
{:else if svgHtml}
	<span
		class={cn('sw-icon', className)}
		style={resolvedStyle}
		aria-hidden="true"
		{...$$restProps}
	>
		{@html svgHtml}
	</span>
{/if}

<style>
	/*
	 * .sw-icon — Wrapper for SVG-string icons (the <span> branch).
	 *
	 * Component icons (svelte:component branch) receive the `sw-icon` class
	 * directly on their root element — they don't need this wrapper rule.
	 */
	.sw-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		/* Falls back to --sw-icon-size when no explicit `size` prop is set */
		width: var(--sw-icon-size, 1em);
		height: var(--sw-icon-size, 1em);
	}

	/* Ensure inner SVG elements fill the wrapper */
	:global(.sw-icon > svg) {
		width: 100%;
		height: 100%;
		display: block;
	}
</style>
