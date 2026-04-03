<script lang="ts">
	import type { TextareaProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { BROWSER } from 'esm-env';

	type $$Props = TextareaProps & { [key: string]: unknown };

	export let value: TextareaProps['value'] = '';
	export let label: TextareaProps['label'] = undefined;
	export let id: TextareaProps['id'] = undefined;
	export let name: TextareaProps['name'] = undefined;
	export let placeholder: TextareaProps['placeholder'] = undefined;
	export let error: TextareaProps['error'] = undefined;
	export let helperText: TextareaProps['helperText'] = undefined;
	export let disabled = false;
	export let readonly = false;
	export let required = false;
	export let rows = 4;
	export let autoResize = false;
	export let size: NonNullable<TextareaProps['size']> = 'md';
	export let fullWidth = true;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const _uid = Math.random().toString(36).slice(2, 8);
	$: inputId = id ?? `sw-textarea-${_uid}`;
	$: errorId  = `${inputId}-err`;
	$: helperId = `${inputId}-help`;
	$: ariaDescBy = error ? errorId : helperText ? helperId : undefined;

	$: wrapClasses = cn('sw-textarea-wrapper', fullWidth && 'sw-textarea-wrapper--full', className);
	$: fieldClasses = cn('sw-textarea', `sw-textarea--${size}`, error && 'sw-textarea--error');

	let el: HTMLTextAreaElement;
	function handleInput() {
		if (autoResize && BROWSER && el) {
			el.style.height = 'auto';
			el.style.height = `${el.scrollHeight}px`;
		}
	}
</script>

<div class={wrapClasses} {style}>
	{#if label}
		<label class="sw-textarea__label" for={inputId}>
			{label}
			{#if required}<span class="sw-textarea__req" aria-hidden="true">*</span>{/if}
		</label>
	{/if}

	<textarea
		bind:this={el}
		class={fieldClasses}
		id={inputId}
		bind:value
		{placeholder}
		{disabled}
		{required}
		{name}
		{rows}
		readonly={readonly}
		aria-invalid={error ? 'true' : undefined}
		aria-describedby={ariaDescBy}
		on:input={handleInput}
		on:input
		on:change
		on:focus
		on:blur
		{...$$restProps}
	></textarea>

	{#if error}
		<p class="sw-textarea__error" id={errorId} role="alert">{error}</p>
	{:else if helperText}
		<p class="sw-textarea__helper" id={helperId}>{helperText}</p>
	{/if}
</div>

<style>
	.sw-textarea-wrapper {
		display: flex;
		flex-direction: column;
		gap: var(--sw-spacing-xs);
	}
	.sw-textarea-wrapper--full { width: 100%; }

	.sw-textarea__label {
		font-size: var(--sw-input-label-size, 0.875rem);
		font-weight: var(--sw-input-label-weight, var(--sw-font-weight-medium));
		color: var(--sw-text);
	}
	.sw-textarea__req { color: var(--sw-danger); margin-left: 0.2em; }

	.sw-textarea {
		width: 100%;
		background: var(--sw-input-bg, var(--sw-bg));
		border: 1px solid var(--sw-input-border, var(--sw-border));
		border-radius: var(--sw-input-radius, var(--sw-radius));
		color: var(--sw-text);
		font-size: var(--sw-input-font-size, var(--sw-font-size-md));
		font-family: inherit;
		padding: var(--sw-input-py, 0.5rem) var(--sw-input-px, 0.75rem);
		outline: none;
		resize: vertical;
		transition: border-color var(--sw-transition), box-shadow var(--sw-transition);
		line-height: 1.6;
		-webkit-appearance: none;
		appearance: none;
	}

	.sw-textarea--sm { font-size: var(--sw-font-size-sm); padding: 0.375rem 0.625rem; }
	.sw-textarea--lg { font-size: var(--sw-font-size-lg); padding: 0.625rem 1rem; }

	.sw-textarea::placeholder { color: var(--sw-input-placeholder, var(--sw-text-muted)); }

	.sw-textarea:focus {
		border-color: var(--sw-input-border-focus, var(--sw-primary));
		box-shadow: 0 0 0 3px var(--sw-ring);
	}
	.sw-textarea:disabled {
		opacity: 0.55;
		cursor: not-allowed;
		background: var(--sw-secondary);
	}
	.sw-textarea--error { border-color: var(--sw-danger); }
	.sw-textarea--error:focus {
		box-shadow: 0 0 0 3px color-mix(in oklch, var(--sw-danger) 20%, transparent);
	}

	.sw-textarea__error  { font-size: 0.8125rem; color: var(--sw-danger); margin: 0; }
	.sw-textarea__helper { font-size: 0.8125rem; color: var(--sw-text-muted); margin: 0; }
</style>
