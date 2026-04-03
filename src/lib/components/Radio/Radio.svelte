<script lang="ts">
	import type { RadioProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import { getContext } from 'svelte';

	type $$Props = RadioProps & { [key: string]: unknown };

	export let value: string;
	export let label: RadioProps['label'] = undefined;
	export let disabled = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const ctx = getContext<any>('sw-radio-group');
	$: groupName     = ctx?.name ?? 'radio-group';
	$: groupValue    = ctx?.value;
	$: groupDisabled = ctx?.disabled ?? false;
	$: groupSize     = ctx?.size ?? 'md';
	$: isDisabled = disabled || groupDisabled;

	$: classes = cn(
		'sw-radio',
		`sw-radio--${groupSize}`,
		isDisabled && 'sw-radio--disabled',
		className
	);
</script>

<label class={classes} {style}>
	<input
		class="sw-radio__input"
		type="radio"
		name={groupName}
		{value}
		disabled={isDisabled}
		checked={$groupValue === value}
		on:change={() => ctx?.setValue(value)}
		on:change
		{...$$restProps}
	/>
	<span class="sw-radio__dot" aria-hidden="true"></span>
	{#if label}<span class="sw-radio__text">{label}</span>{/if}
	<slot />
</label>

<style>
	.sw-radio {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		cursor: pointer;
		user-select: none;
		font-size: var(--sw-input-font-size, var(--sw-font-size-md));
		color: var(--sw-text);
	}
	.sw-radio--disabled { opacity: 0.55; cursor: not-allowed; }

	.sw-radio__input {
		position: absolute;
		opacity: 0;
		width: 0;
		height: 0;
		pointer-events: none;
	}

	.sw-radio__dot {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: var(--sw-input-check-size, 1rem);
		height: var(--sw-input-check-size, 1rem);
		border-radius: 9999px;
		border: 1.5px solid var(--sw-input-border, var(--sw-border));
		background: var(--sw-input-bg, var(--sw-bg));
		transition: border-color var(--sw-transition), box-shadow var(--sw-transition);
	}
	.sw-radio__dot::after {
		content: '';
		width: 0.375rem;
		height: 0.375rem;
		border-radius: 9999px;
		background: var(--sw-input-check-color, var(--sw-primary));
		opacity: 0;
		transform: scale(0);
		transition: opacity var(--sw-transition), transform var(--sw-transition);
	}

	.sw-radio__input:checked ~ .sw-radio__dot {
		border-color: var(--sw-input-check-color, var(--sw-primary));
	}
	.sw-radio__input:checked ~ .sw-radio__dot::after {
		opacity: 1;
		transform: scale(1);
	}
	.sw-radio__input:focus-visible ~ .sw-radio__dot {
		box-shadow: 0 0 0 3px var(--sw-ring);
	}

	.sw-radio--sm .sw-radio__dot { width: 0.875rem; height: 0.875rem; }
	.sw-radio--lg .sw-radio__dot { width: 1.25rem;  height: 1.25rem; }
	.sw-radio--sm { font-size: var(--sw-font-size-sm); }
	.sw-radio--lg { font-size: var(--sw-font-size-lg); }
</style>
