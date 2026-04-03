// Actions
export { reveal, clickEffect } from './actions.js';

// Preset registry
export {
	registerRevealPreset,
	registerClickPreset,
	resolveRevealPreset,
	resolveClickPreset,
} from './presets.js';

export type { RevealPreset, ClickEffectPreset } from './presets.js';
