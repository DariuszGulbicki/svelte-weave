import { BROWSER } from 'esm-env';

/**
 * Merges class names, filtering out all falsy values.
 *
 * Pass Tailwind classes, conditional expressions, or `undefined`/`null`/`false` freely.
 * Always pass `$$props.class` (or the exported `className`) last so consumer
 * overrides take precedence.
 *
 * @example
 * cn('sw-button', `sw-button--${variant}`, isActive && 'active', props.class)
 * // → 'sw-button sw-button--primary active my-extra-class'
 *
 * @example
 * // Drop-in upgrade: replace with clsx + tailwind-merge for Tailwind conflict resolution
 * import { twMerge } from 'tailwind-merge';
 * import { clsx } from 'clsx';
 * export const cn = (...classes: Parameters<typeof clsx>) => twMerge(clsx(...classes));
 */
export function cn(...classes: Array<string | undefined | null | false>): string {
	return classes.filter(Boolean).join(' ');
}

/**
 * Svelte action that fires a callback whenever a click occurs outside the element.
 * SSR-safe — no-ops when not in a browser environment.
 *
 * @example
 * <div use:clickOutside={() => (open = false)}>...</div>
 */
export function clickOutside(node: HTMLElement, callback: () => void) {
	if (!BROWSER) return {};
	function handleClick(e: MouseEvent) {
		if (!node.contains(e.target as Node)) callback();
	}
	document.addEventListener('click', handleClick, true);
	return {
		destroy() {
			document.removeEventListener('click', handleClick, true);
		}
	};
}
