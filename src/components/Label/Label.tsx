import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { LabelProps } from './Label.types';
import styles from './Label.module.css';

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ htmlFor, required = false, children, className, ...rest }, ref) => (
    <label ref={ref} htmlFor={htmlFor} className={cn(styles.label, className)} {...rest}>
      {children}
      {required && (
        <span className={styles.required} aria-hidden="true">
          *
        </span>
      )}
    </label>
  ),
);

Label.displayName = 'Label';

export type { LabelProps } from './Label.types';
