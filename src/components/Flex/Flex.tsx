import type { ElementType } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { mergeStyles } from '../../utils/compose';
import { spaceVar, type SpaceToken } from '../../types/common';
import type { FlexProps, FlexOwnProps } from './Flex.types';
import type { PolymorphicComponent } from '../../types/common';
import styles from './Flex.module.css';

const defaultElement = 'div';

export const Flex = forwardRef(
  <E extends ElementType = typeof defaultElement>(
    {
      as,
      direction = 'row',
      align,
      justify,
      wrap,
      gap,
      inline = false,
      className,
      style,
      children,
      ...rest
    }: FlexProps<E>,
    ref: React.ForwardedRef<Element>,
  ) => {
    const Component = (as ?? defaultElement) as ElementType;

    const inlineStyle = mergeStyles(
      {
        flexDirection: direction,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap,
        gap: spaceVar(gap as SpaceToken | undefined),
      },
      style,
    );

    return (
      <Component
        ref={ref}
        className={cn(styles.flex, inline && styles.inline, className)}
        style={inlineStyle}
        {...rest}
      >
        {children}
      </Component>
    );
  },
) as PolymorphicComponent<'div', FlexOwnProps>;

Flex.displayName = 'Flex';

export type { FlexProps } from './Flex.types';
