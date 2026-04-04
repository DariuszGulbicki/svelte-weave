import type { WeaveTheme } from './types.js';

/**
 * Built-in theme presets for svelte-weave.
 *
 * Each preset is a partial `WeaveTheme` object — pass it directly to
 * `createTheme()` or spread it as a base to extend:
 *
 * ```ts
 * import { createTheme, themes } from 'svelte-weave';
 *
 * // Use a preset directly
 * const theme = createTheme(themes.violet);
 *
 * // Extend a preset
 * const theme = createTheme({ ...themes.violet, radius: '0.25rem' });
 *
 * // Apply globally
 * // In +layout.svelte:
 * //   <svelte:head><style>{theme.globalCSS}</style></svelte:head>
 *
 * // Apply locally
 * // <WeaveThemeProvider {theme}><Button>Violet button</Button></WeaveThemeProvider>
 * ```
 */
export const themes = {
	/**
	 * **Slate** — the library default. Blue-600 primary for trust and clarity.
	 * Use `createTheme(themes.slate)` to get all defaults as an explicit theme object.
	 */
	slate: {
		primary:  '#2563eb',
		danger:   '#dc2626',
		success:  '#16a34a',
		warning:  '#d97706',
		dark: {
			primary:  '#3b82f6',
			danger:   '#f87171',
			success:  '#4ade80',
			warning:  '#fbbf24',
		},
	} satisfies Partial<WeaveTheme>,

	/**
	 * **Violet** — elegant and creative. Ideal for design tools, creative platforms.
	 */
	violet: {
		primary:  '#7c3aed',
		dark: {
			primary:  '#8b5cf6',
		},
	} satisfies Partial<WeaveTheme>,

	/**
	 * **Rose** — bold and energetic. Great for consumer brands, fashion, beauty.
	 */
	rose: {
		primary:  '#e11d48',
		danger:   '#f43f5e',
		dark: {
			primary:  '#fb7185',
			danger:   '#fda4af',
		},
	} satisfies Partial<WeaveTheme>,

	/**
	 * **Emerald** — fresh and positive. Fintech, sustainability, health.
	 */
	emerald: {
		primary:  '#059669',
		success:  '#059669',
		dark: {
			primary:  '#34d399',
			success:  '#34d399',
		},
	} satisfies Partial<WeaveTheme>,

	/**
	 * **Ocean** — clean and trustworthy. SaaS, productivity, enterprise tools.
	 */
	ocean: {
		primary:             '#0369a1',
		secondary:           '#e0f2fe',
		secondaryHover:      '#bae6fd',
		secondaryForeground: '#0c4a6e',
		dark: {
			primary:             '#38bdf8',
			secondary:           '#0c4a6e',
			secondaryHover:      '#164e63',
			secondaryForeground: '#e0f2fe',
		},
	} satisfies Partial<WeaveTheme>,
} as const;
