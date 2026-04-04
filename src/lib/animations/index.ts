// Actions
export { reveal, clickEffect, weaveFeatures } from './actions.js';
export type { WeaveRevealInput, WeaveFeaturesParams } from './actions.js';

// Preset registry
export {
	registerRevealPreset,
	registerClickPreset,
	resolveRevealPreset,
	resolveClickPreset,
} from './presets.js';

export type { RevealPreset, ClickEffectPreset } from './presets.js';
