import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';

export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type HeadingSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
export type HeadingWeight = 'regular' | 'medium' | 'semibold' | 'bold';

export type HeadingOwnProps = {
  /** Element or component to render instead of the default. */
  as?: HeadingLevel;
  /** Visual size, whatever the level. */
  size?: HeadingSize;
  /** Font weight. */
  weight?: HeadingWeight;
  /** Extra classes for the outermost element. */
  className?: string;
  children?: ReactNode;
};

export type HeadingProps<E extends ElementType = 'h2'> = HeadingOwnProps &
  Omit<ComponentPropsWithoutRef<E>, keyof HeadingOwnProps>;

export const headingSizeFromLevel: Record<HeadingLevel, HeadingSize> = {
  h1: '3xl',
  h2: '2xl',
  h3: 'xl',
  h4: 'lg',
  h5: 'md',
  h6: 'sm',
};
