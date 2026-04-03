<script lang="ts">
	import type { BreadcrumbsProps, BreadcrumbItem } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = BreadcrumbsProps & { [key: string]: unknown };

	export let items: BreadcrumbItem[] = [];
	export let separator: NonNullable<BreadcrumbsProps['separator']> = '/';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn('sw-breadcrumbs', className);
</script>

<nav class={classes} {style} aria-label="Breadcrumb" {...$$restProps}>
	<ol class="sw-breadcrumbs__list">
		{#each items as item, i}
			<li class="sw-breadcrumbs__item">
				{#if i < items.length - 1}
					{#if item.href}
						<a class="sw-breadcrumbs__link" href={item.href}>{item.label}</a>
					{:else}
						<span class="sw-breadcrumbs__link">{item.label}</span>
					{/if}
					<span class="sw-breadcrumbs__sep" aria-hidden="true">{separator}</span>
				{:else}
					<span class="sw-breadcrumbs__current" aria-current="page">{item.label}</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>

<style>
	.sw-breadcrumbs { display: flex; flex-wrap: wrap; }

	.sw-breadcrumbs__list {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0;
		list-style: none;
		margin: 0;
		padding: 0;
		font-size: var(--sw-font-size-sm);
	}

	.sw-breadcrumbs__item {
		display: flex;
		align-items: center;
	}

	.sw-breadcrumbs__link {
		color: var(--sw-breadcrumb-color, var(--sw-text-muted));
		text-decoration: none;
		transition: color var(--sw-transition);
	}
	a.sw-breadcrumbs__link:hover {
		color: var(--sw-breadcrumb-hover-color, var(--sw-primary));
		text-decoration: underline;
	}

	.sw-breadcrumbs__sep {
		color: var(--sw-breadcrumb-separator-color, var(--sw-text-muted));
		padding: 0 0.375rem;
		user-select: none;
	}

	.sw-breadcrumbs__current {
		color: var(--sw-breadcrumb-active-color, var(--sw-text));
		font-weight: var(--sw-font-weight-medium);
	}
</style>
