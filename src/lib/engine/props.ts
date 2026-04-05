/**
 * svelte-weave Component Engine — Feature Mix-ins
 * =================================================
 * Composable TypeScript interfaces for building component Props types.
 * Instead of hand-authoring 15+ props per component, extend a bundle:
 *
 * ```ts
 * // Simple display component
 * export interface BadgeProps extends WeaveDisplayProps {
 *   variant?: Variant;
 *   size?: Size;
 * }
 *
 * // Interactive component with icons, loading, click effects, and links
 * export interface MyButtonProps extends WeaveInteractiveProps {
 *   variant?: Variant;
 * }
 * ```
 */

import type { ComponentType, SvelteComponent } from 'svelte';
import type { WeaveBaseProps, IconInput, WeaveRevealInput } from '$lib/types.js';

// Re-export WeaveBaseProps so consumers only need to import from engine
export type { WeaveBaseProps };

/**
 * Base for **all** svelte-weave components.
 * Every component has these two universal animation capabilities:
 * - `reveal` — scroll-in animation (IntersectionObserver)
 * - `clickEffect` — on-click animation
 *
 * Wire them with one line: `<div use:weaveFeatures={features}>`
 */
export interface WeaveComponentProps extends WeaveBaseProps {
	/**
	 * Named visual style for the component.
	 * Look names are shared globally; each component defines what the look
	 * means in its own CSS: `.sw-button--look-smooth { border-radius: 9999px; }`
	 *
	 * Register look animation defaults with `registerLook` / `applyLooksConfig`.
	 * Set a global default with `setWeaveDefaults({ look: 'smooth' })` or
	 * scope it with `<WeaveDefaultsProvider look="smooth">`.
	 */
	look?: string;
	/** Scroll-in animation. Pass `true` for default fade, a preset name (`'slideUp'`), or full `RevealOptions`. */
	reveal?: WeaveRevealInput;
	/** Click animation preset. Built-ins: `pulse`, `bounce`, `shake`, `ripple`. */
	clickEffect?: string;
}

// ─── Feature mix-ins ──────────────────────────────────────────────────────────

/**
 * Add left/right icon support to any component.
 * Accepts SVG strings, registered icon names, or Svelte components.
 */
export interface WithIcons {
	/**
	 * Icon rendered before the content.
	 * Accepts an SVG string, registered name (`"mdi:home"`), or Svelte component.
	 * A named `icon-left` slot takes priority when both are provided.
	 */
	iconLeft?: IconInput;
	/**
	 * Icon rendered after the content.
	 * Accepts an SVG string, registered name, or Svelte component.
	 * A named `icon-right` slot takes priority when both are provided.
	 */
	iconRight?: IconInput;
}

/**
 * Add loading indicator support. When `loading` is true the left icon slot
 * is automatically replaced by a `<Spinner>` and the element becomes non-interactive.
 */
export interface WithLoading {
	/** Display a spinner and disable interaction. Sets `aria-busy` on the element. @default false */
	loading?: boolean;
	/** Screen-reader label shown during loading. Replaces visible text if set. */
	loadingText?: string;
}

/**
 * Add on-click animation effects to any component.
 * Built-ins: `'pulse' | 'bounce' | 'shake' | 'ripple'`
 * Register custom effects with `registerClickPreset`.
 */
export interface WithAnimations {
	/** Click animation effect. Built-ins: `pulse`, `bounce`, `shake`, `ripple`. */
	clickEffect?: string;
}

/**
 * Add anchor/router-link semantics. When `href` is provided the root element
 * renders as `<a>` instead of whatever default element the component uses.
 */
export interface WithLink {
	/** When provided, renders the component as an `<a>` element. */
	href?: string;
	/** `<a target>` attribute. Only used when `href` is set. */
	target?: string;
	/** `<a rel>` attribute. Only used when `href` is set. Defaults to `'noopener noreferrer'` for external links. */
	rel?: string;
}

// ─── Composed bundles ─────────────────────────────────────────────────────────

/**
 * Base for **display / presentational** components (Badge, Alert, Card, etc.).
 * Provides: base props + universal animations (reveal + clickEffect) + icons.
 *
 * @example
 * ```ts
 * export interface BadgeProps extends WeaveDisplayProps {
 *   variant?: Variant;
 *   size?: Size;
 * }
 * ```
 */
export interface WeaveDisplayProps extends WeaveComponentProps, WithIcons {}

/**
 * Base for **interactive** components (Button, Link, MenuItem, etc.).
 * Provides: base props + universal animations (reveal + clickEffect) + icons + loading + link rendering.
 *
 * @example
 * ```ts
 * export interface MyActionProps extends WeaveInteractiveProps {
 *   variant?: Variant;
 *   size?: Size;
 * }
 * ```
 */
export interface WeaveInteractiveProps extends WeaveComponentProps, WithIcons, WithLoading, WithLink {}
