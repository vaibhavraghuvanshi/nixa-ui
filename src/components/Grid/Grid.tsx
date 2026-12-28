import type { ElementType } from 'react';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { mergeStyles } from '../../utils/compose';
import { spaceVar, type SpaceToken } from '../../types/common';
import type { GridProps, GridOwnProps } from './Grid.types';
import type { PolymorphicComponent } from '../../types/common';
import styles from './Grid.module.css';

const defaultElement = 'div';

function gridTemplate(value?: number | string): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return `repeat(${value}, 1fr)`;
  return value;
}

export const Grid = forwardRef(
  <E extends ElementType = typeof defaultElement>(
    {
      as,
      columns,
      minChildWidth,
      rows,
      gap,
      columnGap,
      rowGap,
      areas,
      className,
      style,
      children,
      ...rest
    }: GridProps<E>,
    ref: React.ForwardedRef<Element>,
  ) => {
    const Component = (as ?? defaultElement) as ElementType;

    const inlineStyle = mergeStyles(
      {
        gridTemplateColumns: minChildWidth
          ? `repeat(auto-fit, minmax(min(${minChildWidth}, 100%), 1fr))`
          : gridTemplate(columns),
        gridTemplateRows: gridTemplate(rows),
        gap: spaceVar(gap as SpaceToken | undefined),
        columnGap: spaceVar(columnGap as SpaceToken | undefined),
        rowGap: spaceVar(rowGap as SpaceToken | undefined),
        gridTemplateAreas: areas,
      },
      style,
    );

    return (
      <Component ref={ref} className={cn(styles.grid, className)} style={inlineStyle} {...rest}>
        {children}
      </Component>
    );
  },
) as PolymorphicComponent<'div', GridOwnProps>;

Grid.displayName = 'Grid';

export type { GridProps } from './Grid.types';
