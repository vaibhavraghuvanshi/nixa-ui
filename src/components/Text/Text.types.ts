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
  as?: ElementType;
  size?: TextSize;
  weight?: TextWeight;
  color?: TextColor;
  align?: TextAlign;
  /** Cut to one line with an ellipsis. */
  truncate?: boolean;
  /** Cut after this many lines with an ellipsis. */
  lineClamp?: number;
  /** Use the monospaced family. */
  mono?: boolean;
  className?: string;
  children?: ReactNode;
};

export type TextProps<E extends ElementType = 'p'> = TextOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof TextOwnProps>;
