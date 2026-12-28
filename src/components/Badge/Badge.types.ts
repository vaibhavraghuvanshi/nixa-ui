import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  /** Monochrome solid fill. */
  | 'neutral'
  /** Transparent with a hairline border. */
  | 'outline';

export type BadgeSize = 'sm' | 'md' | 'lg';

export type BadgeTone =
  /** Saturated fill with inverse text. */
  | 'solid'
  /** Tinted background with colored text — quieter, best for dense UI. */
  | 'soft';

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  /** Semantic color of the badge. */
  variant?: BadgeVariant;
  /** Size of the badge. */
  size?: BadgeSize;
  /** Fill intensity. Defaults to `soft`. */
  tone?: BadgeTone;
  /** Fully rounded corners. */
  pill?: boolean;
  /** Renders a leading status dot in the current color. */
  dot?: boolean;
  /** Content rendered before the label. */
  leftIcon?: ReactNode;
  className?: string;
  children?: ReactNode;
};
