import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type StackOwnProps = {
  /** Element or component to render instead of the default. */
  as?: ElementType;
  /** Direction the children run in. */
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  /** Space between children, as a step of the spacing scale. */
  gap?: SpaceToken;
  /** Alignment on the cross axis. */
  align?: CSSProperties['alignItems'];
  /** Alignment on the main axis. */
  justify?: CSSProperties['justifyContent'];
  /** Move children to a new line when they run out of room. */
  wrap?: boolean;
  /** Draw a line between children; `gap` becomes the space on each side of it. */
  dividers?: boolean;
  /** Extra classes for the outermost element. */
  className?: string;
  /** Inline styles for the outermost element. */
  style?: CSSProperties;
  children?: ReactNode;
};

export type StackProps<E extends ElementType = 'div'> = StackOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof StackOwnProps>;
