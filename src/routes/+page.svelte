<script lang="ts">
	import {
		Button, WeaveThemeProvider, createTheme, themes,
		applyLooksConfig, defineLooksConfig, setWeaveDefaults, WeaveDefaultsProvider,
	} from '$lib/index.js';
	import EngineTag from './EngineTag.svelte';

	// ── Register looks once at app startup ──────────────────────────────
	// In a real app this lives in a looks.config.ts file:
	//
	//   export const looksConfig = defineLooksConfig({
	//     smooth: { clickEffect: 'ripple' },
	//     sharp:  {},
	//     minimal: { clickEffect: 'pulse' },
	//   });
	//   applyLooksConfig(looksConfig);  // called once in +layout.svelte
	//
	applyLooksConfig(defineLooksConfig({
		smooth:  { clickEffect: 'ripple' },
		sharp:   {},
		minimal: { clickEffect: 'pulse' },
	}));

	const violetTheme  = createTheme(themes.violet);
	const roseTheme    = createTheme(themes.rose);
	const emeraldTheme = createTheme(themes.emerald);
	const oceanTheme   = createTheme(themes.ocean);
	const customTheme  = createTheme({ ...themes.violet, radius: '0rem', radiusSm: '0rem', radiusLg: '0rem' });
</script>

<svelte:head>
	<title>svelte-weave — Dev Playground</title>
</svelte:head>

<main>
	<header>
		<h1>svelte-weave</h1>
		<p>Component library dev playground</p>
	</header>

	<!-- ─── Button ────────────────────────────────────────────────────── -->
	<section>
		<h2>Button</h2>

		<h3>Variants</h3>
		<div class="row">
			<Button variant="primary">Primary</Button>
			<Button variant="secondary">Secondary</Button>
			<Button variant="outline">Outline</Button>
			<Button variant="ghost">Ghost</Button>
			<Button variant="danger">Danger</Button>
		</div>

		<h3>Sizes</h3>
		<div class="row" style="align-items: center;">
			<Button size="sm">Small</Button>
			<Button size="md">Medium</Button>
			<Button size="lg">Large</Button>
		</div>

		<h3>States</h3>
		<div class="row">
			<Button disabled>Disabled</Button>
			<Button loading>Loading</Button>
			<Button variant="danger" loading>Danger loading</Button>
			<Button variant="outline" disabled>Outline disabled</Button>
		</div>

		<h3>As link (renders &lt;a&gt;)</h3>
		<div class="row">
			<Button href="https://github.com" target="_blank">GitHub (external)</Button>
			<Button href="/" variant="outline">Home (internal)</Button>
		</div>

		<h3>Class override — Tailwind or custom CSS</h3>
		<p class="hint">Pass any class string to override or extend styles.</p>
		<div class="row">
			<Button class="rounded-full px-6">Pill shape</Button>
			<Button variant="secondary" class="border-dashed">Dashed border</Button>
			<Button variant="outline" class="shadow-lg">With shadow</Button>
		</div>

		<h3>Submit button in a form</h3>
		<div class="row">
			<form on:submit|preventDefault={() => alert('Submitted!')}>
				<Button type="submit" variant="primary">Submit form</Button>
			</form>
		</div>
	</section>

	<!-- ─── Engine demo (EngineTag) ────────────────────────────────── -->
	<section>
		<h2>Engine demo — EngineTag</h2>
		<p class="hint">
			Built with <code>weaveFeatures</code> + <code>buildClass()</code> + <code>look</code>.
			Fully migrated to Path A — no WeaveBase wrapper needed.
		</p>

		<h3>Variants</h3>
		<div class="row">
			<EngineTag variant="primary">Primary</EngineTag>
			<EngineTag variant="secondary">Secondary</EngineTag>
			<EngineTag variant="success">Success</EngineTag>
			<EngineTag variant="warning">Warning</EngineTag>
			<EngineTag variant="danger">Danger</EngineTag>
			<EngineTag variant="outline">Outline</EngineTag>
		</div>

		<h3>Sizes</h3>
		<div class="row" style="align-items: center;">
			<EngineTag size="sm">Small</EngineTag>
			<EngineTag size="md">Medium</EngineTag>
			<EngineTag size="lg">Large</EngineTag>
		</div>

		<h3>Pill + disabled</h3>
		<div class="row">
			<EngineTag pill variant="primary">Pill</EngineTag>
			<EngineTag pill variant="success">Pill success</EngineTag>
			<EngineTag disabled variant="danger">Disabled</EngineTag>
		</div>

		<h3>Icons (free — no wiring in EngineTag.svelte)</h3>
		<div class="row">
			<EngineTag variant="primary" iconLeft="<svg viewBox='0 0 24 24' fill='currentColor' width='12' height='12'><circle cx='12' cy='12' r='6'/></svg>">With dot</EngineTag>
			<EngineTag variant="success" iconLeft="<svg viewBox='0 0 24 24' fill='currentColor' width='12' height='12'><path d='M9 12l2 2 4-4'/><circle cx='12' cy='12' r='10' fill='none' stroke='currentColor' stroke-width='2'/></svg>">Verified</EngineTag>
			<EngineTag variant="outline">Label <svelte:fragment slot="icon-right">→</svelte:fragment></EngineTag>
		</div>

		<h3>Click effects (also free)</h3>
		<div class="row">
			<EngineTag clickEffect="pulse" variant="primary" style="cursor:pointer">Pulse</EngineTag>
			<EngineTag clickEffect="bounce" variant="secondary" style="cursor:pointer">Bounce</EngineTag>
			<EngineTag clickEffect="shake" variant="danger" style="cursor:pointer">Shake</EngineTag>
		</div>
	</section>

	<!-- ─── Look system ──────────────────────────────────────────────── -->
	<section>
		<h2>Look system — look prop + WeaveDefaultsProvider</h2>
		<p class="hint">
			Looks are named visual appearances (e.g. <code>smooth</code>, <code>sharp</code>)
			registered once via <code>applyLooksConfig()</code>. Each component's own CSS defines
			what the look means for that component.
		</p>

		<h3>Per-instance look</h3>
		<div class="row">
			<EngineTag>Default (no look)</EngineTag>
			<EngineTag look="smooth" variant="primary">smooth</EngineTag>
			<EngineTag look="smooth" variant="success">smooth success</EngineTag>
			<EngineTag look="sharp" variant="warning">sharp</EngineTag>
			<EngineTag look="sharp" variant="danger">sharp danger</EngineTag>
			<EngineTag look="minimal" variant="primary">minimal</EngineTag>
		</div>

		<h3>look + click effect (registered in smooth/minimal)</h3>
		<p class="hint">Click the tags — smooth gets ripple, minimal gets pulse, sharp has none.</p>
		<div class="row">
			<EngineTag look="smooth" variant="primary" style="cursor:pointer">smooth ripple</EngineTag>
			<EngineTag look="minimal" variant="secondary" style="cursor:pointer">minimal pulse</EngineTag>
			<EngineTag look="sharp" variant="danger" style="cursor:pointer">sharp (no effect)</EngineTag>
			<!-- Explicit override wins over look config -->
			<EngineTag look="smooth" clickEffect="shake" variant="outline" style="cursor:pointer">smooth but shake</EngineTag>
		</div>

		<h3>Scoped default via WeaveDefaultsProvider</h3>
		<p class="hint">All tags inside the provider inherit <code>look="smooth"</code> unless they set their own.</p>
		<WeaveDefaultsProvider look="smooth">
			<div class="row">
				<EngineTag variant="primary">inherits smooth</EngineTag>
				<EngineTag variant="success">inherits smooth</EngineTag>
				<EngineTag look="sharp" variant="danger">explicit sharp</EngineTag>
				<EngineTag look={undefined} variant="outline">look cleared</EngineTag>
			</div>
		</WeaveDefaultsProvider>

		<h3>Per-component scoped default</h3>
		<p class="hint">
			Provider sets global look=smooth but overrides EngineTag specifically to sharp.
		</p>
		<WeaveDefaultsProvider look="smooth" components={{ EngineTag: { look: 'sharp' } }}>
			<div class="row">
				<!-- EngineTag sees sharp (component override wins) -->
				<EngineTag variant="primary">EngineTag → sharp</EngineTag>
				<EngineTag variant="success">EngineTag → sharp</EngineTag>
				<!-- If Button supported looks it would get smooth (global default) -->
				<EngineTag look="minimal" variant="secondary">explicit minimal</EngineTag>
			</div>
		</WeaveDefaultsProvider>

		<h3>setWeaveDefaults — module-level global default</h3>
		<p class="hint">
			Calling <code>setWeaveDefaults(&#123; look: 'smooth' &#125;)</code> at app startup makes every component
			default to smooth unless overridden locally. Not demonstrated here to avoid
			polluting the other sections above.
		</p>
	</section>

	<!-- ─── Theming ───────────────────────────────────────────────────── -->
	<section>
		<h2>Theming — createTheme + WeaveThemeProvider</h2>

		<h3>Built-in presets (local scope)</h3>
		<div class="row" style="align-items: stretch; flex-wrap: wrap; gap: 1rem;">
			<WeaveThemeProvider theme={violetTheme} style="padding: 1rem; border: 1px solid var(--sw-border); border-radius: var(--sw-radius); display: flex; flex-direction: column; gap: 0.5rem; min-width: 140px;">
				<strong style="font-size: 0.75rem; color: var(--sw-text-muted); text-transform: uppercase; letter-spacing: 0.05em;">Violet</strong>
				<Button variant="primary">Primary</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="outline">Outline</Button>
			</WeaveThemeProvider>

			<WeaveThemeProvider theme={roseTheme} style="padding: 1rem; border: 1px solid var(--sw-border); border-radius: var(--sw-radius); display: flex; flex-direction: column; gap: 0.5rem; min-width: 140px;">
				<strong style="font-size: 0.75rem; color: var(--sw-text-muted); text-transform: uppercase; letter-spacing: 0.05em;">Rose</strong>
				<Button variant="primary">Primary</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="danger">Danger</Button>
			</WeaveThemeProvider>

			<WeaveThemeProvider theme={emeraldTheme} style="padding: 1rem; border: 1px solid var(--sw-border); border-radius: var(--sw-radius); display: flex; flex-direction: column; gap: 0.5rem; min-width: 140px;">
				<strong style="font-size: 0.75rem; color: var(--sw-text-muted); text-transform: uppercase; letter-spacing: 0.05em;">Emerald</strong>
				<Button variant="primary">Primary</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="success">Success</Button>
			</WeaveThemeProvider>

			<WeaveThemeProvider theme={oceanTheme} style="padding: 1rem; border: 1px solid var(--sw-border); border-radius: var(--sw-radius); display: flex; flex-direction: column; gap: 0.5rem; min-width: 140px;">
				<strong style="font-size: 0.75rem; color: var(--sw-text-muted); text-transform: uppercase; letter-spacing: 0.05em;">Ocean</strong>
				<Button variant="primary">Primary</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="outline">Outline</Button>
			</WeaveThemeProvider>
		</div>

		<h3>Extended preset (violet + sharp corners)</h3>
		<WeaveThemeProvider theme={customTheme} style="display: inline-flex; gap: 0.5rem; padding: 1rem; border: 1px solid var(--sw-border); border-radius: 0;">
			<Button variant="primary">Sharp</Button>
			<Button variant="outline">Corners</Button>
			<Button variant="secondary">Theme</Button>
		</WeaveThemeProvider>

		<h3>Global CSS output — inject via &lt;svelte:head&gt;</h3>
		<pre style="font-size: 0.75rem; padding: 1rem; background: var(--sw-secondary); border-radius: var(--sw-radius); overflow-x: auto; white-space: pre-wrap;">{violetTheme.globalCSS}</pre>
	</section>
</main>

<style>
	main {
		max-width: 56rem;
		margin: 0 auto;
		padding: 2rem;
	}

	header {
		margin-bottom: 3rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--sw-border);
	}

	header h1 {
		font-size: 2rem;
		font-weight: 700;
		margin: 0 0 0.5rem;
		color: var(--sw-text);
	}

	header p {
		color: var(--sw-text-muted);
		margin: 0;
	}

	section {
		margin-bottom: 3rem;
	}

	h2 {
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--sw-text);
		border-bottom: 1px solid var(--sw-border);
		padding-bottom: 0.5rem;
		margin-bottom: 1.5rem;
	}

	h3 {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--sw-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		margin: 1.75rem 0 0.75rem;
	}

	.hint {
		font-size: 0.875rem;
		color: var(--sw-text-muted);
		margin: 0 0 0.75rem;
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		gap: 0.75rem;
	}
</style>
