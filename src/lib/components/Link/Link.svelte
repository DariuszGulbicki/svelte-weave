<script lang="ts">
	import type { LinkProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = LinkProps & { [key: string]: unknown };

	export let href = '#';
	export let external = false;
	export let underline: NonNullable<LinkProps['underline']> = 'hover';
	export let variant: NonNullable<LinkProps['variant']> = 'default';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn(
		'sw-link',
		`sw-link--${variant}`,
		`sw-link--ul-${underline}`,
		className
	);
	$: extAttrs = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
</script>

<a class={classes} {href} {style} {...extAttrs} {...$$restProps}>
	<slot />
	{#if external}
		<svg
			class="sw-link__ext"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			aria-label="(opens in new tab)"
		>
			<path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
		</svg>
	{/if}
</a>

<style>
	.sw-link {
		color: var(--sw-link-color, var(--sw-primary));
		text-decoration: none;
		transition: color var(--sw-transition);
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		gap: 0.2em;
	}
	.sw-link:hover   { color: var(--sw-link-hover, var(--sw-primary-hover)); }
	.sw-link:visited { color: var(--sw-link-visited, var(--sw-primary)); }

	.sw-link--ul-always { text-decoration: underline; }
	.sw-link--ul-hover:hover { text-decoration: underline; }
	.sw-link--ul-none { text-decoration: none; }

	.sw-link--muted  { color: var(--sw-text-muted); }
	.sw-link--muted:hover { color: var(--sw-text); }
	.sw-link--danger { color: var(--sw-danger); }
	.sw-link--danger:hover { color: var(--sw-danger-hover); }

	.sw-link__ext {
		width: 0.75em;
		height: 0.75em;
		flex-shrink: 0;
	}
</style>
