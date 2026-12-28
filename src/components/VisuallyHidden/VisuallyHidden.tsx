import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import styles from './VisuallyHidden.module.css';

export interface VisuallyHiddenProps extends HTMLAttributes<HTMLSpanElement> {
  /** Appear when something inside takes focus. For "Skip to content" links. */
  focusable?: boolean;
}

/** Text for screen readers only. */
export const VisuallyHidden = forwardRef<HTMLSpanElement, VisuallyHiddenProps>(
  ({ focusable = false, className, ...rest }, ref) => (
    <span
      ref={ref}
      className={cn(styles.hidden, focusable && styles.focusable, className)}
      {...rest}
    />
  ),
);

VisuallyHidden.displayName = 'VisuallyHidden';
