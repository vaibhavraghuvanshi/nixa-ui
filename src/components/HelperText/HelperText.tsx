import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { HelperTextProps } from './HelperText.types';
import styles from './HelperText.module.css';

export const HelperText = forwardRef<HTMLParagraphElement, HelperTextProps>(
  ({ id, children, className, ...rest }, ref) => (
    <p ref={ref} id={id} className={cn(styles.helperText, className)} {...rest}>
      {children}
    </p>
  ),
);

HelperText.displayName = 'HelperText';

export type { HelperTextProps } from './HelperText.types';
