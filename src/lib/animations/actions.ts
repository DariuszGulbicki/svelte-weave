/**
 * Svelte actions for the svelte-weave animation framework.
 *
 * reveal — animate an element in when it enters the viewport.
 * clickEffect — play a short animation on every click.
 *
 * Both are edge-safe: they no-op during SSR and skip on prefers-reduced-motion.
 */

import { BROWSER } from 'esm-env';
import { resolveRevealPreset, resolveClickPreset } from './presets.js';
import type { RevealOptions, WeaveRevealInput, WeaveFeaturesParams } from '$lib/types.js';

export type { WeaveRevealInput, WeaveFeaturesParams };

// ─── reveal ──────────────────────────────────────────────────────────────────

/**
 * Svelte action: animate an element in when it scrolls into the viewport.
 *
 * @example
 * ```svelte
 * <div use:reveal>Fades in on scroll (default: fadeIn)</div>
 * <div use:reveal={{ preset: 'slideUp', delay: 150 }}>Slides up</div>
 * <div use:reveal={{ preset: 'scaleIn', once: false }}>Re-animates on re-entry</div>
 * ```
 */
export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	if (!BROWSER) return {};

	// Respect user's motion preference — skip entirely if reduced-motion is set
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return {};

	let { preset = 'fadeIn', delay = 0, once = true, threshold = 0.15 } = options;

	let currentClass = resolveRevealPreset(preset).className;

	// Hide the element before the observer fires to prevent a flash
	node.style.opacity = '0';
	if (delay) node.style.setProperty('--sw-anim-delay', `${delay}ms`);

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.style.opacity = '';
					node.classList.add(currentClass);
					if (once) observer.unobserve(node);
				} else if (!once) {
					// Re-hide when the element leaves the viewport, so it re-animates on re-entry
					node.classList.remove(currentClass);
					node.style.opacity = '0';
				}
			}
		},
		{ threshold }
	);

	observer.observe(node);

	return {
		update(newOptions: RevealOptions = {}) {
			const newPreset = newOptions.preset ?? 'fadeIn';
			const newClass  = resolveRevealPreset(newPreset).className;

			if (newClass !== currentClass) {
				node.classList.remove(currentClass);
				currentClass = newClass;
			}

			const newDelay = newOptions.delay ?? 0;
			if (newDelay) {
				node.style.setProperty('--sw-anim-delay', `${newDelay}ms`);
			} else {
				node.style.removeProperty('--sw-anim-delay');
			}

			once      = newOptions.once      ?? true;
			threshold = newOptions.threshold ?? 0.15;
			preset    = newPreset;
		},

		destroy() {
			observer.disconnect();
			node.style.opacity = '';
			node.style.removeProperty('--sw-anim-delay');
			node.classList.remove(currentClass);
		}
	};
}


// ─── clickEffect ─────────────────────────────────────────────────────────────

/**
 * Svelte action: play a short animation every time the element is clicked.
 *
 * @example
 * ```svelte
 * <button use:clickEffect="pulse">Click me</button>
 * <button use:clickEffect="ripple">Material ripple</button>
 * <Button clickEffect="bounce">Bounce</Button>
 * ```
 *
 * Presets: pulse | bounce | shake | ripple
 * Custom:  registerClickPreset('myFx', { className: 'my-click-class' })
 */
export function clickEffect(node: HTMLElement, preset?: string) {
	if (!BROWSER) return {};

	let currentPreset = preset;

	function handleClick(event: MouseEvent) {
		if (!currentPreset) return;

		if (currentPreset === 'ripple') {
			createRipple(node, event);
			return;
		}

		const { className } = resolveClickPreset(currentPreset);

		// Remove and force reflow to allow re-triggering on rapid clicks
		node.classList.remove(className);
		// eslint-disable-next-line @typescript-eslint/no-unused-expressions
		void node.offsetWidth;
		node.classList.add(className);

		node.addEventListener(
			'animationend',
			() => node.classList.remove(className),
			{ once: true }
		);
	}

	node.addEventListener('click', handleClick);

	return {
		update(newPreset?: string) {
			currentPreset = newPreset;
		},
		destroy() {
			node.removeEventListener('click', handleClick);
		}
	};
}


// ─── Ripple helper ───────────────────────────────────────────────────────────

function createRipple(node: HTMLElement, event: MouseEvent) {
	const rect = node.getBoundingClientRect();
	const size = Math.max(rect.width, rect.height);

	const ripple = document.createElement('span');
	ripple.className = 'sw-ripple';
	ripple.style.width  = `${size}px`;
	ripple.style.height = `${size}px`;
	ripple.style.left   = `${event.clientX - rect.left - size / 2}px`;
	ripple.style.top    = `${event.clientY - rect.top  - size / 2}px`;

	// Remove any lingering ripples before adding a new one (fast double-clicks)
	node.querySelectorAll('.sw-ripple').forEach((r) => r.remove());
	node.appendChild(ripple);

	ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
}


// ─── weaveFeatures ────────────────────────────────────────────────────────────

/**
 * Compound Svelte action that wires ALL universal svelte-weave features onto
 * any element in a single line. Currently: `reveal` + `clickEffect`.
 *
 * This is the canonical way to make a new component animation-ready:
 * ```svelte
 * <div use:weaveFeatures={features} ...>
 * ```
 * where `features` is a `$:`-reactive `WeaveFeaturesParams` object.
 *
 * @example
 * ```svelte
 * $: features = { reveal, clickEffect } satisfies WeaveFeaturesParams;
 * <div use:weaveFeatures={features}>
 * ```
 */
export function weaveFeatures(node: HTMLElement, params: WeaveFeaturesParams = {}) {
	if (!BROWSER) return {};

	type ActionHandle = { update?: (v: unknown) => void; destroy?: () => void };
	let revealHandle: ActionHandle | undefined;
	let clickHandle: ActionHandle | undefined;

	function resolveRevealOptions(r: WeaveRevealInput): RevealOptions {
		if (r === true) return {};
		if (typeof r === 'string') return { preset: r };
		return r as RevealOptions;
	}

	function setup(p: WeaveFeaturesParams) {
		revealHandle?.destroy?.();
		clickHandle?.destroy?.();
		revealHandle = undefined;
		clickHandle = undefined;
		if (p.reveal) revealHandle = reveal(node, resolveRevealOptions(p.reveal)) as ActionHandle;
		if (p.clickEffect) clickHandle = clickEffect(node, p.clickEffect) as ActionHandle;
	}

	setup(params);

	return {
		update(newParams: WeaveFeaturesParams = {}) {
			setup(newParams);
		},
		destroy() {
			revealHandle?.destroy?.();
			clickHandle?.destroy?.();
		}
	};
}
