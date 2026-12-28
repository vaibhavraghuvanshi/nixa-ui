import type { ElementType, ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react';
import type { SpaceToken } from '../../types/common';

export type FlexOwnProps = {
  as?: ElementType;
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: CSSProperties['flexWrap'];
  gap?: SpaceToken;
  inline?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export type FlexProps<E extends ElementType = 'div'> = FlexOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof FlexOwnProps>;
