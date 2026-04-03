/**
 * svelte-weave Icon Registry
 * ===========================
 * A lightweight, framework-agnostic resolver registry for named icons.
 *
 * Register any icon library once at app startup, then use icon names as strings
 * anywhere the `IconInput` type is accepted (e.g. `<Button iconLeft="mdi:home">`).
 *
 * Resolvers are called in registration order. The first non-null result wins.
 *
 * @example — Plain object map
 * ```ts
 * import { registerIconResolver } from 'svelte-weave';
 * import { homeIcon, starIcon } from './my-icons';
 *
 * registerIconResolver((name) => ({ home: homeIcon, star: starIcon }[name] ?? null));
 * ```
 *
 * @example — Iconify (@iconify/utils + a pre-loaded icon set)
 * ```ts
 * import { registerIconResolver } from 'svelte-weave';
 * import { getIcon, renderSVG } from '@iconify/utils';
 * import icons from '@iconify-json/mdi/icons.json';
 *
 * registerIconResolver((name) => {
 *   if (!name.startsWith('mdi:')) return null;
 *   const data = getIcon(icons, name.slice(4));
 *   return data ? renderSVG(data) : null;
 * });
 * ```
 *
 * @example — Tabler Icons
 * ```ts
 * import { registerIconResolver } from 'svelte-weave';
 * import * as TablerIcons from '@tabler/icons-svelte';   // component map
 *
 * // Components are used directly via the IconInput type, but you can also
 * // build a resolver for SVG strings if you prefer the name-based API.
 * ```
 */

import type { IconResolver } from '../types.js';

/** Internal resolver stack. Resolvers run in registration order (first match wins). */
const resolvers: IconResolver[] = [];

/**
 * Register a resolver that converts an icon name to an SVG string.
 * Resolvers are called synchronously — all icon data must be available at call time.
 *
 * @param resolver  A function that receives an icon name and returns an SVG string,
 *                  or `null` / `undefined` if it doesn't recognise the name.
 */
export function registerIconResolver(resolver: IconResolver): void {
	resolvers.push(resolver);
}

/**
 * Remove a previously registered resolver.
 * Useful for testing or hot-module replacement scenarios.
 */
export function unregisterIconResolver(resolver: IconResolver): void {
	const idx = resolvers.indexOf(resolver);
	if (idx !== -1) resolvers.splice(idx, 1);
}

/**
 * Clear all registered resolvers. Primarily useful in tests.
 */
export function clearIconResolvers(): void {
	resolvers.length = 0;
}

/**
 * Resolve an icon name to an SVG string using the registered resolvers.
 * Returns `null` if no resolver recognises the name.
 *
 * @param name  The icon name to look up (e.g. `'mdi:home'`, `'heroicons:star'`).
 */
export function resolveIcon(name: string): string | null {
	for (const resolver of resolvers) {
		const result = resolver(name);
		if (result) return result;
	}
	return null;
}
