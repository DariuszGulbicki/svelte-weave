/**
 * Animation preset registries.
 *
 * Built-in reveal presets:
 *   fadeIn | slideUp | slideDown | slideLeft | slideRight | scaleIn | blurIn
 *
 * Built-in click effect presets:
 *   pulse | bounce | shake | ripple
 *
 * Add your own:
 *   import { registerRevealPreset, registerClickPreset } from 'svelte-weave';
 *
 *   // 1. Define your @keyframes + class in your own CSS:
 *   //    @keyframes my-spin-in { from { transform: rotate(-90deg); opacity: 0; } ... }
 *   //    .my-anim-spin-in { animation: my-spin-in 400ms ease both; }
 *
 *   // 2. Register the preset name → class mapping:
 *   registerRevealPreset('spinIn', { className: 'my-anim-spin-in' });
 *
 *   // 3. Use it anywhere:
 *   //    <div use:reveal={{ preset: 'spinIn' }}>...</div>
 */

export interface RevealPreset {
	/** CSS class that triggers the reveal keyframe animation. */
	className: string;
}

export interface ClickEffectPreset {
	/** CSS class that triggers the click keyframe animation. */
	className: string;
}

const revealRegistry = new Map<string, RevealPreset>([
	['fadeIn',     { className: 'sw-anim-fade-in'    }],
	['slideUp',    { className: 'sw-anim-slide-up'   }],
	['slideDown',  { className: 'sw-anim-slide-down' }],
	['slideLeft',  { className: 'sw-anim-slide-left' }],
	['slideRight', { className: 'sw-anim-slide-right'}],
	['scaleIn',    { className: 'sw-anim-scale-in'   }],
	['blurIn',     { className: 'sw-anim-blur-in'    }],
]);

const clickRegistry = new Map<string, ClickEffectPreset>([
	['pulse',  { className: 'sw-click-pulse'  }],
	['bounce', { className: 'sw-click-bounce' }],
	['shake',  { className: 'sw-click-shake'  }],
	// 'ripple' is special-cased in the clickEffect action (injects a DOM span)
]);

/** Register a custom reveal-on-scroll animation preset. */
export function registerRevealPreset(name: string, preset: RevealPreset): void {
	revealRegistry.set(name, preset);
}

/** Register a custom on-click animation preset. */
export function registerClickPreset(name: string, preset: ClickEffectPreset): void {
	clickRegistry.set(name, preset);
}

/** Resolve a reveal preset by name; falls back to `sw-anim-{name}` class convention. */
export function resolveRevealPreset(name: string): RevealPreset {
	return revealRegistry.get(name) ?? { className: `sw-anim-${name}` };
}

/** Resolve a click-effect preset by name; falls back to `sw-click-{name}` class convention. */
export function resolveClickPreset(name: string): ClickEffectPreset {
	return clickRegistry.get(name) ?? { className: `sw-click-${name}` };
}
