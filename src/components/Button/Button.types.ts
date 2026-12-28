import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant =
  /** Crisp monochrome fill — the default, highest-emphasis action. */
  | 'default'
  /** Brand-colored fill. */
  | 'primary'
  /** Low-emphasis filled surface. */
  | 'secondary'
  /** Transparent with a hairline border. */
  | 'outline'
  /** Transparent until hovered. */
  | 'ghost'
  /** Tinted brand wash, no border. */
  | 'soft'
  /** Destructive fill. */
  | 'destructive'
  /** Alias of `destructive`, kept for backwards compatibility. */
  | 'danger'
  /** Positive/confirmation fill. */
  | 'success'
  /** Renders as an inline text link. */
  | 'link';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button. */
  variant?: ButtonVariant;
  /** Control height, padding, and font size. */
  size?: ButtonSize;
  /** Corner rounding. Defaults to the token-driven control radius. */
  radius?: ButtonRadius;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
  /** Replaces the label while `loading` is true. */
  loadingText?: ReactNode;
  /** Content rendered before the label. */
  leftIcon?: ReactNode;
  /** Content rendered after the label. */
  rightIcon?: ReactNode;
  /** Renders a square button sized for a single icon. */
  iconOnly?: boolean;
  /** Adds a resting drop shadow. */
  elevated?: boolean;
  /** Stretch the button to fill its container width. */
  fullWidth?: boolean;
  /**
   * Render the single child element instead of a `<button>`, keeping the look.
   * Use it for router links: `<Button asChild><Link to="/">Home</Link></Button>`.
   */
  asChild?: boolean;
}
