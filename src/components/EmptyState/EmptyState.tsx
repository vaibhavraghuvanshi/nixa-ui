import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { EmptyStateProps } from './EmptyState.types';
import styles from './EmptyState.module.css';

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      title,
      description,
      action,
      icon,
      headingLevel: Title = 'h3',
      bordered = false,
      className,
      ...rest
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(styles.emptyState, bordered && styles.bordered, className)}
      {...rest}
    >
      {icon && (
        <div className={styles.icon} aria-hidden="true">
          {icon}
        </div>
      )}
      <Title className={styles.title}>{title}</Title>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  ),
);

EmptyState.displayName = 'EmptyState';

export type { EmptyStateProps } from './EmptyState.types';
