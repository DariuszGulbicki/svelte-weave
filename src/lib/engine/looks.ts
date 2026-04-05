/**
 * svelte-weave Look Registry
 * ============================
 * A "look" is a named visual appearance that can be applied to any component.
 * Unlike color `variant` (primary/danger/etc.) or `size`, a look describes
 * the entire visual character — think "glass", "chunky", "minimal", "neon".
 *
 * Looks are consumer-defined — the library provides the machinery only.
 * There are no built-in looks; you register exactly the appearances your
 * design system needs.
 *
 * ── What a look can contain ───────────────────────────────────────────────
 *
 * 1. **Global animation defaults** — `clickEffect` and `reveal` at the top level
 *    apply to all components carrying this look (unless the component overrides them).
 *
 * 2. **Per-component prop overrides** — under `components`, any prop that a
 *    component exposes can be overridden. This includes `variant`, `size`, `class`
 *    (for CSS / Tailwind strings), `pill`, custom booleans — anything.
 *    Components apply these as fallback values; explicit props always win.
 *
 * 3. **CSS class modifier** — components always add `.sw-{component}--look-{name}`,
 *    enabling pure CSS theming even without JS prop overrides.
 *
 * ── Defining looks ────────────────────────────────────────────────────────
 *
 * ```ts
 * // weave.config.ts
 * import { defineLooksConfig } from 'svelte-weave';
 *
 * export const looksConfig = defineLooksConfig({
 *   glass: {
 *     clickEffect: 'ripple',             // global: all components in this look get ripple
 *     components: {
 *       Button: {
 *         variant: 'outline',
 *         class: 'backdrop-blur bg-white/10 border-white/20 text-white',
 *       },
 *       Badge: { pill: true, class: 'bg-white/15 text-white border border-white/20' },
 *     },
 *   },
 *   chunky: {
 *     components: {
 *       Button: {
 *         size: 'lg',
 *         clickEffect: 'bounce',          // per-component override (wins over global)
 *         class: 'rounded-none font-bold uppercase tracking-widest',
 *       },
 *     },
 *   },
 * });
 *
 * // +layout.svelte (top of <script>) — call once before any component mounts
 * import { applyLooksConfig } from 'svelte-weave';
 * import { looksConfig } from '../weave.config';
 * applyLooksConfig(looksConfig);
 * ```
 *
 * ── Per-instance usage ────────────────────────────────────────────────────
 *
 * ```svelte
 * <Button look="glass">Glass button</Button>
 * <Button look="chunky" variant="danger">Still danger, chunky style</Button>
 * ```
 *
 * ── CSS modifier ──────────────────────────────────────────────────────────
 *
 * ```css
 * .sw-button--look-glass {
 *   --sw-primary: oklch(1 0 0 / 0.15);
 *   backdrop-filter: blur(12px);
 * }
 * ```
 */

import type { WeaveRevealInput } from '$lib/types.js';

// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * Prop overrides that can be defined per component inside a look definition.
 * Any string key is accepted — values are `unknown` and cast inside each component.
 *
 * Common keys: `variant`, `size`, `class`, `pill`, `clickEffect`, `reveal`, etc.
 */
export type LookComponentOverrides = Record<string, unknown>;

/**
 * A named look definition.
 *
 * - `clickEffect` / `reveal` at the root are global animation defaults for all
 *   components using this look. Per-component overrides in `components` take priority.
 *
 * - `components` is a map of component name → partial prop overrides.
 *   Each component reads this via `resolveLookProps()` and falls back to the
 *   value only when its own explicit prop is `undefined`.
 */
export interface LookDefinition {
	/**
	 * Default click animation for all components in this look.
	 * Individual components can override this via their own `clickEffect` prop
	 * or via `components[ComponentName].clickEffect`.
	 */
	clickEffect?: string;
	/**
	 * Default scroll reveal animation for all components in this look.
	 * Overridden by the component's explicit `reveal` prop.
	 */
	reveal?: WeaveRevealInput;
	/**
	 * Per-component prop overrides.
	 * Keys are component names (matching what you pass to `resolveLookProps`).
	 *
	 * @example
	 * ```ts
	 * components: {
	 *   Button: { variant: 'outline', size: 'lg', class: 'font-bold' },
	 *   Badge:  { pill: true },
	 * }
	 * ```
	 */
	components?: Record<string, LookComponentOverrides>;
}

/**
 * A map of look name → `LookDefinition`. Used with `defineLooksConfig`.
 *
 * @example
 * ```ts
 * const config: LooksConfig = {
 *   glass:  { clickEffect: 'ripple', components: { Button: { variant: 'outline' } } },
 *   chunky: { components: { Button: { size: 'lg', class: 'font-bold' } } },
 * };
 * ```
 */
export type LooksConfig = Record<string, LookDefinition>;

// ─── Registry ────────────────────────────────────────────────────────────────

const looksRegistry = new Map<string, LookDefinition>();

/**
 * Register a single named look.
 * Call at app startup (before any components mount).
 *
 * @example
 * ```ts
 * registerLook('glass', {
 *   clickEffect: 'ripple',
 *   components: { Button: { variant: 'outline', class: 'backdrop-blur' } },
 * });
 * ```
 */
export function registerLook(name: string, definition: LookDefinition): void {
	looksRegistry.set(name, definition);
}

/**
 * Resolve a look name to its full `LookDefinition`.
 * Returns `{}` if the look is not registered — the CSS class modifier is still
 * applied, but there are no prop or animation defaults.
 */
export function resolveLook(name: string | undefined): LookDefinition {
	if (!name) return {};
	return looksRegistry.get(name) ?? {};
}

/**
 * Resolve the per-component prop overrides for a specific component in a look.
 *
 * Call this reactively in a component's `<script>` to get a flat object of
 * override values. Use `??` to apply them as fallbacks behind explicit props.
 *
 * @param componentName - The component's registered name, e.g. `'Button'`
 * @param lookName      - The active look name (the component's `look` prop value)
 *
 * @example
 * ```ts
 * $: lookDef   = resolveLook(look);
 * $: lookProps = resolveLookProps('Button', look);
 *
 * $: effectiveVariant = variant ?? lookProps.variant as Variant ?? 'primary';
 * $: effectiveSize    = size    ?? lookProps.size    as Size    ?? 'md';
 * $: classes = cn(
 *   buildClass('sw-btn', [effectiveVariant, effectiveSize, look && `look-${look}`], { disabled }),
 *   lookProps.class as string | undefined,
 *   className,
 * );
 * $: features = {
 *   clickEffect: clickEffect ?? lookProps.clickEffect as string ?? lookDef.clickEffect,
 *   reveal:      reveal      ?? lookProps.reveal      as WeaveRevealInput ?? lookDef.reveal,
 * } satisfies WeaveFeaturesParams;
 * ```
 */
export function resolveLookProps(
	componentName: string,
	lookName: string | undefined
): LookComponentOverrides {
	if (!lookName) return {};
	const def = looksRegistry.get(lookName);
	return def?.components?.[componentName] ?? {};
}

// ─── Config helpers ───────────────────────────────────────────────────────────

/**
 * Type-safe helper for defining a looks config object in a separate file.
 * This is a pure identity function — it only exists for IDE type inference.
 *
 * ```ts
 * // weave.config.ts
 * import { defineLooksConfig } from 'svelte-weave';
 *
 * export const looksConfig = defineLooksConfig({
 *   glass:  { clickEffect: 'ripple', components: { Button: { variant: 'outline' } } },
 *   chunky: { components: { Button: { size: 'lg', class: 'font-bold' } } },
 * });
 * ```
 */
export function defineLooksConfig<T extends LooksConfig>(config: T): T {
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
export function applyLooksConfig(config: LooksConfig): void {
	for (const [name, definition] of Object.entries(config)) {
		registerLook(name, definition);
	}
}
