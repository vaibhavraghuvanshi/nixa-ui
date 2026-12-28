import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import type { BadgeProps, BadgeSize, BadgeVariant } from './Badge.types';
import styles from './Badge.module.css';

const variantClass: Record<BadgeVariant, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  success: styles.success,
  warning: styles.warning,
  danger: styles.danger,
  info: styles.info,
  neutral: styles.neutral,
  outline: styles.outline,
};

const sizeClass: Record<BadgeSize, string> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      tone = 'soft',
      pill = true,
      dot = false,
      leftIcon,
      className,
      children,
      ...rest
    },
    ref,
  ) => (
    <span
      ref={ref}
      className={cn(
        styles.badge,
        variantClass[variant],
        sizeClass[size],
        tone === 'solid' ? styles.solid : styles.soft,
        pill ? styles.pill : styles.rounded,
        className,
      )}
      data-variant={variant}
      data-tone={tone}
      {...rest}
    >
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {!dot && leftIcon && (
        <span className={styles.icon} aria-hidden="true">
          {leftIcon}
        </span>
      )}
      {children}
    </span>
  ),
);

Badge.displayName = 'Badge';

export type { BadgeProps, BadgeVariant, BadgeSize, BadgeTone } from './Badge.types';
