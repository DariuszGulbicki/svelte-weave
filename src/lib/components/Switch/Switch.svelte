<script lang="ts">
	import type { SwitchProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { createEventDispatcher } from 'svelte';

	type $$Props = SwitchProps & { [key: string]: unknown };

	export let checked = false;
	export let label: SwitchProps['label'] = undefined;
	export let id: SwitchProps['id'] = undefined;
	export let name: SwitchProps['name'] = undefined;
	export let disabled = false;
	export let size: NonNullable<SwitchProps['size']> = 'md';
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	const dispatch = createEventDispatcher<{ change: boolean }>();
	const _uid = Math.random().toString(36).slice(2, 8);
	$: inputId = id ?? `sw-switch-${_uid}`;

	$: classes = cn(
		'sw-switch',
		`sw-switch--${size}`,
		disabled && 'sw-switch--disabled',
		className
	);
</script>

<label class={classes} for={inputId} {style}>
	<input
		class="sw-switch__input"
		type="checkbox"
		id={inputId}
		{name}
		bind:checked
		{disabled}
		role="switch"
		aria-checked={checked}
		on:change={() => dispatch('change', checked)}
		on:change
		{...$$restProps}
	/>
	<span class="sw-switch__track" aria-hidden="true">
		<span class="sw-switch__thumb"></span>
	</span>
	{#if label}<span class="sw-switch__label">{label}</span>{/if}
	<slot />
</label>

<style>
	.sw-switch {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		cursor: pointer;
		user-select: none;
		font-size: var(--sw-input-font-size, var(--sw-font-size-md));
		color: var(--sw-text);
	}
	.sw-switch--disabled { opacity: 0.55; cursor: not-allowed; }

	.sw-switch__input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		pointer-events: none;
	}

	.sw-switch__track {
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
		width: var(--sw-switch-width, 2.5rem);
		height: var(--sw-switch-height, 1.25rem);
		border-radius: 9999px;
		background: var(--sw-switch-bg-off, var(--sw-border));
		transition: background var(--sw-transition);
		padding: 0.125rem;
	}

	.sw-switch__thumb {
		width: calc(var(--sw-switch-height, 1.25rem) - 0.25rem);
		height: calc(var(--sw-switch-height, 1.25rem) - 0.25rem);
		border-radius: 9999px;
		background: var(--sw-switch-thumb, #fff);
		box-shadow: var(--sw-switch-shadow, var(--sw-shadow-sm));
		transition: transform var(--sw-transition);
	}

	.sw-switch__input:checked ~ .sw-switch__track {
		background: var(--sw-switch-bg-on, var(--sw-primary));
	}
	.sw-switch__input:checked ~ .sw-switch__track .sw-switch__thumb {
		transform: translateX(calc(var(--sw-switch-width, 2.5rem) - var(--sw-switch-height, 1.25rem)));
	}
	.sw-switch__input:focus-visible ~ .sw-switch__track {
		box-shadow: 0 0 0 3px var(--sw-ring);
	}

	.sw-switch--sm .sw-switch__track {
		--sw-switch-width: 1.875rem;
		--sw-switch-height: 1rem;
	}
	.sw-switch--lg .sw-switch__track {
		--sw-switch-width: 3rem;
		--sw-switch-height: 1.5rem;
	}
	.sw-switch--sm { font-size: var(--sw-font-size-sm); }
	.sw-switch--lg { font-size: var(--sw-font-size-lg); }
</style>
