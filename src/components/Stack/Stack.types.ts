import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type StackOwnProps = {
  as?: ElementType;
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  gap?: SpaceToken;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  /** Move children to a new line when they run out of room. */
  wrap?: boolean;
  /** Draw a line between children; `gap` becomes the space on each side of it. */
  dividers?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export type StackProps<E extends ElementType = 'div'> = StackOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof StackOwnProps>;
