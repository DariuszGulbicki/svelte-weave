/**
 * svelte-weave Global Defaults System
 * =====================================
 * Two ways to set default props for all components:
 *
 * 1. **Module-level** (`setWeaveDefaults`) — call once at app startup.
 *    Applies to every component in the entire app.
 *
 *    ```ts
 *    // +layout.svelte <script>
 *    import { setWeaveDefaults } from 'svelte-weave';
 *    setWeaveDefaults({ look: 'smooth' });
 *    ```
 *
 * 2. **Scoped** (`WeaveDefaultsProvider`) — wraps a subtree.
 *    Overrides the module-level default for that subtree only.
 *    Useful for UI sections that intentionally differ (e.g. a high-contrast dialog).
 *
 *    ```svelte
 *    <WeaveDefaultsProvider look="sharp">
 *      <Button>Sharp button</Button>
 *      <Badge>Sharp badge</Badge>
 *    </WeaveDefaultsProvider>
 *    ```
 *
 * Lookup priority (highest → lowest):
 *   1. Explicit prop on the component (`<Button look="smooth">`)
 *   2. Nearest `WeaveDefaultsProvider` context
 *   3. `setWeaveDefaults()` module singleton
 *   4. Component's own hardcoded default
 */

import { getContext } from 'svelte';

// ─── Types ────────────────────────────────────────────────────────────────────

/**
 * Default prop values that every svelte-weave component reads at mount time.
 */
export interface WeaveDefaults {
	/**
	 * Global default look for all components.
	 * Components that support `look` use this when no explicit `look` prop is given.
	 */
	look?: string;
	/**
	 * Per-component default overrides.
	 * Keys are component names (e.g. `'Button'`, `'Toast'`).
	 *
	 * @example
	 * ```ts
	 * setWeaveDefaults({
	 *   look: 'smooth',
	 *   components: {
	 *     Toast: { look: 'minimal' },  // Toasts use 'minimal' even though global is 'smooth'
	 *   }
	 * });
	 * ```
	 */
	components?: Record<string, { look?: string }>;
}

/** Svelte context key used by WeaveDefaultsProvider. */
export const SW_DEFAULTS_CTX_KEY = 'sw-defaults';

// ─── Module-level singleton ───────────────────────────────────────────────────

let _globalDefaults: WeaveDefaults = {};

/**
 * Set app-wide default props for all svelte-weave components.
 * Call once at app startup — typically the top of `+layout.svelte`'s `<script>`.
 *
 * @example
 * ```ts
 * setWeaveDefaults({ look: 'smooth' });
 *
 * // Per-component overrides
 * setWeaveDefaults({
 *   look: 'smooth',
 *   components: { Toast: { look: 'minimal' } },
 * });
 * ```
 */
export function setWeaveDefaults(defaults: WeaveDefaults): void {
	_globalDefaults = defaults;
}

/**
 * Retrieve the current module-level defaults (for inspection / testing).
 */
export function getWeaveDefaults(): WeaveDefaults {
	return _globalDefaults;
}

// ─── Per-component resolution ─────────────────────────────────────────────────

/**
 * Resolve the effective default `look` for a specific component.
 *
 * Checks (in priority order):
 *   1. Nearest `WeaveDefaultsProvider` context — component-specific override
 *   2. Nearest `WeaveDefaultsProvider` context — global look
 *   3. Module-level `setWeaveDefaults` — component-specific
 *   4. Module-level `setWeaveDefaults` — global look
 *
 * Call this in the `<script>` of each component that supports `look`:
 * ```svelte
 * <script>
 *   import { resolveDefaultLook } from '$lib/engine/defaults.js';
 *   export let look: string | undefined = resolveDefaultLook('Button');
 * </script>
 * ```
 *
 * This must be called synchronously during component init (not inside `$:`)
 * so that the Svelte context is accessible.
 */
export function resolveDefaultLook(componentName: string): string | undefined {
	// Try Svelte context first (WeaveDefaultsProvider)
	let ctx: WeaveDefaults | undefined;
	try {
		ctx = getContext<WeaveDefaults>(SW_DEFAULTS_CTX_KEY);
	} catch {
		// getContext() throws outside a Svelte component — safe to ignore
	}

	if (ctx) {
		// Per-component override in context wins first
		const ctxComponentLook = ctx.components?.[componentName]?.look;
		if (ctxComponentLook !== undefined) return ctxComponentLook;
		// Global context look
		if (ctx.look !== undefined) return ctx.look;
	}

	// Fall back to module singleton
	const globalComponentLook = _globalDefaults.components?.[componentName]?.look;
	if (globalComponentLook !== undefined) return globalComponentLook;
	return _globalDefaults.look;
}
