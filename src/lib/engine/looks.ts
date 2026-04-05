/**
 * svelte-weave Look Registry
 * ============================
 * A "look" is a named visual style that works across all components.
 * Each look can optionally define animation behavior (clickEffect / reveal)
 * that components use as fallback values when the explicit props aren't set.
 *
 * The actual visual appearance is authored in CSS — looks map to a predictable
 * BEM modifier class: `.sw-{component}--look-{name}`.
 *
 * Component *authors* wire the look prop with three lines (see _template).
 * Component *consumers* either pass it per-instance or set a global default.
 *
 * ── Defining looks (in a config file or layout) ───────────────────────────
 *
 * ```ts
 * // weave.config.ts
 * import { defineLooksConfig } from 'svelte-weave';
 * export const looksConfig = defineLooksConfig({
 *   smooth:   { clickEffect: 'ripple' },
 *   sharp:    {},
 *   animated: { clickEffect: 'bounce', reveal: 'slideUp' },
 * });
 *
 * // +layout.svelte (top of <script>)
 * import { applyLooksConfig } from 'svelte-weave';
 * import { looksConfig } from '../weave.config';
 * applyLooksConfig(looksConfig);
 * ```
 *
 * ── CSS for a look (in app.css or a component's <style>) ─────────────────
 *
 * ```css
 * .sw-button--look-smooth  { border-radius: 9999px; }
 * .sw-badge--look-smooth   { border-radius: 9999px; }
 * .sw-toast--look-smooth   { border-radius: 9999px; padding: 1rem 1.5rem; }
 * ```
 *
 * ── Per-instance usage ────────────────────────────────────────────────────
 *
 * ```svelte
 * <Button look="smooth">Pill button</Button>
 * <Toast look="minimal" />
 * ```
 */

import type { WeaveRevealInput } from '$lib/types.js';

/**
 * Animation behavior associated with a named look.
 * Components use these as fallback values — explicit `clickEffect`/`reveal`
 * props always take priority over the look's configuration.
 */
export interface LookConfig {
	/**
	 * Click animation applied to components in this look.
	 * Built-ins: `pulse`, `bounce`, `shake`, `ripple`.
	 * Overridden by the component's own `clickEffect` prop.
	 */
	clickEffect?: string;
	/**
	 * Scroll-in animation applied to components in this look.
	 * Overridden by the component's own `reveal` prop.
	 */
	reveal?: WeaveRevealInput;
}

/** A map of look name → LookConfig. Used with `defineLooksConfig`. */
export type LooksMap = Record<string, LookConfig>;

// ─── Registry ────────────────────────────────────────────────────────────────

const looksRegistry = new Map<string, LookConfig>();

/**
 * Register a single named look.
 * Call this at app startup (before any components mount).
 *
 * @example
 * ```ts
 * registerLook('smooth', { clickEffect: 'ripple' });
 * ```
 */
export function registerLook(name: string, config: LookConfig): void {
	looksRegistry.set(name, config);
}

/**
 * Resolve a look name to its config.
 * Returns an empty object `{}` if the look is not registered —
 * components still get the CSS class applied, they just don't get
 * automatic animation defaults.
 */
export function resolveLook(name: string | undefined): LookConfig {
	if (!name) return {};
	return looksRegistry.get(name) ?? {};
}

// ─── Config helpers ───────────────────────────────────────────────────────────

/**
 * Type-safe helper for defining a looks config object in a separate file.
 * This is a pure identity function — it exists only for IDE type inference.
 *
 * ```ts
 * // weave.config.ts
 * import { defineLooksConfig } from 'svelte-weave';
 * export const looksConfig = defineLooksConfig({
 *   smooth:   { clickEffect: 'ripple' },
 *   sharp:    {},
 *   animated: { clickEffect: 'bounce', reveal: 'slideUp' },
 * });
 * ```
 */
export function defineLooksConfig<T extends LooksMap>(config: T): T {
	return config;
}

/**
 * Register all looks from a config object at once.
 * Call once in `+layout.svelte` (or app entry point) before components mount.
 *
 * ```ts
 * // +layout.svelte
 * import { applyLooksConfig } from 'svelte-weave';
 * import { looksConfig } from '../weave.config';
 * applyLooksConfig(looksConfig);
 * ```
 */
export function applyLooksConfig(config: LooksMap): void {
	for (const [name, lookConfig] of Object.entries(config)) {
		registerLook(name, lookConfig);
	}
}
