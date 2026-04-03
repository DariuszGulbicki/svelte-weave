/**
 * Toast store — call these methods anywhere in your app:
 *
 *   import { toast } from 'svelte-weave';
 *   toast.success('Saved!');
 *   toast.error('Something went wrong');
 *   toast.info('Update available', 6000);
 *   toast.dismiss(id);
 */
import { writable } from 'svelte/store';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
	id: string;
	variant: ToastVariant;
	message: string;
	title?: string;
	duration: number;
}

function createToastStore() {
	const { subscribe, update } = writable<ToastItem[]>([]);

	function add(variant: ToastVariant, message: string, duration = 4000, title?: string): string {
		const id = Math.random().toString(36).slice(2);
		update((toasts) => [...toasts, { id, variant, message, title, duration }]);
		if (duration > 0) setTimeout(() => dismiss(id), duration);
		return id;
	}

	function dismiss(id: string) {
		update((toasts) => toasts.filter((t) => t.id !== id));
	}

	return {
		subscribe,
		success: (msg: string, duration?: number, title?: string) => add('success', msg, duration, title),
		error:   (msg: string, duration?: number, title?: string) => add('error',   msg, duration, title),
		warning: (msg: string, duration?: number, title?: string) => add('warning', msg, duration, title),
		info:    (msg: string, duration?: number, title?: string) => add('info',    msg, duration, title),
		dismiss,
		clear: () => update(() => []),
	};
}

export const toast = createToastStore();
