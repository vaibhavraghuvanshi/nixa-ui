import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { mergeStyles } from '../../utils/compose';
import { spaceVar, type SpaceToken } from '../../types/common';
import type { SpacerProps } from './Spacer.types';
import styles from './Spacer.module.css';

export const Spacer = forwardRef<HTMLDivElement, SpacerProps>(
  ({ size, grow = false, className, style, ...rest }, ref) => {
    const dimension = grow ? undefined : spaceVar(size as SpaceToken | undefined);

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn(styles.spacer, grow && styles.grow, className)}
        style={mergeStyles(
          {
            width: dimension,
            height: dimension,
            minWidth: grow ? 0 : undefined,
            minHeight: grow ? 0 : undefined,
          },
          style,
        )}
        {...rest}
      />
    );
  },
);

Spacer.displayName = 'Spacer';

export type { SpacerProps } from './Spacer.types';
