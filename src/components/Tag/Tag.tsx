import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { TagProps } from './Tag.types';
import styles from './Tag.module.css';

export const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ variant = 'secondary', className, children, ...rest }, ref) => (
    <span ref={ref} className={cn(styles.tag, styles[variant], className)} {...rest}>
      {children}
    </span>
  ),
);

Tag.displayName = 'Tag';

export type { TagProps, TagVariant } from './Tag.types';
