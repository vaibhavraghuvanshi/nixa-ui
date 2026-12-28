import type { ElementType } from 'react';
import { Children, forwardRef, isValidElement } from 'react';
import { cn } from '../../utils/cn';
import { mergeStyles } from '../../utils/compose';
import { spaceVar, type SpaceToken } from '../../types/common';
import type { StackProps, StackOwnProps } from './Stack.types';
import type { PolymorphicComponent } from '../../types/common';
import styles from './Stack.module.css';

const defaultElement = 'div';

export const Stack = forwardRef(
  <E extends ElementType = typeof defaultElement>(
    {
      as,
      direction = 'column',
      gap,
      align,
      justify,
      wrap = false,
      dividers = false,
      className,
      style,
      children,
      ...rest
    }: StackProps<E>,
    ref: React.ForwardedRef<Element>,
  ) => {
    const Component = (as ?? defaultElement) as ElementType;
    const isRow = direction === 'row' || direction === 'row-reverse';

    const inlineStyle = mergeStyles(
      {
        flexDirection: direction,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? 'wrap' : undefined,
        gap: spaceVar(gap as SpaceToken | undefined),
      },
      style,
    );

    const childArray = Children.toArray(children).filter(isValidElement);

    const content = dividers
      ? childArray.flatMap((child, index) => {
          const items = [child];
          if (index < childArray.length - 1) {
            items.push(
              <hr
                key={`divider-${index}`}
                className={cn(
                  styles.divider,
                  isRow ? styles.dividerVertical : styles.dividerHorizontal,
                )}
                aria-hidden="true"
              />,
            );
          }
          return items;
        })
      : children;

    return (
      <Component ref={ref} className={cn(styles.stack, className)} style={inlineStyle} {...rest}>
        {content}
      </Component>
    );
  },
) as PolymorphicComponent<'div', StackOwnProps>;

Stack.displayName = 'Stack';

export type { StackProps } from './Stack.types';
