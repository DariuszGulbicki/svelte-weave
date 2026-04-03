<script lang="ts">
	import type { SelectProps, SelectOption } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { clickOutside } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';

	type $$Props = SelectProps & { [key: string]: unknown };

	export let value = '';
	export let options: SelectOption[] = [];
	export let label: SelectProps['label'] = undefined;
	export let id: SelectProps['id'] = undefined;
	export let name: SelectProps['name'] = undefined;
	export let placeholder = 'Select…';
	export let disabled = false;
	export let required = false;
	export let error: SelectProps['error'] = undefined;
	export let helperText: SelectProps['helperText'] = undefined;
	export let size: NonNullable<SelectProps['size']> = 'md';
	export let fullWidth = true;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ change: string }>();
	const _uid = Math.random().toString(36).slice(2, 8);
	$: inputId = id ?? `sw-select-${_uid}`;

	let open = false;
	let focusedIndex = -1;

	$: selected = options.find((o) => o.value === value);
	$: wrapClasses = cn('sw-select-wrap', fullWidth && 'sw-select-wrap--full', className);
	$: triggerClasses = cn(
		'sw-select',
		`sw-select--${size}`,
		open && 'sw-select--open',
		error && 'sw-select--error',
		disabled && 'sw-select--disabled'
	);

	function pick(opt: SelectOption) {
		if (opt.disabled) return;
		value = opt.value;
		dispatch('change', value);
		open = false;
		focusedIndex = -1;
	}

	function toggle() {
		if (disabled) return;
		open = !open;
		if (open) focusedIndex = options.findIndex((o) => o.value === value);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (!open) {
			if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
				e.preventDefault();
				toggle();
			}
			return;
		}
		switch (e.key) {
			case 'Escape':
				open = false;
				break;
			case 'ArrowDown':
				e.preventDefault();
				focusedIndex = Math.min(focusedIndex + 1, options.length - 1);
				break;
			case 'ArrowUp':
				e.preventDefault();
				focusedIndex = Math.max(focusedIndex - 1, 0);
				break;
			case 'Enter':
			case ' ':
				e.preventDefault();
				if (focusedIndex >= 0) pick(options[focusedIndex]);
				break;
			case 'Tab':
				open = false;
				break;
		}
	}
</script>

<div class={wrapClasses} {style} use:clickOutside={() => (open = false)}>
	{#if label}
		<label class="sw-select__label" for={inputId}>
			{label}
			{#if required}<span class="sw-select__req" aria-hidden="true">*</span>{/if}
		</label>
	{/if}

	<div class="sw-select__field-wrap">
		<!-- Hidden native input for form submission -->
		{#if name}
			<input type="hidden" {name} {value} />
		{/if}

		<button
			type="button"
			id={inputId}
			class={triggerClasses}
			{disabled}
			aria-haspopup="listbox"
			aria-expanded={open}
			on:click={toggle}
			on:keydown={handleKeydown}
		>
			<span class="sw-select__val" class:sw-select__val--placeholder={!selected}>
				{selected ? selected.label : placeholder}
			</span>
			<svg class="sw-select__chevron" class:sw-select__chevron--up={open} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
			</svg>
		</button>

		{#if open}
			<ul class="sw-select__dropdown" role="listbox" aria-label={label ?? 'Options'}>
				{#each options as opt, i}
					<li
						class="sw-select__option"
						class:sw-select__option--selected={opt.value === value}
						class:sw-select__option--focused={i === focusedIndex}
						class:sw-select__option--disabled={opt.disabled}
						role="option"
						aria-selected={opt.value === value}
						aria-disabled={opt.disabled ?? false}
						on:click={() => pick(opt)}
						on:mouseenter={() => (focusedIndex = i)}
						on:keydown
					>
						<span class="sw-select__option-check" aria-hidden="true">
							{#if opt.value === value}
								<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2">
									<polyline points="2,6 5,9 10,3" />
								</svg>
							{/if}
						</span>
						{opt.label}
					</li>
				{/each}
			</ul>
		{/if}
	</div>

	{#if error}
		<p class="sw-select__error" role="alert">{error}</p>
	{:else if helperText}
		<p class="sw-select__helper">{helperText}</p>
	{/if}
</div>

<style>
	.sw-select-wrap { display: flex; flex-direction: column; gap: var(--sw-spacing-xs); position: relative; }
	.sw-select-wrap--full { width: 100%; }

	.sw-select__label {
		font-size: var(--sw-input-label-size, 0.875rem);
		font-weight: var(--sw-input-label-weight, var(--sw-font-weight-medium));
		color: var(--sw-text);
	}
	.sw-select__req { color: var(--sw-danger); margin-left: 0.2em; }

	.sw-select__field-wrap { position: relative; }

	.sw-select {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		background: var(--sw-input-bg, var(--sw-bg));
		border: 1px solid var(--sw-input-border, var(--sw-border));
		border-radius: var(--sw-input-radius, var(--sw-radius));
		color: var(--sw-text);
		font-size: var(--sw-input-font-size, var(--sw-font-size-md));
		font-family: inherit;
		padding: var(--sw-input-py, 0.5rem) var(--sw-input-px, 0.75rem);
		cursor: pointer;
		text-align: left;
		outline: none;
		transition: border-color var(--sw-transition), box-shadow var(--sw-transition);
	}
	.sw-select--sm { font-size: var(--sw-font-size-sm); padding: 0.375rem 0.625rem; }
	.sw-select--lg { font-size: var(--sw-font-size-lg); padding: 0.625rem 1rem; }

	.sw-select:hover:not(.sw-select--disabled) { border-color: var(--sw-input-border-focus, var(--sw-primary)); }
	.sw-select--open, .sw-select:focus {
		border-color: var(--sw-input-border-focus, var(--sw-primary));
		box-shadow: 0 0 0 3px var(--sw-ring);
	}
	.sw-select--error            { border-color: var(--sw-danger); }
	.sw-select--disabled         { opacity: 0.55; cursor: not-allowed; background: var(--sw-secondary); }

	.sw-select__val--placeholder { color: var(--sw-input-placeholder, var(--sw-text-muted)); }

	.sw-select__chevron {
		width: 1rem;
		height: 1rem;
		flex-shrink: 0;
		color: var(--sw-text-muted);
		transition: transform var(--sw-transition);
	}
	.sw-select__chevron--up { transform: rotate(180deg); }

	.sw-select__dropdown {
		position: absolute;
		top: calc(100% + 0.375rem);
		left: 0;
		right: 0;
		background: var(--sw-menu-bg, var(--sw-bg));
		border: 1px solid var(--sw-menu-border, var(--sw-border));
		border-radius: var(--sw-menu-radius, var(--sw-radius));
		box-shadow: var(--sw-menu-shadow, var(--sw-shadow-lg));
		list-style: none;
		margin: 0;
		padding: 0.375rem 0;
		z-index: 200;
		max-height: 16rem;
		overflow-y: auto;
	}

	.sw-select__option {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.4375rem 0.75rem;
		cursor: pointer;
		font-size: inherit;
		color: var(--sw-text);
		transition: background var(--sw-transition);
	}
	.sw-select__option:hover,
	.sw-select__option--focused { background: var(--sw-menu-item-hover, var(--sw-secondary)); }
	.sw-select__option--selected { font-weight: var(--sw-font-weight-medium); }
	.sw-select__option--disabled { opacity: 0.45; cursor: not-allowed; }

	.sw-select__option-check {
		width: 0.875rem;
		height: 0.875rem;
		flex-shrink: 0;
		color: var(--sw-primary);
	}
	.sw-select__option-check svg { width: 100%; height: 100%; }

	.sw-select__error  { font-size: 0.8125rem; color: var(--sw-danger); margin: 0; }
	.sw-select__helper { font-size: 0.8125rem; color: var(--sw-text-muted); margin: 0; }
</style>
