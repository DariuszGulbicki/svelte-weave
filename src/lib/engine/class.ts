/**
 * svelte-weave Component Engine — Class Builder
 * ===============================================
 * `buildClass()` generates BEM-style class strings from a base class,
 * variant/size modifiers, boolean flag modifiers, and an optional consumer class.
 *
 * It is a thin ergonomic wrapper around `cn()` — it does not replace it.
 * Use `cn()` directly when you need arbitrary class merging.
 *
 * @example
 * ```ts
 * // Before (verbose)
 * $: classes = cn('sw-btn', `sw-btn--${variant}`, `sw-btn--${size}`,
 *   loading && 'sw-btn--loading', disabled && 'sw-btn--disabled', className);
 *
 * // After (concise)
 * $: classes = buildClass('sw-btn', [variant, size], { loading, disabled }, className);
 * // → "sw-btn sw-btn--primary sw-btn--md sw-btn--loading"
 * ```
 */

import { cn } from '$lib/utils.js';

/**
 * Build a BEM-style class string.
 *
 * @param base      - The block class, e.g. `'sw-btn'`
 * @param modifiers - Array of string modifier values (variant, size, etc.).
 *                    Falsy values are filtered out automatically.
 *                    Each value becomes `${base}--${value}`.
 * @param flags     - Object of boolean flags. Truthy keys become `${base}--${key}`.
 *                    Falsy and undefined values are skipped.
 * @param extra     - Consumer's `class` prop — always appended last so overrides win.
 *
 * @example
 * buildClass('sw-badge', ['primary', 'sm'], { dot: true }, className)
 * // → "sw-badge sw-badge--primary sw-badge--sm sw-badge--dot"
 *
 * buildClass('sw-card', [], { hoverable: false, bordered: true })
 * // → "sw-card sw-card--bordered"
 */
export function buildClass(
	base: string,
	modifiers: Array<string | undefined | null | false> = [],
	flags: Record<string, boolean | undefined | null> = {},
	extra?: string | undefined | null | false
): string {
	const modClasses = modifiers
		.filter(Boolean)
		.map((m) => `${base}--${m}`);

	const flagClasses = Object.entries(flags)
		.filter(([, v]) => Boolean(v))
		.map(([k]) => `${base}--${k}`);

	return cn(base, ...modClasses, ...flagClasses, extra);
}
