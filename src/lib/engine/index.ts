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

// ── Look registry ─────────────────────────────────────────────────────────────
export { registerLook, resolveLook, resolveLookProps, defineLooksConfig, applyLooksConfig } from './looks.js';
export type { LookDefinition, LookComponentOverrides, LooksConfig } from './looks.js';

// ── Defaults system ───────────────────────────────────────────────────────────
export { setWeaveDefaults, getWeaveDefaults, resolveDefaultLook, SW_DEFAULTS_CTX_KEY } from './defaults.js';
export type { WeaveDefaults } from './defaults.js';

// ── Prop mix-ins and bundles ──────────────────────────────────────────────────
export type {
	WeaveBaseProps,
	WithIcons,
	WithLoading,
	WithAnimations,
	WithLink,
	WeaveComponentProps,
	WeaveDisplayProps,
	WeaveInteractiveProps,
} from './props.js';
