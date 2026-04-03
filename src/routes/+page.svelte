<script lang="ts">
	import { Button } from '$lib/index.js';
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
