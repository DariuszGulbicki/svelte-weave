/**
 * svelte-weave Tailwind CSS Plugin
 * ==================================
 * Maps your Tailwind theme palette to svelte-weave's --sw-* CSS custom properties,
 * so your app's color scheme automatically skins all components.
 *
 * @example ESM config (tailwind.config.js / tailwind.config.mjs)
 * ```js
 * import { weavePlugin } from 'svelte-weave/tailwind';
 * export default { plugins: [weavePlugin] };
 * ```
 *
 * @example Custom colors
 * ```js
 * import { createWeavePlugin } from 'svelte-weave/tailwind';
 * export default { plugins: [createWeavePlugin({ primaryColor: 'violet', dangerColor: 'rose' })] };
 * ```
 *
 * @example CJS config (tailwind.config.cjs)
 * ```js
 * // rename tailwind.config.js → tailwind.config.mjs to use ESM import,
 * // OR access via destructuring after dynamic import (advanced)
 * ```
 */

interface TailwindPluginHelpers {
	addBase(styles: Record<string, Record<string, string>>): void;
	theme(path: string, defaultValue?: string): string;
}

interface WeavePluginOptions {
	/** Tailwind color key for primary brand color. @default 'blue' */
	primaryColor?: string;
	/** Tailwind color key for secondary/neutral surface color. @default 'slate' */
	secondaryColor?: string;
	/** Tailwind color key for danger/destructive actions. @default 'red' */
	dangerColor?: string;
	/** Tailwind color key for success/positive feedback. @default 'green' */
	successColor?: string;
	/** Tailwind color key for warning/caution feedback. @default 'amber' */
	warningColor?: string;
}

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

/** Map a full Tailwind color scale → `--sw-{prefix}-{shade}` vars. */
function colorScale(
	prefix: string,
	key: string,
	theme: TailwindPluginHelpers['theme']
): Record<string, string> {
	const out: Record<string, string> = {};
	for (const shade of SHADES) {
		const val = theme(`colors.${key}.${shade}`);
		if (val) out[`--sw-${prefix}-${shade}`] = val;
	}
	return out;
}

function buildVars(
	primary: string,
	secondary: string,
	danger: string,
	success: string,
	warning: string,
	theme: TailwindPluginHelpers['theme']
): Record<string, string> {
	return {
		// ── Primary ──────────────────────────────────────────────────────
		'--sw-primary':            theme(`colors.${primary}.600`,   '#2563eb'),
		...colorScale('primary', primary, theme),
		'--sw-primary-hover':      theme(`colors.${primary}.700`,   '#1d4ed8'),
		'--sw-primary-active':     theme(`colors.${primary}.800`,   '#1e40af'),
		'--sw-primary-foreground': theme('colors.white',            '#ffffff'),

		// ── Secondary ────────────────────────────────────────────────────
		'--sw-secondary':            theme(`colors.${secondary}.100`, '#f1f5f9'),
		...colorScale('secondary', secondary, theme),
		'--sw-secondary-hover':      theme(`colors.${secondary}.200`, '#e2e8f0'),
		'--sw-secondary-foreground': theme(`colors.${secondary}.900`, '#0f172a'),

		// ── Danger ───────────────────────────────────────────────────────
		'--sw-danger':            theme(`colors.${danger}.600`,   '#dc2626'),
		...colorScale('danger', danger, theme),
		'--sw-danger-hover':      theme(`colors.${danger}.700`,   '#b91c1c'),
		'--sw-danger-active':     theme(`colors.${danger}.800`,   '#991b1b'),
		'--sw-danger-foreground': theme('colors.white',           '#ffffff'),

		// ── Success ──────────────────────────────────────────────────────
		'--sw-success':            theme(`colors.${success}.600`,  '#16a34a'),
		...colorScale('success', success, theme),
		'--sw-success-hover':      theme(`colors.${success}.700`,  '#15803d'),
		'--sw-success-active':     theme(`colors.${success}.800`,  '#166534'),
		'--sw-success-foreground': theme('colors.white',           '#ffffff'),

		// ── Warning ──────────────────────────────────────────────────────
		'--sw-warning':            theme(`colors.${warning}.600`,  '#d97706'),
		...colorScale('warning', warning, theme),
		'--sw-warning-hover':      theme(`colors.${warning}.700`,  '#b45309'),
		'--sw-warning-active':     theme(`colors.${warning}.800`,  '#92400e'),
		'--sw-warning-foreground': theme('colors.white',           '#ffffff'),

		// ── Neutrals ─────────────────────────────────────────────────────
		'--sw-text':       theme(`colors.${secondary}.900`, '#0f172a'),
		'--sw-text-muted': theme(`colors.${secondary}.500`, '#64748b'),
		'--sw-bg':         theme('colors.white',            '#ffffff'),
		'--sw-border':     theme(`colors.${secondary}.200`, '#e2e8f0'),
	};
}

/**
 * Default svelte-weave Tailwind plugin.
 * Uses blue/slate/red/green/amber as the base palette.
 * Pass this directly into the `plugins` array.
 */
export function weavePlugin({ addBase, theme }: TailwindPluginHelpers): void {
	addBase({ ':root': buildVars('blue', 'slate', 'red', 'green', 'amber', theme) });
}

/**
 * Factory for a customized svelte-weave Tailwind plugin.
 * Returns a plugin function configured with your chosen Tailwind color keys.
 */
export function createWeavePlugin(options: WeavePluginOptions = {}) {
	const {
		primaryColor   = 'blue',
		secondaryColor = 'slate',
		dangerColor    = 'red',
		successColor   = 'green',
		warningColor   = 'amber',
	} = options;
	return function ({ addBase, theme }: TailwindPluginHelpers): void {
		addBase({ ':root': buildVars(primaryColor, secondaryColor, dangerColor, successColor, warningColor, theme) });
	};
}

export default weavePlugin;
