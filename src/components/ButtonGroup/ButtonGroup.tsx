import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import styles from './ButtonGroup.module.css';

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Join the buttons into one shape. Best with `outline` and `secondary` buttons. */
  attached?: boolean;
  /** Direction the items run in. */
  orientation?: 'horizontal' | 'vertical';
}

/** Related buttons as one group. Name it with `aria-label`. */
export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({ attached = false, orientation = 'horizontal', className, ...rest }, ref) => (
    <div
      ref={ref}
      role="group"
      className={cn(styles.group, styles[orientation], attached && styles.attached, className)}
      {...rest}
    />
  ),
);

ButtonGroup.displayName = 'ButtonGroup';
