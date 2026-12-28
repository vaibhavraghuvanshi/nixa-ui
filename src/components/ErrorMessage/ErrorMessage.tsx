import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { ErrorMessageProps } from './ErrorMessage.types';
import styles from './ErrorMessage.module.css';

export const ErrorMessage = forwardRef<HTMLParagraphElement, ErrorMessageProps>(
  ({ id, children, className, ...rest }, ref) => (
    <p ref={ref} id={id} role="alert" className={cn(styles.errorMessage, className)} {...rest}>
      {children}
    </p>
  ),
);

ErrorMessage.displayName = 'ErrorMessage';

export type { ErrorMessageProps } from './ErrorMessage.types';
