<script lang="ts">
	import type { RadioGroupProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { setContext } from 'svelte';
	import { writable } from 'svelte/store';
	import { createEventDispatcher } from 'svelte';

	type $$Props = RadioGroupProps & { [key: string]: unknown };

	export let value = '';
	export let name: string;
	export let disabled = false;
	export let size: NonNullable<RadioGroupProps['size']> = 'md';
	export let orientation: NonNullable<RadioGroupProps['orientation']> = 'vertical';
	export let label: RadioGroupProps['label'] = undefined;
	export let error: RadioGroupProps['error'] = undefined;
	export let helperText: RadioGroupProps['helperText'] = undefined;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ change: string }>();
	const groupValue = writable(value);
	$: groupValue.set(value);

	setContext('sw-radio-group', {
		name,
		value: groupValue,
		disabled,
		size,
		setValue: (v: string) => {
			groupValue.set(v);
			value = v;
			dispatch('change', v);
		}
	});

	$: classes = cn(
		'sw-radio-group',
		`sw-radio-group--${orientation}`,
		className
	);
</script>

<fieldset class={classes} {style} {...$$restProps}>
	{#if label}
		<legend class="sw-radio-group__legend">{label}</legend>
	{/if}
	<slot />
	{#if error}
		<p class="sw-radio-group__error" role="alert">{error}</p>
	{:else if helperText}
		<p class="sw-radio-group__helper">{helperText}</p>
	{/if}
</fieldset>

<style>
	.sw-radio-group {
		border: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.sw-radio-group--horizontal {
		flex-direction: row;
		flex-wrap: wrap;
		gap: 1rem;
	}
	.sw-radio-group__legend {
		font-size: var(--sw-input-label-size, 0.875rem);
		font-weight: var(--sw-input-label-weight, var(--sw-font-weight-medium));
		color: var(--sw-text);
		margin-bottom: 0.25rem;
		padding: 0;
	}
	.sw-radio-group__error  { font-size: 0.8125rem; color: var(--sw-danger); margin: 0; }
	.sw-radio-group__helper { font-size: 0.8125rem; color: var(--sw-text-muted); margin: 0; }
</style>
