import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { ArrowDownIcon, ArrowUpIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import { Card } from '../Card';
import { Skeleton } from '../Skeleton';
import styles from './StatCard.module.css';

export interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  /** What is measured. */
  label: ReactNode;
  /** The number. */
  value: ReactNode;
  /** Change since last time, such as `12.5%`. */
  change?: ReactNode;
  /** Which way it moved. Sets the arrow. */
  trend?: 'up' | 'down' | 'flat';
  /** Colour of the change. Up is good unless you say otherwise. */
  sentiment?: 'positive' | 'negative' | 'neutral';
  /** What the change is compared with. */
  helpText?: ReactNode;
  /** Decorative icon. */
  icon?: ReactNode;
  /** Show a placeholder instead of the number. */
  loading?: boolean;
}

export const StatCard = forwardRef<HTMLDivElement, StatCardProps>(
  (
    {
      label,
      value,
      change,
      trend = 'flat',
      sentiment,
      helpText,
      icon,
      loading = false,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const tone =
      sentiment ?? (trend === 'up' ? 'positive' : trend === 'down' ? 'negative' : 'neutral');
    return (
      <Card
        ref={ref}
        padding={5}
        className={cn(styles.root, className)}
        aria-busy={loading || undefined}
        {...rest}
      >
        <div className={styles.header}>
          <span className={styles.label}>{label}</span>
          {icon && (
            <span className={styles.icon} aria-hidden="true">
              {icon}
            </span>
          )}
        </div>
        <div className={styles.value}>
          {loading ? <Skeleton width="60%" height="2rem" /> : value}
        </div>
        {!loading && (change || helpText) && (
          <div className={styles.footer}>
            {change && (
              <span className={cn(styles.change, styles[tone])}>
                {trend === 'up' && (
                  <ArrowUpIcon size={14} aria-label="Up" aria-hidden={false} role="img" />
                )}
                {trend === 'down' && (
                  <ArrowDownIcon size={14} aria-label="Down" aria-hidden={false} role="img" />
                )}
                {change}
              </span>
            )}
            {helpText && <span className={styles.help}>{helpText}</span>}
          </div>
        )}
        {children}
      </Card>
    );
  },
);

StatCard.displayName = 'StatCard';
