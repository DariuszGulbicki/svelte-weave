/**
 * svelte-weave Brand Theming Types
 * ==================================
 * Use createTheme() to convert a WeaveTheme object into injectable CSS.
 * Use WeaveThemeProvider to scope a theme to a DOM subtree.
 * Use the built-in `themes` presets as a starting point.
 *
 * @example
 * ```ts
 * import { createTheme, themes } from 'svelte-weave';
 *
 * // Start from a preset
 * const violet = createTheme(themes.violet);
 *
 * // Extend a preset
 * const custom = createTheme({ ...themes.violet, radius: '0.25rem' });
 *
 * // Fully custom
 * const brand = createTheme({
 *   primary: '#0ea5e9',
 *   radius: '0.5rem',
 *   dark: { primary: '#38bdf8' },
 * });
 * ```
 */

/**
 * Input shape for `createTheme()`.
 * All properties are optional — omit any to keep the library default.
 * The `dark` field lets you specify different values for dark mode.
 *
 * Unlike the full `--sw-*` var surface, WeaveTheme covers only the
 * brand-defining tokens: accent colors, secondary surface, and border radius.
 * Neutral colors (bg, text, border) are intentionally left to the
 * built-in light/dark system.
 */
export interface WeaveTheme {
	/** Primary brand color. Maps to `--sw-primary` (equivalent to shade 600). @default '#2563eb' */
	primary?: string;
	/** Danger / destructive color. Maps to `--sw-danger`. @default '#dc2626' */
	danger?: string;
	/** Success / positive color. Maps to `--sw-success`. @default '#16a34a' */
	success?: string;
	/** Warning / cautionary color. Maps to `--sw-warning`. @default '#d97706' */
	warning?: string;
	/** Secondary surface color. Maps to `--sw-secondary`. @default '#f1f5f9' */
	secondary?: string;
	/** Secondary hover state color. Maps to `--sw-secondary-hover`. @default '#e2e8f0' */
	secondaryHover?: string;
	/** Text color on secondary surface. Maps to `--sw-secondary-foreground`. @default '#0f172a' */
	secondaryForeground?: string;
	/** Base border radius. Maps to `--sw-radius`. @default '0.375rem' */
	radius?: string;
	/** Small border radius (inputs, small badges). Maps to `--sw-radius-sm`. @default '0.25rem' */
	radiusSm?: string;
	/** Large border radius (cards, modals). Maps to `--sw-radius-lg`. @default '0.5rem' */
	radiusLg?: string;
	/** Full border radius (pills, tags). Maps to `--sw-radius-full`. @default '9999px' */
	radiusFull?: string;
	/**
	 * Dark-mode color overrides. Values here are applied only inside dark-mode
	 * selectors (`.dark` class and `prefers-color-scheme: dark` media query).
	 * Any key not specified here falls back to its light-mode value.
	 *
	 * @example
	 * ```ts
	 * createTheme({
	 *   primary: '#7c3aed',        // light: violet-600
	 *   dark: { primary: '#8b5cf6' },  // dark: violet-500 (lighter for contrast)
	 * })
	 * ```
	 */
	dark?: Omit<WeaveTheme, 'dark'>;
}

/**
 * The output of `createTheme()`. Contains three forms of the same theme
 * for different injection scenarios.
 */
export interface WeaveThemeResult {
	/**
	 * Inline CSS variable string — for use in a `style` attribute.
	 * Contains **light-mode values only**. Ideal for `WeaveThemeProvider`.
	 * CSS custom properties cascade to all children naturally.
	 *
	 * @example
	 * ```svelte
	 * <div style={theme.cssVars}>...</div>
	 * ```
	 */
	cssVars: string;
	/**
	 * Full CSS block covering `:root`, `.dark`, and `prefers-color-scheme: dark`.
	 * Inject globally via a `<style>` tag or `<svelte:head>`.
	 *
	 * @example
	 * ```svelte
	 * <svelte:head>
	 *   <style>{theme.globalCSS}</style>
	 * </svelte:head>
	 * ```
	 */
	globalCSS: string;
	/**
	 * Flat map of CSS custom property name → light-mode value.
	 * Useful for programmatic inspection or passing to third-party tools.
	 *
	 * @example
	 * ```ts
	 * theme.tokens['--sw-primary'] // '#7c3aed'
	 * ```
	 */
	tokens: Record<string, string>;
}
