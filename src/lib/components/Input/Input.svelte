<script lang="ts">
	import type { InputProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import WeaveIcon from '$lib/icons/WeaveIcon.svelte';

	type $$Props = InputProps & { [key: string]: unknown };

	export let value: InputProps['value'] = '';
	export let type: NonNullable<InputProps['type']> = 'text';
	export let label: InputProps['label'] = undefined;
	export let id: InputProps['id'] = undefined;
	export let name: InputProps['name'] = undefined;
	export let placeholder: InputProps['placeholder'] = undefined;
	export let error: InputProps['error'] = undefined;
	export let helperText: InputProps['helperText'] = undefined;
	export let disabled = false;
	export let readonly = false;
	export let required = false;
	export let size: NonNullable<InputProps['size']> = 'md';
	export let fullWidth = true;
	export let iconLeft: InputProps['iconLeft'] = undefined;
	export let iconRight: InputProps['iconRight'] = undefined;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	// Simple unique ID derived at module eval (SSR-safe — labels just wrap inputs in SSR anyway)
	const _uid = Math.random().toString(36).slice(2, 8);
	$: inputId = id ?? `sw-input-${_uid}`;
	$: errorId  = `${inputId}-err`;
	$: helperId = `${inputId}-help`;
	$: ariaDescBy = error ? errorId : helperText ? helperId : undefined;

	$: wrapClasses = cn('sw-input-wrapper', fullWidth && 'sw-input-wrapper--full', className);
	$: fieldClasses = cn(
		'sw-input',
		`sw-input--${size}`,
		error         && 'sw-input--error',
		iconLeft      && 'sw-input--has-icon-l',
		iconRight     && 'sw-input--has-icon-r'
	);

	function handleInput(e: Event) {
		value = (e.currentTarget as HTMLInputElement).value;
	}
</script>

<div class={wrapClasses} {style}>
	{#if label}
		<label class="sw-input__label" for={inputId}>
			{label}
			{#if required}<span class="sw-input__req" aria-hidden="true">*</span>{/if}
		</label>
	{/if}

	<div class="sw-input__field-wrap">
		{#if iconLeft !== undefined}
			<span class="sw-input__icon sw-input__icon--l" aria-hidden="true">
				<WeaveIcon icon={iconLeft} />
			</span>
		{/if}

		<input
			class={fieldClasses}
			id={inputId}
			type={type}
			value={value}
			on:input={handleInput}
			on:change={handleInput}
			{placeholder}
			{disabled}
			{required}
			{name}
			readonly={readonly}
			aria-invalid={error ? 'true' : undefined}
			aria-describedby={ariaDescBy}
			on:input
			on:change
			on:focus
			on:blur
			on:keydown
			on:keyup
			{...$$restProps}
		/>

		{#if iconRight !== undefined}
			<span class="sw-input__icon sw-input__icon--r" aria-hidden="true">
				<WeaveIcon icon={iconRight} />
			</span>
		{/if}
	</div>

	{#if error}
		<p class="sw-input__error" id={errorId} role="alert">{error}</p>
	{:else if helperText}
		<p class="sw-input__helper" id={helperId}>{helperText}</p>
	{/if}
</div>

<style>
	.sw-input-wrapper {
		display: flex;
		flex-direction: column;
		gap: var(--sw-spacing-xs);
	}
	.sw-input-wrapper--full { width: 100%; }

	.sw-input__label {
		font-size: var(--sw-input-label-size, 0.875rem);
		font-weight: var(--sw-input-label-weight, var(--sw-font-weight-medium));
		color: var(--sw-text);
	}
	.sw-input__req { color: var(--sw-danger); margin-left: 0.2em; }

	.sw-input__field-wrap { position: relative; display: flex; align-items: center; }

	.sw-input {
		width: 100%;
		background: var(--sw-input-bg, var(--sw-bg));
		border: 1px solid var(--sw-input-border, var(--sw-border));
		border-radius: var(--sw-input-radius, var(--sw-radius));
		color: var(--sw-text);
		font-size: var(--sw-input-font-size, var(--sw-font-size-md));
		font-family: inherit;
		padding: var(--sw-input-py, 0.5rem) var(--sw-input-px, 0.75rem);
		outline: none;
		transition: border-color var(--sw-transition), box-shadow var(--sw-transition);
		-webkit-appearance: none;
		appearance: none;
	}

	.sw-input--sm { font-size: var(--sw-font-size-sm); padding: 0.375rem 0.625rem; }
	.sw-input--lg { font-size: var(--sw-font-size-lg); padding: 0.625rem 1rem; }

	.sw-input::placeholder { color: var(--sw-input-placeholder, var(--sw-text-muted)); }

	.sw-input:focus {
		border-color: var(--sw-input-border-focus, var(--sw-primary));
		box-shadow: 0 0 0 3px var(--sw-ring);
	}
	.sw-input:disabled {
		opacity: 0.55;
		cursor: not-allowed;
		background: var(--sw-secondary);
	}
	.sw-input--error { border-color: var(--sw-input-error, var(--sw-danger)); }
	.sw-input--error:focus {
		box-shadow: 0 0 0 3px color-mix(in oklch, var(--sw-danger) 20%, transparent);
	}
	.sw-input--has-icon-l { padding-left: 2.25rem; }
	.sw-input--has-icon-r { padding-right: 2.25rem; }

	.sw-input__icon {
		position: absolute;
		display: flex;
		align-items: center;
		color: var(--sw-text-muted);
		pointer-events: none;
		font-size: 1rem;
		--sw-icon-size: 1rem;
	}
	.sw-input__icon--l { left: 0.625rem; }
	.sw-input__icon--r { right: 0.625rem; }

	.sw-input__error  { font-size: var(--sw-input-helper-size, 0.8125rem); color: var(--sw-danger); margin: 0; }
	.sw-input__helper { font-size: var(--sw-input-helper-size, 0.8125rem); color: var(--sw-text-muted); margin: 0; }
</style>
