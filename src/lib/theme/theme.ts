/**
 * svelte-weave Theme System
 * =========================
 *
 * Three-way theme: 'light' | 'dark' | 'system'
 *  - 'system' (default) follows the OS preference via prefers-color-scheme.
 *  - 'light' / 'dark'   override the OS preference and persist to localStorage.
 *
 * Usage
 * -----
 *   import { theme, resolvedTheme, ThemeToggle, themeScript } from 'svelte-weave';
 *
 *   // Read current selection
 *   $theme           // 'light' | 'dark' | 'system'
 *   $resolvedTheme   // 'light' | 'dark'  (system resolved to actual value)
 *
 *   // Programmatic control
 *   theme.toggle()      // light ↔ dark
 *   theme.setDark()
 *   theme.setLight()
 *   theme.setSystem()   // follow OS preference
 *
 * FOUC Prevention
 * ---------------
 * Paste `themeScript` into <head> (before any stylesheet) in your app.html
 * to prevent a flash of the wrong theme on page load:
 *
 *   <!-- app.html -->
 *   <head>
 *     <script>{themeScript}</script>  ← paste the value here (as a literal string)
 *     %sveltekit.head%
 *   </head>
 */
import { writable, derived, get } from 'svelte/store';
import { BROWSER } from 'esm-env';

export type Theme = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'sw-theme';

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getSystemTheme(): ResolvedTheme {
	if (!BROWSER) return 'light';
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialTheme(): Theme {
	if (!BROWSER) return 'system';
	try {
		const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
		if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
	} catch {
		// localStorage may be blocked (private browsing, security policy)
	}
	return 'system';
}

function resolve(t: Theme): ResolvedTheme {
	return t === 'system' ? getSystemTheme() : t;
}

/** Apply / remove the `dark` and `light` classes on <html>. */
function applyToDOM(t: Theme) {
	if (!BROWSER) return;
	const html = document.documentElement;
	const resolved = resolve(t);
	// Brief transition class enables cross-element color animation
	html.classList.add('sw-transitioning');
	html.classList.toggle('dark', resolved === 'dark');
	html.classList.toggle('light', resolved === 'light');
	// Remove transition class once animations finish
	setTimeout(() => html.classList.remove('sw-transitioning'), 400);
}

// ─── Store ───────────────────────────────────────────────────────────────────

const _theme = writable<Theme>(getInitialTheme());

_theme.subscribe((t) => {
	applyToDOM(t);
	if (!BROWSER) return;
	try {
		if (t === 'system') {
			localStorage.removeItem(STORAGE_KEY);
		} else {
			localStorage.setItem(STORAGE_KEY, t);
		}
	} catch {
		// ignore storage errors
	}
});

// React to OS-level changes when in 'system' mode
if (BROWSER) {
	window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
		if (get(_theme) === 'system') applyToDOM('system');
	});
}

/**
 * Reactive theme store.
 *
 * @example
 * import { theme } from 'svelte-weave';
 * theme.toggle();          // flip light ↔ dark
 * theme.setSystem();       // follow OS preference
 * $theme                   // 'light' | 'dark' | 'system'
 */
export const theme = {
	/** The selected theme (subscribe-able). */
	subscribe: _theme.subscribe,
	/** Set theme explicitly. */
	set(t: Theme) { _theme.set(t); },
	/** Toggle between light and dark (ignores system). */
	toggle() {
		_theme.update((current) => (resolve(current) === 'dark' ? 'light' : 'dark'));
	},
	setLight()  { _theme.set('light');  },
	setDark()   { _theme.set('dark');   },
	/** Revert to OS preference. */
	setSystem() { _theme.set('system'); },
};

/**
 * A derived readable that resolves 'system' to the actual 'light' | 'dark' value.
 * Use this when you need to know which icons/styles to render.
 *
 * @example
 * $resolvedTheme  // 'light' | 'dark'
 */
export const resolvedTheme = derived(_theme, ($t): ResolvedTheme => resolve($t));

// ─── FOUC Prevention ─────────────────────────────────────────────────────────

/**
 * A minified inline script that reads the stored theme and sets the correct
 * class on `<html>` *before* the browser paints — eliminating flash of wrong theme.
 *
 * Paste this as a literal string inside a `<script>` tag in your `<head>`,
 * **before** any stylesheets:
 *
 * ```html
 * <!-- src/app.html -->
 * <head>
 *   <script>
 *     (function(){try{var t=localStorage.getItem('sw-theme');if(t==='dark'){document.documentElement.classList.add('dark');}else if(t==='light'){document.documentElement.classList.add('light');}else if(window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.classList.add('dark');}}catch(e){}})();
 *   </script>
 *   %sveltekit.head%
 * </head>
 * ```
 *
 * In SvelteKit you can also use `<svelte:head>` with `{@html themeScript}` in your
 * root layout, but the inline approach in app.html is more reliable (runs earlier).
 */
export const themeScript = `(function(){try{var t=localStorage.getItem('sw-theme');if(t==='dark'){document.documentElement.classList.add('dark');}else if(t==='light'){document.documentElement.classList.add('light');}else if(window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.classList.add('dark');}}catch(e){}})();`;
