import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type FlexOwnProps = {
  /** Element or component to render instead of the default. */
  as?: ElementType;
  /** Direction the children run in. */
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  /** Alignment on the cross axis. */
  align?: CSSProperties['alignItems'];
  /** Alignment on the main axis. */
  justify?: CSSProperties['justifyContent'];
  /** Let children wrap onto more lines. */
  wrap?: CSSProperties['flexWrap'];
  /** Space between children, as a step of the spacing scale. */
  gap?: SpaceToken;
  /** Use `inline-flex`. */
  inline?: boolean;
  /** Extra classes for the outermost element. */
  className?: string;
  /** Inline styles for the outermost element. */
  style?: CSSProperties;
  children?: ReactNode;
};

export type FlexProps<E extends ElementType = 'div'> = FlexOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof FlexOwnProps>;
