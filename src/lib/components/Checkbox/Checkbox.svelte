<script lang="ts">
	import type { CheckboxProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';

	type $$Props = CheckboxProps & { [key: string]: unknown };

	export let checked = false;
	export let indeterminate = false;
	export let label: CheckboxProps['label'] = undefined;
	export let id: CheckboxProps['id'] = undefined;
	export let name: CheckboxProps['name'] = undefined;
	export let value: CheckboxProps['value'] = undefined;
	export let disabled = false;
	export let error: CheckboxProps['error'] = undefined;
	export let helperText: CheckboxProps['helperText'] = undefined;
	export let size: NonNullable<CheckboxProps['size']> = 'md';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ change: boolean }>();
	const _uid = Math.random().toString(36).slice(2, 8);
	$: inputId = id ?? `sw-cb-${_uid}`;

	$: classes = cn(
		'sw-checkbox',
		`sw-checkbox--${size}`,
		disabled && 'sw-checkbox--disabled',
		error && 'sw-checkbox--error',
		className
	);

	let el: HTMLInputElement;
	$: if (el) el.indeterminate = indeterminate;
</script>

<div class={classes} {style}>
	<label class="sw-checkbox__label" for={inputId}>
		<input
			bind:this={el}
			class="sw-checkbox__input"
			type="checkbox"
			id={inputId}
			bind:checked
			{name}
			{value}
			{disabled}
			on:change={() => dispatch('change', checked)}
			on:change
			{...$$restProps}
		/>
		<span class="sw-checkbox__box" aria-hidden="true">
			{#if indeterminate}
				<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2">
					<line x1="2" y1="6" x2="10" y2="6"/>
				</svg>
			{:else if checked}
				<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2">
					<polyline points="2,6 5,9 10,3"/>
				</svg>
			{/if}
		</span>
		{#if label}<span class="sw-checkbox__text">{label}</span>{/if}
		<slot />
	</label>

	{#if error}
		<p class="sw-checkbox__error" role="alert">{error}</p>
	{:else if helperText}
		<p class="sw-checkbox__helper">{helperText}</p>
	{/if}
</div>

<style>
	.sw-checkbox { display: inline-flex; flex-direction: column; gap: 0.25rem; }
	.sw-checkbox--disabled { opacity: 0.55; cursor: not-allowed; }

	.sw-checkbox__label {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		cursor: pointer;
		user-select: none;
		font-size: var(--sw-input-font-size, var(--sw-font-size-md));
		color: var(--sw-text);
	}
	.sw-checkbox--disabled .sw-checkbox__label { cursor: not-allowed; }

	.sw-checkbox__input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		pointer-events: none;
	}

	.sw-checkbox__box {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--sw-input-check-size, 1rem);
		height: var(--sw-input-check-size, 1rem);
		border: 1.5px solid var(--sw-input-border, var(--sw-border));
		border-radius: var(--sw-radius-sm);
		background: var(--sw-input-bg, var(--sw-bg));
		transition: background var(--sw-transition), border-color var(--sw-transition), box-shadow var(--sw-transition);
		color: white;
	}
	.sw-checkbox__box svg { width: 75%; height: 75%; }

	.sw-checkbox__input:checked ~ .sw-checkbox__box,
	.sw-checkbox__input:indeterminate ~ .sw-checkbox__box {
		background: var(--sw-input-check-color, var(--sw-primary));
		border-color: var(--sw-input-check-color, var(--sw-primary));
	}
	.sw-checkbox__input:focus-visible ~ .sw-checkbox__box {
		box-shadow: 0 0 0 3px var(--sw-ring);
	}
	.sw-checkbox--error .sw-checkbox__box { border-color: var(--sw-danger); }

	.sw-checkbox--sm .sw-checkbox__box { width: 0.875rem; height: 0.875rem; }
	.sw-checkbox--lg .sw-checkbox__box { width: 1.25rem;  height: 1.25rem; }
	.sw-checkbox--sm .sw-checkbox__label { font-size: var(--sw-font-size-sm); }
	.sw-checkbox--lg .sw-checkbox__label { font-size: var(--sw-font-size-lg); }

	.sw-checkbox__text { line-height: 1.4; }
	.sw-checkbox__error  { font-size: 0.8125rem; color: var(--sw-danger); margin: 0; }
	.sw-checkbox__helper { font-size: 0.8125rem; color: var(--sw-text-muted); margin: 0; }
</style>
