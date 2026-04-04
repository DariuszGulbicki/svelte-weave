<script lang="ts">
	import { Button } from '$lib/index.js';
	import EngineTag from './EngineTag.svelte';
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
			Built in ~35 lines using <code>WeaveBase</code> + <code>buildClass()</code>.
			Icons, click animations, and $$restProps forwarding are wired automatically.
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
