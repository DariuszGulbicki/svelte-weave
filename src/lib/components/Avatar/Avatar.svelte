<script lang="ts">
	import type { AvatarProps } from '$lib/types.js';
	import { cn } from '$lib/utils.js';

	type $$Props = AvatarProps & { [key: string]: unknown };

	export let src: AvatarProps['src'] = undefined;
	export let alt = '';
	export let initials: AvatarProps['initials'] = undefined;
	export let size: NonNullable<AvatarProps['size']> = 'md';
	export let square = false;
	export let style: string | undefined = undefined;

	let className: string | undefined = undefined;
	export { className as class };

	let imgError = false;

	$: classes = cn('sw-avatar', `sw-avatar--${size}`, square && 'sw-avatar--square', className);
	$: showImg = !!src && !imgError;
	$: showInitials = !showImg && !!initials;
</script>

<span class={classes} {style} aria-label={alt || undefined} role={alt ? 'img' : undefined} {...$$restProps}>
	{#if showImg}
		<img src={src} {alt} class="sw-avatar__img" on:error={() => (imgError = true)} />
	{:else if showInitials}
		<span class="sw-avatar__initials" aria-hidden="true">{initials}</span>
	{:else}
		<svg class="sw-avatar__fallback" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
		</svg>
	{/if}
</span>

<style>
	.sw-avatar {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--sw-avatar-radius, 9999px);
		background: var(--sw-avatar-bg, var(--sw-secondary));
		color: var(--sw-avatar-color, var(--sw-secondary-foreground));
		overflow: hidden;
		flex-shrink: 0;
		font-size: var(--sw-avatar-font-size, 0.875em);
		font-weight: var(--sw-font-weight-medium);
		user-select: none;
		vertical-align: middle;
	}

	.sw-avatar--sm { width: var(--sw-avatar-size-sm, 1.75rem); height: var(--sw-avatar-size-sm, 1.75rem); }
	.sw-avatar--md { width: var(--sw-avatar-size-md, 2.5rem);  height: var(--sw-avatar-size-md, 2.5rem); }
	.sw-avatar--lg { width: var(--sw-avatar-size-lg, 3.5rem);  height: var(--sw-avatar-size-lg, 3.5rem); }

	.sw-avatar--square { border-radius: var(--sw-radius); }

	.sw-avatar__img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.sw-avatar__fallback {
		width: 60%;
		height: 60%;
		opacity: 0.5;
	}

	.sw-avatar__initials {
		text-transform: uppercase;
		letter-spacing: 0.02em;
	}
</style>
