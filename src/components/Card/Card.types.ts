import type { ComponentPropsWithoutRef, HTMLAttributes, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type CardPadding = SpaceToken | 'none';

export type CardVariant =
  /** Hairline border on the base surface. */
  | 'outlined'
  /** Border plus a resting drop shadow. */
  | 'elevated'
  /** Muted surface, no border. */
  | 'filled'
  /** Translucent surface with a backdrop blur. */
  | 'glass';

export type CardRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Surface treatment of the card. */
  variant?: CardVariant;
  /** Corner rounding. */
  radius?: CardRadius;
  /** Lifts the card and strengthens its border on hover. */
  hoverable?: boolean;
  /** Renders a border. Ignored when `variant` is `filled` or `glass`. */
  border?: boolean;
  /** Resting elevation. `true` is equivalent to `'md'`. */
  shadow?: boolean | 'sm' | 'md' | 'lg';
  /** Uniform padding from the spacing scale. */
  padding?: CardPadding;
  /**
   * Render the single child element as the card. Makes a whole card a link:
   * `<Card asChild hoverable><a href="/plan">…</a></Card>`.
   */
  asChild?: boolean;
  className?: string;
  children?: ReactNode;
};

export type CardHeaderProps = HTMLAttributes<HTMLDivElement> & {
  /** Adds a divider below the header. */
  divided?: boolean;
  className?: string;
  children?: ReactNode;
};

export type CardBodyProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
  children?: ReactNode;
};

export type CardFooterProps = HTMLAttributes<HTMLDivElement> & {
  /** Adds a divider above the footer. */
  divided?: boolean;
  /** Horizontal alignment of footer content. */
  align?: 'start' | 'center' | 'end' | 'between';
  className?: string;
  children?: ReactNode;
};

export type CardSectionProps = ComponentPropsWithoutRef<'div'>;
