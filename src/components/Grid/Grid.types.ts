import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type GridOwnProps = {
  as?: ElementType;
  /** Number of equal columns, or a `grid-template-columns` value. */
  columns?: number | string;
  /** Fit as many columns of at least this width as there is room for. Overrides `columns`. */
  minChildWidth?: string;
  rows?: number | string;
  gap?: SpaceToken;
  columnGap?: SpaceToken;
  rowGap?: SpaceToken;
  areas?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export type GridProps<E extends ElementType = 'div'> = GridOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof GridOwnProps>;
