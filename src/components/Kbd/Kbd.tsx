import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';
import styles from './Kbd.module.css';

export interface KbdProps extends HTMLAttributes<HTMLElement> {
  /** Overall size. */
  size?: 'sm' | 'md';
}

/** A keyboard key. Use one per key for combinations. */
export const Kbd = forwardRef<HTMLElement, KbdProps>(({ size = 'md', className, ...rest }, ref) => (
  <kbd ref={ref} className={cn(styles.kbd, styles[size], className)} {...rest} />
));

Kbd.displayName = 'Kbd';
