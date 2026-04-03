/**
 * svelte-weave Icon System
 * =========================
 *
 * A framework-agnostic icon subsystem for svelte-weave components.
 * Compatible with Iconify, Heroicons, Tabler Icons, and any custom icon set.
 *
 * @example — Quick start
 * ```svelte
 * <script>
 *   import { WeaveIcon, registerIconResolver } from 'svelte-weave';
 *
 *   // 1. Register once at app startup (optional — only for name-based icons)
 *   registerIconResolver((name) => myIconMap[name] ?? null);
 * </script>
 *
 * <!-- SVG string -->
 * <WeaveIcon icon="<svg viewBox='0 0 24 24'>...</svg>" />
 *
 * <!-- Registered name (requires resolver) -->
 * <WeaveIcon icon="mdi:home" size={20} />
 *
 * <!-- Svelte component (Iconify, Heroicons, Tabler, etc.) -->
 * <WeaveIcon icon={HomeIcon} size="1.25rem" />
 * ```
 */

// ── Component ──────────────────────────────────────────────────────────────
export { default as WeaveIcon } from './WeaveIcon.svelte';

// ── Registry ──────────────────────────────────────────────────────────────
export {
	registerIconResolver,
	unregisterIconResolver,
	clearIconResolvers,
	resolveIcon
} from './registry.js';
