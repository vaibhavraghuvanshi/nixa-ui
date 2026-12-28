import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { CollapseProps } from './Collapse.types';
import styles from './Collapse.module.css';

export const Collapse = forwardRef<HTMLDivElement, CollapseProps>(
  ({ open, className, children, ...rest }, ref) => (
    <div
      ref={ref}
      className={cn(styles.collapse, open && styles.open, className)}
      data-state={open ? 'open' : 'closed'}
      aria-hidden={!open || undefined}
      {...rest}
    >
      <div className={styles.inner}>{children}</div>
    </div>
  ),
);

Collapse.displayName = 'Collapse';

export type { CollapseProps } from './Collapse.types';
