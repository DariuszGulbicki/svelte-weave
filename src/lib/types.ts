/**
 * Shared TypeScript types for svelte-weave components.
 * Import these in your app for full type safety:
 *   import type { ButtonProps, Variant, Size, IconInput } from 'svelte-weave';
 *
 * For building new components, prefer the engine mix-ins:
 *   import type { WeaveDisplayProps, WeaveInteractiveProps } from 'svelte-weave';
 */

import type { ComponentType, SvelteComponent } from 'svelte';
import type { WeaveInteractiveProps } from '$lib/engine/props.js';

// Re-export engine types so consumers only need to import from 'svelte-weave'
export type { WeaveComponentProps, WeaveDisplayProps, WeaveInteractiveProps, WithIcons, WithLoading, WithAnimations, WithLink } from '$lib/engine/props.js';

// Re-export theme types
export type { WeaveTheme, WeaveThemeResult } from '$lib/theme/types.js';

// Re-export look + defaults types
export type { LookDefinition, LookComponentOverrides, LooksConfig, WeaveDefaults } from '$lib/engine/index.js';

/**
 * Component size variants.
 * Controls padding, font size, and icon scale.
 */
export type Size = 'sm' | 'md' | 'lg';

/**
 * Visual style variants for interactive components.
 * - `primary`   — Main call-to-action, uses `--sw-primary` color
 * - `secondary` — Lower-emphasis action, uses `--sw-secondary` color
 * - `outline`   — Border-only style, transparent background
 * - `ghost`     — No border, transparent background, subtle hover
 * - `danger`    — Destructive action, uses `--sw-danger` color
 * - `success`   — Positive/confirmation action, uses `--sw-success` color
 * - `warning`   — Caution/advisory action, uses `--sw-warning` color
 */
export type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'warning';

/**
 * Base props shared across all svelte-weave components.
 * Every component extends this interface.
 */
export interface WeaveBaseProps {
	/** Additional CSS classes merged onto the root element. Tailwind classes work here. */
	class?: string;
	/** Inline style string applied to the root element. */
	style?: string;
	/** Whether the component is in a disabled state. */
	disabled?: boolean;
}

// ─── Icon System ──────────────────────────────────────────────────────────────

/**
 * An icon source. Three forms are accepted:
 *
 * 1. **SVG string** — raw `<svg>` markup, injected via `{@html}`.
 *    ```ts
 *    iconLeft="<svg viewBox='0 0 24 24' fill='currentColor'>...</svg>"
 *    ```
 *
 * 2. **Registered name** — a string resolved by the icon registry.
 *    Register a resolver once at startup with `registerIconResolver`.
 *    ```ts
 *    iconLeft="mdi:home"   // requires a registered resolver
 *    ```
 *
 * 3. **Svelte component** — any component that accepts `width`, `height`, and `class`
 *    props (Iconify `Icon`, Heroicons, Tabler, etc.).
 *    ```ts
 *    import HomeIcon from './HomeIcon.svelte';
 *    iconLeft={HomeIcon}
 *    ```
 *
 * ⚠️ Security: SVG strings are injected with `{@html}`. Only pass content from
 * trusted sources. Never inject arbitrary user-supplied strings.
 */
export type IconInput = string | ComponentType<SvelteComponent>;

/**
 * A synchronous resolver registered with `registerIconResolver`.
 * Receives an icon name and returns an SVG HTML string, or `null`/`undefined`
 * if the resolver doesn't recognise the name.
 *
 * @example
 * registerIconResolver((name) => myIconMap[name] ?? null);
 */
export type IconResolver = (name: string) => string | null | undefined;

/**
 * Props for the WeaveIcon component.
 */
export interface WeaveIconProps {
	/** The icon to render — SVG string, registered name, or Svelte component. */
	icon: IconInput;
	/**
	 * Width and height of the icon.
	 * - Number → pixels (`20` becomes `"20px"`)
	 * - String → any CSS unit (`"1.5rem"`, `"100%"`)
	 * - Omitted → inherits `--sw-icon-size` (default `1em`)
	 */
	size?: number | string;
	/** Additional CSS classes. */
	class?: string;
	/** Inline style string. */
	style?: string;
}

/**
 * Props for the Button component.
 *
 * **Per-button color overrides** — pass these as inline `style` to retheme a single button
 * without touching global CSS vars:
 * ```svelte
 * <Button style="--sw-btn-bg: #ff6b35; --sw-btn-bg-hover: #e55b2b; --sw-btn-color: #fff;">
 *   Custom color
 * </Button>
 * ```
 * Available per-button tokens:
 * `--sw-btn-bg`, `--sw-btn-bg-hover`, `--sw-btn-bg-active`,
 * `--sw-btn-color`, `--sw-btn-color-hover`,
 * `--sw-btn-border`, `--sw-btn-border-hover`, `--sw-btn-border-active`,
 * `--sw-btn-radius`, `--sw-btn-shadow`, `--sw-btn-shadow-hover`, `--sw-btn-font-weight`
 *
 * @example
 * <Button variant="primary" size="md" on:click={handler}>Click me</Button>
 * <Button href="/about" variant="outline">Link button</Button>
 * <Button loading variant="primary">Saving…</Button>
 * <Button square size="sm"><svelte:fragment slot="icon-left">✕</svelte:fragment></Button>
 */
// ─── Animation System ───────────────────────────────────────────────────────

/**
 * Options for the `reveal` Svelte action.
 * Controls how an element animates in when it enters the viewport.
 *
 * @example
 * ```svelte
 * <div use:reveal>Fades in on scroll</div>
 * <div use:reveal={{ preset: 'slideUp', delay: 200, once: false }}>Re-animates on re-entry</div>
 * ```
 */
export interface RevealOptions {
	/**
	 * Animation preset name.
	 * Built-ins: 'fadeIn' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scaleIn' | 'blurIn'
	 * Custom presets via `registerRevealPreset`.
	 * @default 'fadeIn'
	 */
	preset?: string;
	/** Delay in milliseconds before the animation starts. Sets `--sw-anim-delay` on the element. @default 0 */
	delay?: number;
	/** Play the animation only the first time the element enters the viewport. @default true */
	once?: boolean;
	/** IntersectionObserver threshold (0–1). How much of the element must be visible. @default 0.15 */
	threshold?: number;
}

/**
 * Flexible input for the `reveal` animation.
 * - `true` — use default `fadeIn` preset
 * - `string` — a preset name, e.g. `'slideUp'`
 * - `RevealOptions` — full control
 */
export type WeaveRevealInput = boolean | string | RevealOptions;

/**
 * Parameters for the `weaveFeatures` Svelte action.
 * Wire universal animation features onto any component's root element in one line.
 *
 * @example
 * ```svelte
 * <div use:weaveFeatures={{ reveal: 'slideUp', clickEffect: 'ripple' }}>
 * ```
 */
export interface WeaveFeaturesParams {
	/** Scroll-in animation. Pass `true` for default fade, a preset name, or full `RevealOptions`. */
	reveal?: WeaveRevealInput;
	/** Click animation preset. Built-ins: `pulse`, `bounce`, `shake`, `ripple`. */
	clickEffect?: string;
}


export interface ButtonProps extends WeaveInteractiveProps {
	/** Visual style variant. @default 'primary' */
	variant?: Variant;
	/** Size of the button. @default 'md' */
	size?: Size;
	/** HTML button type attribute. Ignored when `href` is set. @default 'button' */
	type?: 'button' | 'submit' | 'reset';
	/** Stretches the button to fill its container (width: 100%). @default false */
	fullWidth?: boolean;
	/**
	 * Renders as a square icon-button with equal padding on all sides.
	 * @default false
	 */
	square?: boolean;
	/**
	 * Applies full border-radius (pill shape). Equivalent to `style="--sw-btn-radius: 9999px"`.
	 * @default false
	 */
	rounded?: boolean;
	/**
	 * Adds a drop shadow that intensifies on hover.
	 * @default false
	 */
	shadow?: boolean;
}

// ─── Foundations ─────────────────────────────────────────────────────────────

export interface DividerProps {
	orientation?: 'horizontal' | 'vertical';
	label?: string;
	class?: string;
	style?: string;
}

export interface BadgeProps extends WeaveBaseProps {
	variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
	size?: Size;
	dot?: boolean;
}

export interface AvatarProps extends WeaveBaseProps {
	src?: string;
	alt?: string;
	initials?: string;
	size?: Size;
	square?: boolean;
}

export interface SpinnerProps extends WeaveBaseProps {
	size?: Size;
	label?: string;
}

export interface ProgressProps extends WeaveBaseProps {
	value: number;
	max?: number;
	variant?: 'primary' | 'success' | 'warning' | 'danger';
	size?: Size;
	label?: string;
	showPercent?: boolean;
	striped?: boolean;
	animated?: boolean;
}

export interface HeadingProps extends WeaveBaseProps {
	level?: 1 | 2 | 3 | 4 | 5 | 6;
	size?: 1 | 2 | 3 | 4 | 5 | 6;
	truncate?: boolean;
}

export interface TextProps extends WeaveBaseProps {
	as?: string;
	variant?: 'body' | 'lead' | 'caption' | 'overline' | 'code';
	size?: Size;
	weight?: 'normal' | 'medium' | 'semibold';
	align?: 'left' | 'center' | 'right';
	truncate?: boolean;
	muted?: boolean;
}

export interface LinkProps extends WeaveBaseProps {
	href: string;
	external?: boolean;
	underline?: 'hover' | 'always' | 'none';
	variant?: 'default' | 'muted' | 'primary';
}

// ─── Form & Inputs ────────────────────────────────────────────────────────────

export interface InputProps extends WeaveBaseProps {
	value?: string;
	type?: string;
	label?: string;
	id?: string;
	name?: string;
	placeholder?: string;
	error?: string;
	helperText?: string;
	readonly?: boolean;
	required?: boolean;
	size?: Size;
	fullWidth?: boolean;
	iconLeft?: IconInput;
	iconRight?: IconInput;
}

export interface TextareaProps extends WeaveBaseProps {
	value?: string;
	label?: string;
	id?: string;
	name?: string;
	placeholder?: string;
	error?: string;
	helperText?: string;
	readonly?: boolean;
	required?: boolean;
	rows?: number;
	autoResize?: boolean;
	size?: Size;
	fullWidth?: boolean;
}

export interface CheckboxProps extends WeaveBaseProps {
	checked?: boolean;
	indeterminate?: boolean;
	label?: string;
	id?: string;
	name?: string;
	value?: string;
	error?: string;
	helperText?: string;
	size?: Size;
}

export interface RadioGroupProps extends WeaveBaseProps {
	value?: string;
	name: string;
	size?: Size;
	orientation?: 'vertical' | 'horizontal';
	label?: string;
	error?: string;
	helperText?: string;
}

export interface RadioProps extends WeaveBaseProps {
	value: string;
	label?: string;
}

export interface SwitchProps extends WeaveBaseProps {
	checked?: boolean;
	label?: string;
	id?: string;
	name?: string;
	size?: Size;
}

export interface SelectOption {
	value: string;
	label: string;
	disabled?: boolean;
}

export interface SelectProps extends WeaveBaseProps {
	value?: string;
	options?: SelectOption[];
	label?: string;
	id?: string;
	name?: string;
	placeholder?: string;
	required?: boolean;
	error?: string;
	helperText?: string;
	size?: Size;
	fullWidth?: boolean;
}

// ─── Feedback & Status ────────────────────────────────────────────────────────

export interface AlertProps extends WeaveBaseProps {
	variant?: 'info' | 'success' | 'warning' | 'danger';
	title?: string;
	dismissible?: boolean;
}

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
	id: string;
	variant: ToastVariant;
	message: string;
	title?: string;
	duration: number;
}

export interface ToastContainerProps {
	position?: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
	class?: string;
}

export interface TooltipProps extends WeaveBaseProps {
	content: string;
	placement?: 'top' | 'bottom' | 'left' | 'right';
	delay?: number;
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface TabsProps extends WeaveBaseProps {
	active?: string;
	variant?: 'underline' | 'pills';
	fullWidth?: boolean;
}

export interface TabProps extends WeaveBaseProps {
	id: string;
	disabled?: boolean;
}

export interface TabPanelProps extends WeaveBaseProps {
	id: string;
}

export interface BreadcrumbItem {
	label: string;
	href?: string;
}

export interface BreadcrumbsProps extends WeaveBaseProps {
	items: BreadcrumbItem[];
	separator?: string;
}

export interface PaginationProps extends WeaveBaseProps {
	page?: number;
	total: number;
	perPage?: number;
	siblings?: number;
	showEdges?: boolean;
	size?: Size;
}

export interface MenuProps extends WeaveBaseProps {
	open?: boolean;
	placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';
}

export interface MenuItemProps extends WeaveBaseProps {
	href?: string;
	variant?: 'default' | 'danger';
}

// ─── Data Display ─────────────────────────────────────────────────────────────

export interface CardProps extends WeaveBaseProps {
	padded?: boolean;
	bordered?: boolean;
	shadow?: 'none' | 'sm' | 'md' | 'lg';
	hoverable?: boolean;
	as?: string;
	href?: string;
}

export interface TableColumn {
	key: string;
	label: string;
	align?: 'left' | 'center' | 'right';
	sortable?: boolean;
}

export interface TableProps extends WeaveBaseProps {
	columns: TableColumn[];
	rows: Record<string, unknown>[];
	sortKey?: string;
	sortDir?: 'asc' | 'desc';
	striped?: boolean;
	hoverable?: boolean;
	bordered?: boolean;
	compact?: boolean;
	stickyHeader?: boolean;
	caption?: string;
}

export interface AccordionProps extends WeaveBaseProps {
	multiple?: boolean;
}

export interface AccordionItemProps extends WeaveBaseProps {
	id: string;
	title: string;
	disabled?: boolean;
}

// ─── Overlays & Layout ────────────────────────────────────────────────────────

export interface ModalProps extends WeaveBaseProps {
	open?: boolean;
	title?: string;
	description?: string;
	closable?: boolean;
	size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export interface DrawerProps extends WeaveBaseProps {
	open?: boolean;
	title?: string;
	side?: 'left' | 'right' | 'top' | 'bottom';
	closable?: boolean;
	size?: string;
}

export interface PopoverProps extends WeaveBaseProps {
	open?: boolean;
	placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'right' | 'left';
}

// ─── Theme System ─────────────────────────────────────────────────────────────────────

/** The three theme modes the user can select. */
export type Theme = 'light' | 'dark' | 'system';

/** The actual resolved theme after system preference is evaluated. */
export type ResolvedTheme = 'light' | 'dark';

/** Props for the ThemeToggle component. */
export interface ThemeToggleProps extends WeaveBaseProps {
	/** Button size. @default 'md' */
	size?: Size;
	/**
	 * When true, the toggle cycles: light → dark → system.
	 * When false (default), it simply toggles between light and dark.
	 */
	showSystem?: boolean;
}
