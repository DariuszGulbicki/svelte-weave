<!--
  SVELTE-WEAVE COMPONENT TEMPLATE
  =================================
  Copy this folder, rename it, and fill in the TODOs to add a new component.

  Quick steps:
  1. cp -r src/lib/components/_template src/lib/components/MyComponent
  2. Rename Component.svelte → MyComponent.svelte
  3. Add MyComponentProps interface to src/lib/types.ts
  4. Update this folder's index.ts exports
  5. Add the export to src/lib/index.ts
  6. Add theming vars to src/lib/styles/variables.css if needed
  7. Add a demo section to src/routes/+page.svelte
-->
<script lang="ts">
	// 1. Import shared types — $lib resolves to src/lib/ during dev
	//    and is rewritten to relative paths in the compiled package output.
	import type { WeaveBaseProps, Size, Variant } from '$lib/types.js';

	// 2. Import the cn() class-merge utility (Tailwind-safe, no extra deps)
	import { cn } from '$lib/utils.js';

	// 3. Define $$Props to merge your props with arbitrary HTML attributes.
	//    This enables aria-*, data-*, and event handler forwarding via $$restProps.
	//    TODO: replace WeaveBaseProps with your component's own Props interface.
	type $$Props = WeaveBaseProps & { [key: string]: unknown };

	// 4. Declare props using Svelte 4 `export let` syntax.
	//    Do NOT use Svelte 5 runes ($state, $props) — this library targets Svelte >=4.
	export let variant: Variant = 'primary';
	export let size: Size = 'md';
	export let disabled = false;
	export let style: string | undefined = undefined;

	// 5. `class` is a reserved word. Use an alias to extract it from $$restProps,
	//    preventing duplicate class application when spreading $$restProps.
	let className: string | undefined = undefined;
	export { className as class };

	// 6. Build the class string reactively.
	//    Always put `className` last so consumer Tailwind overrides win.
	$: classes = cn(
		'sw-component', // TODO: rename to match your component, e.g. 'sw-card'
		`sw-component--${variant}`,
		`sw-component--${size}`,
		disabled && 'sw-component--disabled',
		className // ← ALWAYS pass this last
	);
</script>

<!--
  7. Spread $$restProps to forward aria-*, data-*, on:click, etc.
     Both `class` and `style` are already handled above, so they
     won't appear in $$restProps (they were extracted by export let).

  IMPORTANT — Edge runtime safety:
     Never access window/document/localStorage/navigator without an environment guard.
     Use SvelteKit's `browser` boolean from the environment helpers before touching DOM APIs.
     This keeps the component safe for Cloudflare Workers / Netlify / Vercel edge SSR.
-->
<div class={classes} {style} {...$$restProps}>
	<!-- 8. Default slot lets consumers inject arbitrary content -->
	<slot />
</div>

<style>
	/* ---- Base styles ----
	 * Use --sw-* CSS variables for ALL colors, sizes, spacing, and effects.
	 * This is what enables zero-config CSS-var theming without Tailwind.
	 */
	.sw-component {
		/* TODO: core structural styles */
		display: block;
		border-radius: var(--sw-radius);
		transition: var(--sw-transition);
	}

	/* ---- Size variants ---- */
	.sw-component--sm {
		/* TODO */
		font-size: var(--sw-font-size-sm);
		padding: var(--sw-spacing-xs) var(--sw-spacing-sm);
	}

	.sw-component--md {
		/* TODO */
		font-size: var(--sw-font-size-md);
		padding: var(--sw-spacing-sm) var(--sw-spacing-md);
	}

	.sw-component--lg {
		/* TODO */
		font-size: var(--sw-font-size-lg);
		padding: var(--sw-spacing-md) var(--sw-spacing-lg);
	}

	/* ---- Color variants ---- */
	.sw-component--primary {
		/* TODO */
		background-color: var(--sw-primary);
		color: var(--sw-primary-foreground);
	}

	.sw-component--secondary {
		/* TODO */
		background-color: var(--sw-secondary);
		color: var(--sw-secondary-foreground);
	}

	.sw-component--outline {
		/* TODO */
		background-color: transparent;
		border: 1px solid var(--sw-border);
		color: var(--sw-text);
	}

	.sw-component--ghost {
		/* TODO */
		background-color: transparent;
		color: var(--sw-text);
	}

	.sw-component--danger {
		/* TODO */
		background-color: var(--sw-danger);
		color: var(--sw-danger-foreground);
	}

	/* ---- States ---- */
	.sw-component--disabled {
		opacity: 0.5;
		cursor: not-allowed;
		pointer-events: none;
	}

	.sw-component:focus-visible {
		outline: 2px solid var(--sw-primary);
		outline-offset: 2px;
	}
</style>
