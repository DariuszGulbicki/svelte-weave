<script lang="ts">
	import { setContext } from 'svelte';
	import { SW_DEFAULTS_CTX_KEY } from '$lib/engine/defaults.js';
	import type { WeaveDefaults } from '$lib/engine/defaults.js';

	/**
	 * Scopes default prop values to the wrapped component tree.
	 * Components inside read these defaults via Svelte context.
	 *
	 * Overrides `setWeaveDefaults()` for this subtree only — useful for
	 * sections that need a different look from the rest of the app.
	 *
	 * Renders no wrapping element — uses a `<slot>` directly.
	 *
	 * @example
	 * ```svelte
	 * <!-- Global default is 'smooth', but this section uses 'sharp' -->
	 * <WeaveDefaultsProvider look="sharp">
	 *   <Button>Sharp button</Button>
	 *   <Badge variant="primary">Sharp badge</Badge>
	 * </WeaveDefaultsProvider>
	 *
	 * <!-- Per-component overrides -->
	 * <WeaveDefaultsProvider look="smooth" components={{ Toast: { look: 'minimal' } }}>
	 *   <Button>Smooth</Button>
	 *   <Toast />    <!-- uses 'minimal' -->
	 * </WeaveDefaultsProvider>
	 * ```
	 */

	/** Global look default for all components in this subtree. */
	export let look: string | undefined = undefined;

	/** Per-component look overrides for this subtree. */
	export let components: WeaveDefaults['components'] = undefined;

	// Set Svelte context — available to all descendants synchronously
	setContext<WeaveDefaults>(SW_DEFAULTS_CTX_KEY, { look, components });
</script>

<slot />
