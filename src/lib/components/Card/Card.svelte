<script lang="ts">
	import type { CardProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = CardProps & { [key: string]: unknown };

	export let padded = true;
	export let bordered = true;
	export let shadow: NonNullable<CardProps['shadow']> = 'sm';
	export let hoverable = false;
	export let as: NonNullable<CardProps['as']> = 'div';
	export let href: CardProps['href'] = undefined;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: tag = href ? 'a' : as;
	$: classes = cn(
		'sw-card',
		padded   && 'sw-card--padded',
		bordered && 'sw-card--bordered',
		shadow !== 'none' && `sw-card--shadow-${shadow}`,
		hoverable && 'sw-card--hoverable',
		href && 'sw-card--link',
		className
	);
</script>

<svelte:element this={tag} class={classes} {style} {...(href ? { href } : {})} {...$$restProps}>
	{#if $$slots.header}
		<div class="sw-card__header"><slot name="header" /></div>
	{/if}
	{#if $$slots.cover}
		<div class="sw-card__cover"><slot name="cover" /></div>
	{/if}
	<div class="sw-card__body"><slot /></div>
	{#if $$slots.footer}
		<div class="sw-card__footer"><slot name="footer" /></div>
	{/if}
</svelte:element>

<style>
	.sw-card {
		display: flex;
		flex-direction: column;
		background: var(--sw-card-bg, var(--sw-bg));
		border-radius: var(--sw-card-radius, var(--sw-radius-lg));
		overflow: hidden;
		text-decoration: none;
		color: inherit;
	}

	.sw-card--bordered { border: 1px solid var(--sw-card-border, var(--sw-border)); }
	.sw-card--shadow-sm { box-shadow: var(--sw-shadow-sm); }
	.sw-card--shadow-md { box-shadow: var(--sw-shadow); }
	.sw-card--shadow-lg { box-shadow: var(--sw-shadow-lg); }

	.sw-card--hoverable {
		transition: box-shadow var(--sw-transition-slow), transform var(--sw-transition-slow);
	}
	.sw-card--hoverable:hover {
		box-shadow: var(--sw-shadow-lg);
		transform: translateY(-2px);
	}
	.sw-card--link { cursor: pointer; }

	.sw-card__cover { overflow: hidden; }
	.sw-card__cover :global(img) { width: 100%; display: block; object-fit: cover; }

	.sw-card__header {
		padding: var(--sw-card-p, var(--sw-spacing-xl));
		padding-bottom: 0;
	}

	.sw-card--padded .sw-card__body { padding: var(--sw-card-p, var(--sw-spacing-xl)); }
	.sw-card--padded .sw-card__header { padding: var(--sw-card-p, var(--sw-spacing-xl)); padding-bottom: 0; }

	.sw-card__footer {
		padding: var(--sw-card-p, var(--sw-spacing-xl));
		padding-top: var(--sw-spacing-md);
		border-top: 1px solid var(--sw-card-border, var(--sw-border));
		display: flex;
		align-items: center;
		gap: var(--sw-spacing-sm);
	}
</style>
