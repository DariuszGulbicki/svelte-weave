# svelte-weave — AI Agent Context

## What is this?

`svelte-weave` is a publishable Svelte component library.

- **Svelte 4 classic syntax** throughout — compatible with Svelte 4 apps directly, and with Svelte 5 apps via Svelte 5's built-in legacy compat layer.
- **CSS custom properties** (`--sw-*`) for zero-config theming without any CSS framework.
- **Optional Tailwind integration** via a plugin that maps Tailwind theme values to `--sw-*` vars.
- **Edge-runtime safe** — no `window`/`document` usage, works on Vercel, Netlify, and Cloudflare Pages.

---

## Install (for library consumers)

```sh
npm install svelte-weave
pnpm add svelte-weave
yarn add svelte-weave
bun add svelte-weave
```

---

## Project Structure

```
svelte-weave/
├── src/
│   ├── app.html                            ← SvelteKit app shell (dev only, not published)
│   ├── app.css                             ← Dev playground styles (not published)
│   ├── routes/
│   │   ├── +layout.svelte                  ← Imports app.css for dev server
│   │   └── +page.svelte                    ← Component showcase / playground
│   └── lib/                                ← Everything here is published to ./dist/
│       ├── index.ts                        ← Main barrel export — add new components here
│       ├── types.ts                        ← All TypeScript interfaces and type aliases
│       ├── utils.ts                        ← cn() class-merge utility
│       ├── tailwind-plugin.ts              ← Optional Tailwind CSS plugin
│       ├── icons/                          ← Icon system (reusable across all components)
│       │   ├── WeaveIcon.svelte            ← Universal icon renderer component
│       │   ├── registry.ts                 ← Global icon resolver registry
│       │   └── index.ts                    ← Icon system barrel
│       ├── animations/                     ← Animation framework (reusable across all components)
│       │   ├── animations.css              ← @keyframes + preset classes + CSS vars
│       │   ├── presets.ts                  ← Preset registries (reveal + click effects)
│       │   ├── actions.ts                  ← Svelte actions: reveal(), clickEffect()
│       │   └── index.ts                    ← Animation system barrel
│       ├── styles/
│       │   ├── variables.css               ← CSS custom properties (:root { --sw-* })
│       │   └── index.css                   ← Public stylesheet (imports variables + animations + base reset)
│       └── components/
│           ├── _template/                  ← Copy this to scaffold new components (not exported)
│           │   ├── Component.svelte        ← Heavily commented scaffold template
│           │   └── index.ts                ← Re-export template
│           └── Button/                     ← Reference implementation
│               ├── Button.svelte
│               └── index.ts
├── package.json                            ← exports map, peerDeps, scripts
├── svelte.config.js
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js                      ← Dev only — consumed apps have their own
└── .npmrc                                  ← pnpm compat settings
```

---

## How to Add a New Component

Follow these steps exactly. The `_template` folder is the canonical starting point.

### Step 1 — Copy the template

```sh
# Windows (PowerShell)
Copy-Item -Recurse src/lib/components/_template src/lib/components/MyComponent

# Unix / macOS
cp -r src/lib/components/_template src/lib/components/MyComponent
```

### Step 2 — Rename the Svelte file

`src/lib/components/MyComponent/Component.svelte` → `MyComponent.svelte`

### Step 3 — Add a TypeScript interface to `src/lib/types.ts`

```ts
/**
 * Props for the MyComponent component.
 */
export interface MyComponentProps extends WeaveBaseProps {
  variant?: Variant;
  size?: Size;
  // add component-specific props here...
}
```

### Step 4 — Update the component's `index.ts`

```ts
export { default as MyComponent } from './MyComponent.svelte';
export type { MyComponentProps } from '$lib/types.js';
```

### Step 5 — Add to the barrel `src/lib/index.ts`

```ts
export { MyComponent } from './components/MyComponent/index.js';
export type { MyComponentProps } from './types.js';
```

### Step 6 — Add CSS vars if needed (`src/lib/styles/variables.css`)

```css
:root {
  --sw-mycomponent-bg: #ffffff;
  /* etc. */
}
```

### Step 7 — Add a demo to `src/routes/+page.svelte`

```svelte
<section>
  <h2>MyComponent</h2>
  <div class="row">
    <MyComponent variant="primary">Default</MyComponent>
  </div>
</section>
```

---

## Svelte 4 Syntax Rules

**ALWAYS use Svelte 4 classic syntax. NEVER use Svelte 5 runes.**

### ✅ Correct (Svelte 4)

```svelte
<script lang="ts">
  import type { ButtonProps } from '$lib/types.js';
  import { cn } from '$lib/utils.js';

  type $$Props = ButtonProps & { [key: string]: unknown };

  export let variant: NonNullable<ButtonProps['variant']> = 'primary';
  export let disabled = false;

  // `class` is a reserved word — alias it
  let className: string | undefined = undefined;
  export { className as class };

  $: classes = cn('sw-btn', `sw-btn--${variant}`, disabled && 'sw-btn--disabled', className);
</script>

<button class={classes} {disabled} {...$$restProps}>
  <slot />
</button>
```

### ❌ Wrong (Svelte 5 runes — DO NOT USE in this library)

```svelte
<script lang="ts">
  const { variant = 'primary', disabled = false, class: className } = $props();
  const classes = $derived(cn('sw-btn', `sw-btn--${variant}`));
</script>
```

### Key Svelte 4 patterns to remember

| Pattern | Svelte 4 (use this) | Svelte 5 runes (don't use) |
|---------|--------------------|-----------------------------|
| Props | `export let foo = 'bar'` | `const { foo = 'bar' } = $props()` |
| Computed | `$: derived = a + b` | `const derived = $derived(a + b)` |
| State | `let count = 0` | `let count = $state(0)` |
| `class` prop | `let c = undefined; export { c as class }` | destructured from `$props()` |
| All props | `$$props.foo` | — |
| Rest props | `$$restProps` | — |

---

## Naming Conventions

| Thing | Convention | Example |
|-------|-----------|---------|
| CSS variables | `--sw-[token]` | `--sw-primary`, `--sw-radius-lg` |
| CSS base class | `sw-[component]` | `sw-button`, `sw-card` |
| CSS modifier | `sw-[component]--[modifier]` | `sw-button--primary`, `sw-button--sm` |
| Svelte files | PascalCase | `Button.svelte`, `MyCard.svelte` |
| TypeScript interfaces | `[Component]Props` | `ButtonProps`, `CardProps` |
| Utility functions | camelCase | `cn`, `createWeavePlugin` |

---

## Styling System

### How it works

1. **`src/lib/styles/variables.css`** defines all `--sw-*` CSS custom properties with sensible defaults.
2. Every component's scoped `<style>` block uses ONLY `--sw-*` vars — never hardcoded values.
3. Consumers can theme the library by overriding vars in their CSS:
   ```css
   /* One line rethemes the entire primary family — all 50–950 shades update via color-mix() */
   :root {
     --sw-primary: #7c3aed;
     --sw-radius: 0.25rem;
   }
   ```
4. The Tailwind plugin (`svelte-weave/tailwind`) does the same via `addBase`, mapping the full numbered scale from your Tailwind palette.

### CSS Variable Reference

| Category | Vars | Notes |
|----------|------|-------|
| Color base | `--sw-primary`, `--sw-danger`, `--sw-success`, `--sw-warning` | Equivalent to the 600 shade |
| Color scale | `--sw-primary-50` … `--sw-primary-950` (and same for danger/success/warning) | Auto-derived via `color-mix()` — override the base to update the whole scale |
| Color semantic | `--sw-{color}-hover` (→700), `--sw-{color}-active` (→800), `--sw-{color}-foreground` | Override individually if needed |
| Secondary | `--sw-secondary`, `--sw-secondary-hover`, `--sw-secondary-foreground` | Neutral surface — no auto-scale |
| Neutral | `--sw-text`, `--sw-text-muted`, `--sw-bg`, `--sw-border` | |
| Shape | `--sw-radius`, `--sw-radius-sm`, `--sw-radius-lg`, `--sw-radius-full` | |
| Spacing | `--sw-spacing-xs` → `--sw-spacing-xl` | Internal pad/gap only |
| Typography | `--sw-font-size-sm/md/lg`, `--sw-font-weight-normal/medium/semibold` | |
| Motion | `--sw-transition`, `--sw-transition-slow` | |
| Shadows | `--sw-shadow-sm`, `--sw-shadow`, `--sw-shadow-lg` | |

---

## Tailwind Integration (Optional)

```js
// tailwind.config.js (ESM — rename to .mjs if project is CJS)
import { weavePlugin } from 'svelte-weave/tailwind';
export default { plugins: [weavePlugin] };
```

```js
// Custom palette — also adds successColor / warningColor options
import { createWeavePlugin } from 'svelte-weave/tailwind';
export default {
  plugins: [createWeavePlugin({
    primaryColor:   'violet',
    dangerColor:    'rose',
    successColor:   'emerald',
    warningColor:   'orange',
  })]
};
```

---

## Consumer Usage Examples

```svelte
<script>
  // Option A: import styles manually
  import 'svelte-weave/styles';

  import { Button, WeaveIcon, registerIconResolver } from 'svelte-weave';

  // Register an icon resolver once at app startup (optional)
  registerIconResolver((name) => myIconMap[name] ?? null);
</script>

<!-- Basic -->
<Button variant="primary" size="md">Click me</Button>

<!-- Icon via prop (SVG string) -->
<Button iconLeft="<svg viewBox='0 0 24 24' fill='currentColor'><path d='M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z'/></svg>">
  Home
</Button>

<!-- Icon via prop (registered name) -->
<Button iconLeft="mdi:home" iconRight="mdi:arrow-right">Go Home</Button>

<!-- Icon via prop (Svelte component) -->
<Button iconLeft={HomeIcon}>Home</Button>

<!-- Square icon-only button -->
<Button square aria-label="Close"><svelte:fragment slot="icon-left">X</svelte:fragment></Button>

<!-- Standalone WeaveIcon -->
<WeaveIcon icon="mdi:star" size={20} />
<WeaveIcon icon={StarIcon} class="text-yellow-500" />

<!-- Link button (renders <a>) -->
<Button href="/about" variant="outline">About</Button>

<!-- Loading state -->
<Button loading variant="primary">Saving...</Button>

<!-- Accessible form submit -->
<Button type="submit" variant="danger" aria-label="Delete item">Delete</Button>
```

---

## Edge Runtime Safety

**Rule:** Never access browser-only globals directly. Always use a guard.

```ts
// ✅ Safe
import { browser } from '$app/environment';
if (browser) {
  localStorage.setItem('theme', 'dark');
}

// ❌ Unsafe — will crash on Cloudflare Workers edge SSR
localStorage.setItem('theme', 'dark');
```

This rule applies to: `window`, `document`, `localStorage`, `sessionStorage`, `navigator`, `location`.

---

## Dev Commands

```sh
npm run dev          # Start dev playground at http://localhost:5173
npm run check        # TypeScript + Svelte type checking (runs svelte-kit sync first)
npm run package      # Build the publishable package → ./dist/ + run publint validation
npm run build        # Build the SvelteKit demo app (not the npm package)
```

Compatible with: `npm`, `pnpm`, `yarn`, `bun` — all use the same `package.json` scripts.

---

## Package Architecture

```
Published package exports (package.json "exports" map):

  svelte-weave           → dist/index.js        (components, icon system, types, cn utility)
  svelte-weave/tailwind  → dist/tailwind-plugin.js  (Tailwind CSS plugin)
  svelte-weave/styles    → dist/styles/index.css    (CSS vars + base reset)
```

Source (`src/lib/`) → Published (`dist/`) via `@sveltejs/package`.  
`$lib/` imports are automatically rewritten to relative paths in `dist/`.  
Routes (`src/routes/`) are excluded from the published package via `.npmignore`.

---

## Icon System

The icon system lives in `src/lib/icons/` and is a shared subsystem for all components.

### `IconInput` — three accepted forms

| Form | Example | Notes |
|------|---------|-------|
| SVG string | `"<svg viewBox='0 0 24 24'>...</svg>"` | Rendered via raw HTML — trusted sources only |
| Registered name | `"mdi:home"` | Resolved via `registerIconResolver` |
| Svelte component | `import HomeIcon from './HomeIcon.svelte'` | Props `width`/`height`/`class` are passed |

### Using the registry

```ts
import { registerIconResolver } from 'svelte-weave';

// Plain map
registerIconResolver((name) => iconMap[name] ?? null);

// Iconify (@iconify/utils + pre-loaded collection)
import { getIcon, renderSVG } from '@iconify/utils';
import icons from '@iconify-json/mdi/icons.json';

registerIconResolver((name) => {
  if (!name.startsWith('mdi:')) return null;
  const data = getIcon(icons, name.slice(4));
  return data ? renderSVG(data) : null;
});
```

### Using `WeaveIcon` standalone

```svelte
<WeaveIcon icon="mdi:star" size={20} />
<WeaveIcon icon={StarIconComponent} size="1.5rem" class="text-yellow-400" />
```

### Icon props on Button (and all future components)

```svelte
<!-- Via prop -->
<Button iconLeft="mdi:home">Home</Button>
<Button iconRight={ArrowRightIcon} variant="outline">Continue</Button>

<!-- Via named slot (takes priority over prop) -->
<Button>
  <svelte:fragment slot="icon-left"><CustomIcon /></svelte:fragment>
  Text
</Button>
```

**Priority order (left side):** spinner > `icon-left` slot > `iconLeft` prop  
**Priority order (right side):** `icon-right` slot > `iconRight` prop

### Adding icons to new components

1. Import `WeaveIcon` from `$lib/icons/WeaveIcon.svelte`
2. Add `iconLeft?: IconInput` and `iconRight?: IconInput` to the component's Props interface in `types.ts`
3. In the template, follow the priority pattern from Button.svelte:
   ```svelte
   {#if $$slots['icon-left']}
     <slot name="icon-left" />
   {:else if iconLeft !== undefined}
     <WeaveIcon icon={iconLeft} class="sw-mycomponent__icon" />
   {/if}
   ```

### `--sw-icon-size` CSS variable

Icons default to `1em` (inheriting the current font-size). Override per-context:
```css
.my-heading { --sw-icon-size: 1.5rem; }
```

---

## Animation System

The animation framework lives in `src/lib/animations/` and is included in `svelte-weave/styles` automatically.

### Two main APIs

**`use:reveal`** — animates an element in when it scrolls into the viewport (IntersectionObserver).

```svelte
<div use:reveal>Fades in on scroll (default: fadeIn)</div>
<div use:reveal={{ preset: 'slideUp', delay: 150 }}>Slides up with 150ms delay</div>
<div use:reveal={{ preset: 'scaleIn', once: false }}>Re-animates on every re-entry</div>
```

**`use:clickEffect`** or **`<Button clickEffect="...">`** — plays a short animation on every click.

```svelte
<!-- Direct Svelte action — works on any element -->
<button use:clickEffect="ripple">Material ripple</button>

<!-- Button prop (convenience wrapper) -->
<Button clickEffect="pulse">Pulse</Button>
<Button clickEffect="ripple">Ripple</Button>
<Button clickEffect="bounce">Bounce</Button>
<Button clickEffect="shake">Shake</Button>
```

### Built-in reveal presets

| Name | Effect |
|------|--------|
| `fadeIn` | Opacity 0 → 1 *(default)* |
| `slideUp` | Slides up + fade |
| `slideDown` | Slides down + fade |
| `slideLeft` | Slides in from right + fade |
| `slideRight` | Slides in from left + fade |
| `scaleIn` | Scale 0.92 → 1 + fade |
| `blurIn` | Blur → sharp + fade |

### Built-in click effect presets

| Name | Effect |
|------|--------|
| `pulse` | Quick compress + release |
| `bounce` | Compress → overshoot → settle |
| `shake` | Horizontal shake |
| `ripple` | Material-style ripple from cursor position |

### CSS variables for animation

```css
:root {
  --sw-anim-duration:    400ms;
  --sw-anim-easing:      cubic-bezier(0.4, 0, 0.2, 1);
  --sw-anim-delay:       0ms;
  --sw-anim-distance:    1.5rem;
  --sw-anim-scale-from:  0.92;
  --sw-anim-blur-amount: 8px;
}

/* Stagger children */
.card:nth-child(1) { --sw-anim-delay: 0ms;   }
.card:nth-child(2) { --sw-anim-delay: 100ms; }
.card:nth-child(3) { --sw-anim-delay: 200ms; }
```

### Registering custom presets

```ts
import { registerRevealPreset, registerClickPreset } from 'svelte-weave';

// 1. Add your @keyframes + class in your own CSS
// 2. Register the name → class mapping:
registerRevealPreset('spinIn', { className: 'my-anim-spin' });
registerClickPreset('flash',   { className: 'my-click-flash' });

// 3. Use it:
//    <div use:reveal={{ preset: 'spinIn' }}>...</div>
//    <Button clickEffect="flash">Flash</Button>
```

### Adding animations to new components

1. Import from `$lib/animations/actions.js`
2. Add `clickEffect?: string` to the Props interface (only for click-bearing components)
3. Apply `use:clickEffectAction={clickEffect}` on the root interactive element
4. For reveal: **don't** bake it in — consumers use `use:reveal` directly on any element

### Edge runtime & accessibility

- **SSR-safe**: both actions no-op when `browser` is `false`
- **`prefers-reduced-motion`**: `reveal()` skips all animations automatically
