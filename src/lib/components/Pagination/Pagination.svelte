<script lang="ts">
	import type { PaginationProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';

	type $$Props = PaginationProps & { [key: string]: unknown };

	export let page = 1;
	export let total: number;
	export let perPage = 10;
	export let siblings = 1;
	export let showEdges = true;
	export let size: NonNullable<PaginationProps['size']> = 'md';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ change: number }>();

	$: totalPages = Math.max(1, Math.ceil(total / perPage));

	/** Build the array of page numbers (with `null` for ellipsis). */
	$: pages = (() => {
		if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
		const result: (number | null)[] = [];
		const leftSibling  = Math.max(2, page - siblings);
		const rightSibling = Math.min(totalPages - 1, page + siblings);

		result.push(1);
		if (leftSibling > 2) result.push(null);
		for (let i = leftSibling; i <= rightSibling; i++) result.push(i);
		if (rightSibling < totalPages - 1) result.push(null);
		result.push(totalPages);
		return result;
	})();

	function go(p: number) {
		if (p < 1 || p > totalPages || p === page) return;
		page = p;
		dispatch('change', page);
	}

	$: classes = cn('sw-pagination', `sw-pagination--${size}`, className);
</script>

<nav class={classes} {style} aria-label="Pagination" {...$$restProps}>
	<!-- Previous -->
	<button
		class="sw-pagination__btn sw-pagination__btn--prev"
		type="button"
		aria-label="Previous page"
		disabled={page <= 1}
		on:click={() => go(page - 1)}
	>
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
			<path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6" />
		</svg>
	</button>

	<!-- Page numbers -->
	{#if showEdges}
		{#each pages as p}
			{#if p === null}
				<span class="sw-pagination__ellipsis" aria-hidden="true">…</span>
			{:else}
				<button
					class="sw-pagination__btn"
					class:sw-pagination__btn--active={p === page}
					type="button"
					aria-label={`Page ${p}`}
					aria-current={p === page ? 'page' : undefined}
					on:click={() => go(p)}
				>{p}</button>
			{/if}
		{/each}
	{/if}

	<!-- Next -->
	<button
		class="sw-pagination__btn sw-pagination__btn--next"
		type="button"
		aria-label="Next page"
		disabled={page >= totalPages}
		on:click={() => go(page + 1)}
	>
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
			<path stroke-linecap="round" stroke-linejoin="round" d="M9 18l6-6-6-6" />
		</svg>
	</button>
</nav>

<style>
	.sw-pagination {
		display: inline-flex;
		align-items: center;
		gap: var(--sw-pagination-gap, 0.25rem);
	}

	.sw-pagination__btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: var(--sw-pagination-size, 2rem);
		height: var(--sw-pagination-size, 2rem);
		padding: 0 0.375rem;
		border-radius: var(--sw-pagination-radius, var(--sw-radius));
		border: 1px solid var(--sw-pagination-border, var(--sw-border));
		background: transparent;
		color: var(--sw-pagination-color, var(--sw-text));
		font-family: inherit;
		font-size: var(--sw-font-size-sm);
		font-weight: var(--sw-font-weight-medium);
		cursor: pointer;
		transition: background var(--sw-transition), color var(--sw-transition), border-color var(--sw-transition);
	}
	.sw-pagination__btn:hover:not(:disabled):not(.sw-pagination__btn--active) {
		background: var(--sw-pagination-hover-bg, var(--sw-secondary));
	}
	.sw-pagination__btn--active {
		background: var(--sw-pagination-active-bg, var(--sw-primary));
		color: var(--sw-pagination-active-color, var(--sw-primary-foreground));
		border-color: var(--sw-pagination-active-bg, var(--sw-primary));
	}
	.sw-pagination__btn:disabled { opacity: 0.4; cursor: not-allowed; }
	.sw-pagination__btn svg { width: 1rem; height: 1rem; }

	/* Size variants */
	.sw-pagination--sm { --sw-pagination-size: 1.625rem; font-size: 0.75rem; }
	.sw-pagination--lg { --sw-pagination-size: 2.5rem; font-size: 1rem; }

	.sw-pagination__ellipsis {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: var(--sw-pagination-size, 2rem);
		height: var(--sw-pagination-size, 2rem);
		color: var(--sw-text-muted);
		font-size: var(--sw-font-size-sm);
		user-select: none;
	}
</style>
