<script lang="ts">
	import type { ButtonProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';
	import WeaveIcon from '$lib/icons/WeaveIcon.svelte';
	import { clickEffect as clickEffectAction } from '$lib/animations/actions.js';

	// Merge ButtonProps with arbitrary HTML attributes so consumers can pass
	// aria-*, data-*, event handlers, etc. directly to the rendered element.
	type $$Props = ButtonProps & { [key: string]: unknown };

	export let variant: NonNullable<ButtonProps['variant']> = 'primary';
	export let size: NonNullable<ButtonProps['size']> = 'md';
	export let disabled = false;
	export let loading = false;
	export let type: NonNullable<ButtonProps['type']> = 'button';
	export let href: ButtonProps['href'] = undefined;
	export let target: ButtonProps['target'] = undefined;
	export let style: string | undefined = undefined;
	export let fullWidth = false;
	export let square = false;
	export let rounded = false;
	export let shadow = false;
	export let iconLeft: ButtonProps['iconLeft'] = undefined;
	export let iconRight: ButtonProps['iconRight'] = undefined;
	export let clickEffect: ButtonProps['clickEffect'] = undefined;

	// `class` is a reserved word — use an alias so Tailwind classes from consumers
	// don't get applied twice and are cleanly extracted from $$restProps.
	let className: string | undefined = undefined;
	export { className as class };

	$: classes = cn(
		'sw-button',
		`sw-button--${variant}`,
		`sw-button--${size}`,
		fullWidth && 'sw-button--full-width',
		square && 'sw-button--square',
		rounded && 'sw-button--rounded',
		shadow && 'sw-button--shadow',
		(disabled || loading) && 'sw-button--disabled',
		loading && 'sw-button--loading',
		className
	);
</script>

<!--
  Renders as <a> when `href` is provided (supports SvelteKit client-side navigation),
  otherwise renders as <button>.

  Icon priority (left side):  spinner > icon-left slot > iconLeft prop
  Icon priority (right side): icon-right slot > iconRight prop

  Named slots:
  - icon-left  — content rendered before the label (spinner takes precedence when loading)
  - icon-right — content rendered after the label
  - (default)  — button label / children

  $$restProps forwards aria-*, data-*, on:click, etc. to the root element.
-->
{#if href}
	<a
		{href}
		{target}
		{style}
		class={classes}
		aria-disabled={disabled || loading}
		use:clickEffectAction={clickEffect}
		on:click
		on:focus
		on:blur
		on:keydown
		on:keyup
		on:mouseenter
		on:mouseleave
		{...$$restProps}
	>
		{#if loading}
			<span class="sw-button__spinner" aria-hidden="true"></span>
		{:else if $$slots['icon-left']}
			<slot name="icon-left" />
		{:else if iconLeft !== undefined}
			<WeaveIcon icon={iconLeft} class="sw-button__icon" />
		{/if}
		<slot />
		{#if $$slots['icon-right']}
			<slot name="icon-right" />
		{:else if iconRight !== undefined}
			<WeaveIcon icon={iconRight} class="sw-button__icon" />
		{/if}
	</a>
{:else}
	<button
		{type}
		{disabled}
		{style}
		class={classes}
		aria-busy={loading}
		use:clickEffectAction={clickEffect}
		on:click
		on:focus
		on:blur
		on:keydown
		on:keyup
		on:mouseenter
		on:mouseleave
		{...$$restProps}
	>
		{#if loading}
			<span class="sw-button__spinner" aria-hidden="true"></span>
		{:else if $$slots['icon-left']}
			<slot name="icon-left" />
		{:else if iconLeft !== undefined}
			<WeaveIcon icon={iconLeft} class="sw-button__icon" />
		{/if}
		<slot />
		{#if $$slots['icon-right']}
			<slot name="icon-right" />
		{:else if iconRight !== undefined}
			<WeaveIcon icon={iconRight} class="sw-button__icon" />
		{/if}
	</button>
{/if}

<style>
	/* ─── Base ────────────────────────────────────────────────────────────────
	 *
	 * Per-button CSS variables let consumers retheme a single button instance
	 * via the `style` prop without touching global --sw-* vars:
	 *
	 *   <Button style="--sw-btn-bg: #ff6b35; --sw-btn-bg-hover: #e55b2b; --sw-btn-color: #fff;">
	 *     Custom color
	 *   </Button>
	 *
	 * Available per-button tokens (all optional — variant classes supply defaults):
	 *   --sw-btn-bg            base background
	 *   --sw-btn-bg-hover      background on :hover
	 *   --sw-btn-bg-active     background on :active / pressed
	 *   --sw-btn-color         text / icon color
	 *   --sw-btn-color-hover   text color on :hover (useful for outline)
	 *   --sw-btn-border        border color
	 *   --sw-btn-border-hover  border color on :hover
	 *   --sw-btn-border-active border color on :active
	 *   --sw-btn-radius        border-radius  (default: --sw-radius)
	 *   --sw-btn-shadow        box-shadow     (default: none)
	 *   --sw-btn-shadow-hover  box-shadow on :hover
	 *   --sw-btn-font-weight   font weight    (default: --sw-font-weight-medium)
	 * ──────────────────────────────────────────────────────────────────────── */
	.sw-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--sw-spacing-xs);
		border: 1px solid transparent;
		border-radius: var(--sw-btn-radius, var(--sw-radius));
		font-weight: var(--sw-btn-font-weight, var(--sw-font-weight-medium));
		font-family: inherit;
		line-height: 1;
		cursor: pointer;
		text-decoration: none;
		transition:
			background-color var(--sw-transition),
			border-color     var(--sw-transition),
			color            var(--sw-transition),
			box-shadow       var(--sw-transition),
			opacity          var(--sw-transition);
		white-space: nowrap;
		user-select: none;
		position: relative;
		overflow: hidden;
		-webkit-font-smoothing: antialiased;

		/* Apply per-button CSS variables (set by variant classes below) */
		background-color: var(--sw-btn-bg, transparent);
		color:            var(--sw-btn-color, var(--sw-text));
		border-color:     var(--sw-btn-border, transparent);
		box-shadow:       var(--sw-btn-shadow, none);
	}

	/* ─── Hover ─────────────────────────────────────────────────────────────── */
	.sw-button:hover:not(.sw-button--disabled) {
		background-color: var(--sw-btn-bg-hover,     var(--sw-btn-bg,     transparent));
		color:            var(--sw-btn-color-hover,  var(--sw-btn-color,  var(--sw-text)));
		border-color:     var(--sw-btn-border-hover, var(--sw-btn-border, transparent));
		box-shadow:       var(--sw-btn-shadow-hover, var(--sw-btn-shadow, none));
	}

	/* ─── Active / pressed ──────────────────────────────────────────────────── */
	.sw-button:active:not(.sw-button--disabled) {
		background-color: var(--sw-btn-bg-active,     var(--sw-btn-bg-hover,     var(--sw-btn-bg,     transparent)));
		border-color:     var(--sw-btn-border-active, var(--sw-btn-border-hover, var(--sw-btn-border, transparent)));
	}

	/* ─── Sizes ─────────────────────────────────────────────────────────────── */
	.sw-button--sm {
		padding: var(--sw-spacing-xs) var(--sw-spacing-sm);
		font-size: var(--sw-font-size-sm);
		height: 2rem;
	}

	.sw-button--md {
		padding: var(--sw-spacing-sm) var(--sw-spacing-md);
		font-size: var(--sw-font-size-md);
		height: 2.5rem;
	}

	.sw-button--lg {
		padding: var(--sw-spacing-md) var(--sw-spacing-lg);
		font-size: var(--sw-font-size-lg);
		height: 3rem;
	}

	/* ─── Color variants ────────────────────────────────────────────────────
	 * Each variant only sets per-button CSS variables — it never applies
	 * background/color/border directly. This means a consumer can always
	 * override any token via inline style without fighting specificity.
	 * ──────────────────────────────────────────────────────────────────────── */
	.sw-button--primary {
		--sw-btn-bg:            var(--sw-primary);
		--sw-btn-bg-hover:      var(--sw-primary-hover);
		--sw-btn-bg-active:     var(--sw-primary-active);
		--sw-btn-color:         var(--sw-primary-foreground);
		--sw-btn-border:        var(--sw-primary);
		--sw-btn-border-hover:  var(--sw-primary-hover);
		--sw-btn-border-active: var(--sw-primary-active);
	}

	.sw-button--secondary {
		--sw-btn-bg:            var(--sw-secondary);
		--sw-btn-bg-hover:      var(--sw-secondary-hover);
		--sw-btn-color:         var(--sw-secondary-foreground);
		--sw-btn-border:        var(--sw-border);
		--sw-btn-border-hover:  var(--sw-border);
	}

	.sw-button--outline {
		--sw-btn-bg:            transparent;
		--sw-btn-bg-hover:      var(--sw-primary);
		--sw-btn-color:         var(--sw-primary);
		--sw-btn-color-hover:   var(--sw-primary-foreground);
		--sw-btn-border:        var(--sw-primary);
		--sw-btn-border-hover:  var(--sw-primary);
	}

	.sw-button--ghost {
		--sw-btn-bg:            transparent;
		--sw-btn-bg-hover:      var(--sw-secondary);
		--sw-btn-color:         var(--sw-text);
	}

	.sw-button--danger {
		--sw-btn-bg:            var(--sw-danger);
		--sw-btn-bg-hover:      var(--sw-danger-hover);
		--sw-btn-bg-active:     var(--sw-danger-active);
		--sw-btn-color:         var(--sw-danger-foreground);
		--sw-btn-border:        var(--sw-danger);
		--sw-btn-border-hover:  var(--sw-danger-hover);
		--sw-btn-border-active: var(--sw-danger-active);
	}

	.sw-button--success {
		--sw-btn-bg:            var(--sw-success);
		--sw-btn-bg-hover:      var(--sw-success-hover);
		--sw-btn-bg-active:     var(--sw-success-active);
		--sw-btn-color:         var(--sw-success-foreground);
		--sw-btn-border:        var(--sw-success);
		--sw-btn-border-hover:  var(--sw-success-hover);
		--sw-btn-border-active: var(--sw-success-active);
	}

	.sw-button--warning {
		--sw-btn-bg:            var(--sw-warning);
		--sw-btn-bg-hover:      var(--sw-warning-hover);
		--sw-btn-bg-active:     var(--sw-warning-active);
		--sw-btn-color:         var(--sw-warning-foreground);
		--sw-btn-border:        var(--sw-warning);
		--sw-btn-border-hover:  var(--sw-warning-hover);
		--sw-btn-border-active: var(--sw-warning-active);
	}

	/* ─── Layout modifiers ──────────────────────────────────────────────────── */

	/* Full-width block button */
	.sw-button--full-width {
		width: 100%;
		justify-content: center;
	}

	/* Square icon-only button — equal dimensions, equal padding */
	.sw-button--square {
		padding: 0;
		aspect-ratio: 1;
	}
	.sw-button--square.sw-button--sm { width: 2rem; }
	.sw-button--square.sw-button--md { width: 2.5rem; }
	.sw-button--square.sw-button--lg { width: 3rem; }

	/* Pill / capsule corners */
	.sw-button--rounded {
		--sw-btn-radius: var(--sw-radius-full);
	}

	/* Elevated shadow — deepens on hover */
	.sw-button--shadow {
		--sw-btn-shadow:       var(--sw-shadow);
		--sw-btn-shadow-hover: var(--sw-shadow-lg);
	}

	/* ─── States ────────────────────────────────────────────────────────────── */
	.sw-button--disabled {
		opacity: 0.5;
		cursor: not-allowed;
		pointer-events: none;
	}

	.sw-button--loading {
		cursor: wait;
	}

	.sw-button:focus-visible {
		outline: 2px solid var(--sw-ring, var(--sw-primary));
		outline-offset: 2px;
	}

	/* ─── Loading spinner + icon ────────────────────────────────────────────── */

	/* Scoped class applied to WeaveIcon when passed via iconLeft/iconRight props.
	 * Ensures any icon (SVG string, name, or component) is sized to match the font. */
	.sw-button__icon {
		width: 1em;
		height: 1em;
		flex-shrink: 0;
	}

	.sw-button__spinner {
		width: 1em;
		height: 1em;
		border: 2px solid currentColor;
		border-top-color: transparent;
		border-radius: 50%;
		animation: sw-spin 0.6s linear infinite;
		flex-shrink: 0;
	}

	@keyframes sw-spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
