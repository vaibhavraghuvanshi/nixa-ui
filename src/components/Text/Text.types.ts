import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';

export type TextSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type TextColor =
  | 'default'
  | 'secondary'
  | 'muted'
  | 'subtle'
  | 'inverse'
  | 'danger'
  | 'success'
  | 'warning'
  | 'info';
export type TextAlign = CSSProperties['textAlign'];

export type TextOwnProps = {
  /** Element or component to render instead of the default. */
  as?: ElementType;
  /** Step of the type scale. */
  size?: TextSize;
  /** Font weight. */
  weight?: TextWeight;
  /** Text colour from the theme. */
  color?: TextColor;
  /** Text alignment. */
  align?: TextAlign;
  /** Cut to one line with an ellipsis. */
  truncate?: boolean;
  /** Cut after this many lines with an ellipsis. */
  lineClamp?: number;
  /** Use the monospaced family. */
  mono?: boolean;
  /** Extra classes for the outermost element. */
  className?: string;
  children?: ReactNode;
};

export type TextProps<E extends ElementType = 'p'> = TextOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof TextOwnProps>;
