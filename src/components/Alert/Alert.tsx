import { forwardRef, type ReactNode } from 'react';
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  CloseIcon,
  InfoIcon,
} from '../../internal/icons';
import { cn } from '../../utils/cn';
import type { AlertProps, AlertVariant } from './Alert.types';
import styles from './Alert.module.css';

const defaultIcons: Record<AlertVariant, ReactNode> = {
  info: <InfoIcon />,
  success: <CheckCircleIcon />,
  warning: <AlertTriangleIcon />,
  danger: <AlertCircleIcon />,
};

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = 'info',
      title,
      children,
      onClose,
      icon,
      actions,
      closeLabel = 'Dismiss alert',
      className,
      ...rest
    },
    ref,
  ) => (
    <div ref={ref} role="alert" className={cn(styles.alert, styles[variant], className)} {...rest}>
      {icon !== null && (
        <span className={styles.icon} aria-hidden="true">
          {icon ?? defaultIcons[variant]}
        </span>
      )}
      <div className={styles.content}>
        {title && <p className={styles.title}>{title}</p>}
        {children && <div className={styles.body}>{children}</div>}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      {onClose && (
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label={closeLabel}
        >
          <CloseIcon size={14} />
        </button>
      )}
    </div>
  ),
);

Alert.displayName = 'Alert';

export type { AlertProps, AlertVariant } from './Alert.types';
