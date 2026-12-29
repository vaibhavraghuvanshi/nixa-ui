import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type GridOwnProps = {
  /** Element or component to render instead of the default. */
  as?: ElementType;
  /** Number of equal columns, or a `grid-template-columns` value. */
  columns?: number | string;
  /** Fit as many columns of at least this width as there is room for. Overrides `columns`. */
  minChildWidth?: string;
  /** Number of rows, or a `grid-template-rows` value. */
  rows?: number | string;
  /** Space between children, as a step of the spacing scale. */
  gap?: SpaceToken;
  /** Space between columns. */
  columnGap?: SpaceToken;
  /** Space between rows. */
  rowGap?: SpaceToken;
  /** A `grid-template-areas` value. */
  areas?: string;
  /** Extra classes for the outermost element. */
  className?: string;
  /** Inline styles for the outermost element. */
  style?: CSSProperties;
  children?: ReactNode;
};

export type GridProps<E extends ElementType = 'div'> = GridOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof GridOwnProps>;
