/**
 * svelte-weave Component Engine
 * ================================
 * Utilities and types for building on top of svelte-weave.
 *
 * ```ts
 * import { buildClass, WeaveBase, type WeaveDisplayProps, type WeaveInteractiveProps } from 'svelte-weave';
 * ```
 */

// ── Class builder ─────────────────────────────────────────────────────────────
export { buildClass } from './class.js';

// ── Render wrapper ────────────────────────────────────────────────────────────
export { default as WeaveBase } from './WeaveBase.svelte';

// ── Prop mix-ins and bundles ──────────────────────────────────────────────────
export type {
	WeaveBaseProps,
	WithIcons,
	WithLoading,
	WithAnimations,
	WithLink,	WeaveComponentProps,	WeaveDisplayProps,
	WeaveInteractiveProps,
} from './props.js';
