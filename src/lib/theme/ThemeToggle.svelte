<script lang="ts">
	import type { ThemeToggleProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { theme, resolvedTheme } from './theme.js';

	type $$Props = ThemeToggleProps & { [key: string]: unknown };

	export let size: NonNullable<ThemeToggleProps['size']> = 'md';
	/**
	 * When true, the toggle cycles through three states: light → dark → system.
	 * When false (default), it simply toggles between light and dark.
	 */
	export let showSystem = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	// ── Icons ──────────────────────────────────────────────────────────────────
	const sunIcon    = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path stroke-linecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
	const moonIcon   = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>`;
	const systemIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path stroke-linecap="round" d="M8 21h8M12 17v4"/></svg>`;

	// ── Reactive state ─────────────────────────────────────────────────────────
	$: currentTheme = $theme;
	$: resolved = $resolvedTheme;

	$: icon = currentTheme === 'system' ? systemIcon
		: resolved === 'dark' ? sunIcon
		: moonIcon;

	$: label = (() => {
		if (!showSystem) return resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
		if (currentTheme === 'light')  return 'Switch to dark mode';
		if (currentTheme === 'dark')   return 'Switch to system mode';
		return 'Switch to light mode';
	})();

	// ── Interaction ────────────────────────────────────────────────────────────
	function handleClick() {
		if (!showSystem) {
			theme.toggle();
		} else {
			if (currentTheme === 'light')  theme.setDark();
			else if (currentTheme === 'dark') theme.setSystem();
			else theme.setLight();
		}
	}

	$: classes = cn('sw-theme-toggle', `sw-theme-toggle--${size}`, className);
</script>

<button
	class={classes}
	type="button"
	aria-label={label}
	title={label}
	on:click={handleClick}
	{style}
	{...$$restProps}
>
	{@html icon}
	{#if $$slots.default}
		<span class="sw-theme-toggle__label"><slot /></span>
	{/if}
</button>

<style>
	.sw-theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--sw-spacing-xs);
		padding: var(--sw-theme-toggle-p, 0.5rem);
		background: var(--sw-secondary);
		color: var(--sw-text-muted);
		border: 1px solid var(--sw-border);
		border-radius: var(--sw-radius);
		cursor: pointer;
		line-height: 1;
		transition: background var(--sw-transition), color var(--sw-transition), border-color var(--sw-transition);
	}

	.sw-theme-toggle:hover {
		background: var(--sw-secondary-hover);
		color: var(--sw-text);
	}

	.sw-theme-toggle:focus-visible {
		outline: 2px solid var(--sw-primary);
		outline-offset: 2px;
	}

	/* Sizes — font-size drives the SVG 1em sizing */
	.sw-theme-toggle--sm { font-size: 0.9375rem; padding: 0.375rem; }
	.sw-theme-toggle--md { font-size: 1.125rem;  padding: 0.5rem;   }
	.sw-theme-toggle--lg { font-size: 1.375rem;  padding: 0.625rem; }

	.sw-theme-toggle :global(svg) {
		width: 1em;
		height: 1em;
		flex-shrink: 0;
	}

	.sw-theme-toggle__label {
		font-size: var(--sw-font-size-sm);
		font-weight: var(--sw-font-weight-medium);
	}
</style>
