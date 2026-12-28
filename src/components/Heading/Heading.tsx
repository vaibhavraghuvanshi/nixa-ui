import type { ElementType } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { HeadingProps, HeadingLevel, HeadingOwnProps } from './Heading.types';
import type { PolymorphicComponent } from '../../types/common';
import { headingSizeFromLevel } from './Heading.types';
import styles from './Heading.module.css';

const defaultElement = 'h2';

const sizeClassMap = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
  xl: styles.xl,
  '2xl': styles.xl2,
  '3xl': styles.xl3,
} as const;

export const Heading = forwardRef(
  <E extends ElementType = typeof defaultElement>(
    {
      as = defaultElement,
      size,
      weight = 'semibold',
      className,
      children,
      ...rest
    }: HeadingProps<E>,
    ref: React.ForwardedRef<Element>,
  ) => {
    const Component = as as ElementType;
    const resolvedSize = size ?? headingSizeFromLevel[as as HeadingLevel];

    return (
      <Component
        ref={ref}
        className={cn(styles.heading, sizeClassMap[resolvedSize], styles[weight], className)}
        {...rest}
      >
        {children}
      </Component>
    );
  },
) as PolymorphicComponent<'h2', HeadingOwnProps, HeadingLevel>;

Heading.displayName = 'Heading';

export type { HeadingProps, HeadingLevel, HeadingSize, HeadingWeight } from './Heading.types';
