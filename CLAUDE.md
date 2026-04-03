# svelte-weave — Claude Code Context

> Full AI context lives in [.github/copilot-instructions.md](.github/copilot-instructions.md).
> This file mirrors it for Claude Code compatibility.

## What is this?

`svelte-weave` is a publishable Svelte component library using Svelte 4 classic syntax,
CSS custom properties for theming (`--sw-*`), and optional Tailwind CSS integration.

## Key Rules

1. **Svelte 4 only** — `export let`, `$:`, `$$restProps`. Never use runes (`$state`, `$props`, `$derived`).
2. **`--sw-*` CSS vars** — all component styles use only these vars, never hardcoded values. Action colors (primary/danger/success/warning) expose a full 50–950 scale auto-derived via `color-mix()`; override the base var to update the whole scale.
3. **Edge-safe** — no `window`/`document` without `if (browser)` guard from `$app/environment`.
4. **`class` alias** — always use `let c = undefined; export { c as class }` pattern for the class prop.
5. **`cn()` last arg** — always pass consumer's `className` as the last argument to `cn()`.
6. **Icons** — use `WeaveIcon` from `$lib/icons/WeaveIcon.svelte`. Add `iconLeft?: IconInput` / `iconRight?: IconInput` to any icon-bearing component. Follow the slot-priority pattern: `spinner > icon-left slot > iconLeft prop`.
7. **Animations** — use `reveal` / `clickEffect` from `$lib/animations/actions.js`. Add `clickEffect?: string` to click-bearing components; apply `use:clickEffectAction={clickEffect}` on the root element. Consumers apply `use:reveal` directly — don't bake it into components.

## File Map

```
src/lib/index.ts               ← barrel — add new component exports here
src/lib/types.ts               ← all TypeScript interfaces (incl. IconInput, WeaveIconProps)
src/lib/utils.ts               ← cn() utility
src/lib/tailwind-plugin.ts     ← optional Tailwind plugin
src/lib/styles/                ← variables.css + index.css
src/lib/icons/                 ← icon system (WeaveIcon.svelte, registry.ts, index.ts)
src/lib/animations/            ← animation framework (animations.css, presets.ts, actions.ts, index.ts)
src/lib/components/            ← one folder per component
src/lib/components/_template/  ← copy to scaffold new components
src/routes/+page.svelte        ← dev playground
```

## Animation System Quick Reference

```svelte
<script>
  import { reveal, clickEffect, registerRevealPreset, registerClickPreset } from 'svelte-weave';
</script>

<!-- Reveal on scroll -->
<div use:reveal>Fade in (default)</div>
<div use:reveal={{ preset: 'slideUp', delay: 150 }}>Slide up</div>

<!-- Click effects on any element -->
<button use:clickEffect="ripple">Ripple</button>
<button use:clickEffect="pulse">Pulse</button>

<!-- Button convenience prop -->
<Button clickEffect="bounce">Bounce</Button>
```

Built-in reveal presets: `fadeIn` | `slideUp` | `slideDown` | `slideLeft` | `slideRight` | `scaleIn` | `blurIn`
Built-in click presets: `pulse` | `bounce` | `shake` | `ripple`



```ts
// Register once at app startup (optional — only needed for name-based icons)
import { registerIconResolver } from 'svelte-weave';
registerIconResolver((name) => myIconMap[name] ?? null);
```

```svelte
<!-- SVG string -->
<Button iconLeft="<svg viewBox='0 0 24 24'>...</svg>">Label</Button>
<!-- Registered name -->
<Button iconLeft="mdi:home">Label</Button>
<!-- Svelte component -->
<Button iconLeft={HomeIcon}>Label</Button>
<!-- Standalone -->
<WeaveIcon icon="mdi:star" size={20} />
```

## Add a New Component (Quick Recipe)

```sh
# 1. Copy template
Copy-Item -Recurse src/lib/components/_template src/lib/components/MyComponent
# Rename Component.svelte → MyComponent.svelte

# 2. Add interface to src/lib/types.ts
# 3. Update src/lib/components/MyComponent/index.ts exports
# 4. Add to src/lib/index.ts barrel
# 5. Add CSS vars to src/lib/styles/variables.css if needed
# 6. Add demo to src/routes/+page.svelte
```

## Dev Commands

```sh
npm run dev       # playground at localhost:5173
npm run check     # type check
npm run package   # build + validate → ./dist/
```

---

*See [.github/copilot-instructions.md](.github/copilot-instructions.md) for the full reference including syntax examples, naming conventions, CSS var table, and consumer usage docs.*
