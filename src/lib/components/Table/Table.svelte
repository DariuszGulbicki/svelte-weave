<script lang="ts">
	import type { TableProps, TableColumn } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';

	type $$Props = TableProps & { [key: string]: unknown };

	export let columns: TableColumn[] = [];
	export let rows: Record<string, unknown>[] = [];
	export let sortKey: TableProps['sortKey'] = undefined;
	export let sortDir: NonNullable<TableProps['sortDir']> = 'asc';
	export let striped = false;
	export let hoverable = true;
	export let bordered = false;
	export let compact = false;
	export let stickyHeader = false;
	export let style: string | undefined = undefined;
	export let caption: TableProps['caption'] = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ sort: { key: string; dir: 'asc' | 'desc' } }>();

	$: wrapClasses = cn('sw-table-wrap', className);
	$: tableClasses = cn(
		'sw-table',
		striped     && 'sw-table--striped',
		hoverable   && 'sw-table--hoverable',
		bordered    && 'sw-table--bordered',
		compact     && 'sw-table--compact',
		stickyHeader && 'sw-table--sticky'
	);

	function handleSort(col: TableColumn) {
		if (!col.sortable) return;
		if (sortKey === col.key) {
			sortDir = sortDir === 'asc' ? 'desc' : 'asc';
		} else {
			sortKey = col.key;
			sortDir = 'asc';
		}
		dispatch('sort', { key: sortKey, dir: sortDir });
	}
</script>

<div class={wrapClasses} {style}>
	<table class={tableClasses} {...$$restProps}>
		{#if caption}
			<caption class="sw-table__caption">{caption}</caption>
		{/if}

		<thead class="sw-table__head">
			<tr>
				{#each columns as col}
					<th
						class="sw-table__th"
						class:sw-table__th--sortable={col.sortable}
						class:sw-table__th--sorted={sortKey === col.key}
						style={col.align ? `text-align:${col.align}` : undefined}
						aria-sort={sortKey === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined}
						on:click={() => handleSort(col)}
						scope="col"
					>
						<span class="sw-table__th-inner">
							{col.label}
							{#if col.sortable}
								<svg class="sw-table__sort-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
									{#if sortKey === col.key && sortDir === 'asc'}
										<path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7" />
									{:else if sortKey === col.key && sortDir === 'desc'}
										<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
									{:else}
										<path stroke-linecap="round" stroke-linejoin="round" d="M8 9l4-4 4 4M16 15l-4 4-4-4" />
									{/if}
								</svg>
							{/if}
						</span>
					</th>
				{/each}
			</tr>
		</thead>

		<tbody class="sw-table__body">
			{#each rows as row, ri}
				<tr class="sw-table__row" class:sw-table__row--even={ri % 2 === 1}>
					{#each columns as col}
						<td
							class="sw-table__td"
							style={col.align ? `text-align:${col.align}` : undefined}
						>
							{#if $$slots.cell}
								<slot name="cell" {col} {row} value={row[col.key]} index={ri} />
							{:else}
								{row[col.key] ?? ''}
							{/if}
						</td>
					{/each}
				</tr>
			{/each}

			{#if rows.length === 0}
				<tr>
					<td class="sw-table__empty" colspan={columns.length}>
						<slot name="empty">No data</slot>
					</td>
				</tr>
			{/if}
		</tbody>
	</table>
</div>

<style>
	.sw-table-wrap {
		width: 100%;
		overflow-x: auto;
		border-radius: var(--sw-radius-lg);
		border: 1px solid var(--sw-table-border, var(--sw-border));
	}

	.sw-table {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--sw-font-size-sm);
		color: var(--sw-text);
	}

	.sw-table__caption {
		caption-side: bottom;
		font-size: var(--sw-font-size-sm);
		color: var(--sw-text-muted);
		padding: var(--sw-spacing-sm);
		text-align: left;
	}

	.sw-table__th {
		background: var(--sw-table-header-bg, var(--sw-secondary));
		font-weight: var(--sw-font-weight-semibold);
		color: var(--sw-text);
		text-align: left;
		padding: var(--sw-table-cell-py, var(--sw-spacing-sm)) var(--sw-table-cell-px, var(--sw-spacing-md));
		border-bottom: 1px solid var(--sw-table-border, var(--sw-border));
		white-space: nowrap;
		user-select: none;
	}
	.sw-table__th--sortable { cursor: pointer; }
	.sw-table__th--sorted   { color: var(--sw-primary); }

	.sw-table__th-inner {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
	}

	.sw-table__sort-icon {
		width: 0.875rem;
		height: 0.875rem;
		opacity: 0.6;
	}

	.sw-table__td {
		padding: var(--sw-table-cell-py, var(--sw-spacing-sm)) var(--sw-table-cell-px, var(--sw-spacing-md));
		border-bottom: 1px solid var(--sw-table-border, var(--sw-border));
		vertical-align: middle;
	}

	.sw-table__row:last-child .sw-table__td { border-bottom: none; }

	.sw-table--hoverable .sw-table__row:hover .sw-table__td {
		background: var(--sw-table-row-hover, var(--sw-secondary));
	}
	.sw-table--striped .sw-table__row--even .sw-table__td {
		background: var(--sw-table-stripe, color-mix(in oklch, var(--sw-text) 3%, transparent));
	}
	.sw-table--bordered .sw-table__td,
	.sw-table--bordered .sw-table__th {
		border: 1px solid var(--sw-table-border, var(--sw-border));
	}
	.sw-table--compact .sw-table__td,
	.sw-table--compact .sw-table__th {
		padding: 0.25rem var(--sw-spacing-sm);
	}

	.sw-table--sticky .sw-table__th {
		position: sticky;
		top: 0;
		z-index: 1;
	}

	.sw-table__empty {
		padding: var(--sw-spacing-xl);
		text-align: center;
		color: var(--sw-text-muted);
	}
</style>
