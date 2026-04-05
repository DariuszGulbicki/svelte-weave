// ─── Components ──────────────────────────────────────────────────────────────

// Foundations
export { Button }        from './components/Button/index.js';
export { Divider }       from './components/Divider/index.js';
export { Badge }         from './components/Badge/index.js';
export { Avatar }        from './components/Avatar/index.js';
export { Spinner }       from './components/Spinner/index.js';
export { Progress }      from './components/Progress/index.js';
export { Heading }       from './components/Heading/index.js';
export { Text }          from './components/Text/index.js';
export { Link }          from './components/Link/index.js';

// Form & Inputs
export { Input }         from './components/Input/index.js';
export { Textarea }      from './components/Textarea/index.js';
export { Checkbox }      from './components/Checkbox/index.js';
export { RadioGroup, Radio } from './components/Radio/index.js';
export { Switch }        from './components/Switch/index.js';
export { Select }        from './components/Select/index.js';

// Feedback & Status
export { Alert }         from './components/Alert/index.js';
export { toast, ToastContainer } from './components/Toast/index.js';
export { Tooltip }       from './components/Tooltip/index.js';

// Navigation
export { Tabs, Tab, TabPanel } from './components/Tabs/index.js';
export { Breadcrumbs }   from './components/Breadcrumbs/index.js';
export { Pagination }    from './components/Pagination/index.js';
export { Menu, MenuItem } from './components/Menu/index.js';

// Data Display
export { Card }          from './components/Card/index.js';
export { Table }         from './components/Table/index.js';
export { Accordion, AccordionItem } from './components/Accordion/index.js';

// Overlays & Layout
export { Modal }         from './components/Modal/index.js';
export { Drawer }        from './components/Drawer/index.js';
export { Popover }       from './components/Popover/index.js';

// ─── Theme system ─────────────────────────────────────────────────────────────
export { theme, resolvedTheme, themeScript, ThemeToggle, WeaveThemeProvider, createTheme, themes } from './theme/index.js';

// ─── Icon system ──────────────────────────────────────────────────────────
export { WeaveIcon, registerIconResolver, unregisterIconResolver, clearIconResolvers, resolveIcon } from './icons/index.js';

// ─── Animation system ────────────────────────────────────────────────────────
export { reveal, clickEffect, weaveFeatures, registerRevealPreset, registerClickPreset, resolveRevealPreset, resolveClickPreset } from './animations/index.js';

// ─── Component engine ─────────────────────────────────────────────────────────
// Utilities and base types for building custom components on top of svelte-weave
export { buildClass, WeaveBase } from './engine/index.js';
// Look registry
export { registerLook, resolveLook, resolveLookProps, defineLooksConfig, applyLooksConfig } from './engine/index.js';
// Defaults system
export { setWeaveDefaults, getWeaveDefaults, resolveDefaultLook } from './engine/index.js';
// Defaults provider component
export { WeaveDefaultsProvider } from './components/WeaveDefaultsProvider/index.js';

// ─── Types ────────────────────────────────────────────────────────────────
export type {
	Size, Variant, WeaveBaseProps, IconInput, IconResolver, WeaveIconProps, RevealOptions,
	WeaveRevealInput, WeaveFeaturesParams,
	// Engine mix-ins (for building custom components)
	WeaveComponentProps, WeaveDisplayProps, WeaveInteractiveProps, WithIcons, WithLoading, WithAnimations, WithLink,
	// Look system
	LookDefinition, LookComponentOverrides, LooksConfig, WeaveDefaults,
	// Foundations
	DividerProps, BadgeProps, AvatarProps, SpinnerProps, ProgressProps,
	HeadingProps, TextProps, LinkProps,
	// Form & Inputs
	InputProps, TextareaProps, CheckboxProps,
	RadioGroupProps, RadioProps, SwitchProps, SelectProps, SelectOption,
	// Feedback & Status
	AlertProps, ToastVariant, ToastItem, ToastContainerProps, TooltipProps,
	// Navigation
	TabsProps, TabProps, TabPanelProps,
	BreadcrumbsProps, BreadcrumbItem, PaginationProps, MenuProps, MenuItemProps,
	// Data Display
	CardProps, TableProps, TableColumn, AccordionProps, AccordionItemProps,
	// Overlays & Layout
	ModalProps, DrawerProps, PopoverProps,
	// Theme
	Theme, ResolvedTheme, ThemeToggleProps, WeaveTheme, WeaveThemeResult,
	// Button
	ButtonProps,
} from './types.js';
export type { RevealPreset, ClickEffectPreset } from './animations/index.js';

// ─── Utilities ───────────────────────────────────────────────────────────────
export { cn, clickOutside } from './utils.js';

// ─── Notes ───────────────────────────────────────────────────────────────────
// CSS is NOT auto-imported to avoid style conflicts with existing apps.
//
// Option A — import the stylesheet once in your app root:
//   import 'svelte-weave/styles';
//
// Option B — use the Tailwind plugin (sets the same --sw-* vars via addBase):
//   import weavePlugin from 'svelte-weave/tailwind';
//   export default { plugins: [weavePlugin] }; // tailwind.config.js
