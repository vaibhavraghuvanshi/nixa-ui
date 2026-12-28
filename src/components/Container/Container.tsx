import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { ContainerProps } from './Container.types';
import styles from './Container.module.css';

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ size = 'lg', centered = true, className, children, ...rest }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(styles.container, styles[size], centered && styles.centered, className)}
        {...rest}
      >
        {children}
      </div>
    );
  },
);

Container.displayName = 'Container';

export type { ContainerProps, ContainerSize } from './Container.types';
