<script lang="ts">
	import type { WeaveThemeResult } from '$lib/theme/types.js';

	export let theme: WeaveThemeResult;
	export let tag: string = 'div';
	export let style: string | undefined = undefined;

	// `class` is a reserved word — alias it
	let className: string | undefined = undefined;
	export { className as class };

	$: combinedStyle = [theme.cssVars, style].filter(Boolean).join('; ') || undefined;
</script>

<!--
  Scopes a brand theme to the wrapped DOM subtree.
  All svelte-weave components inside inherit the theme's --sw-* CSS variables.
  CSS custom properties cascade naturally, so deep nesting works automatically.

  @example
  <WeaveThemeProvider theme={violetTheme}>
    <Button variant="primary">Violet</Button>
  </WeaveThemeProvider>
-->
<svelte:element this={tag} class={className} style={combinedStyle} {...$$restProps}>
	<slot />
</svelte:element>
