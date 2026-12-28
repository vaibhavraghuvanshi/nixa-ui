import { forwardRef, type ReactNode } from 'react';
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  CloseIcon,
  InfoIcon,
} from '../../internal/icons';
import { cn } from '../../utils/cn';
import type { ToastProps, ToastVariant } from './Toast.types';
import styles from './Toast.module.css';

const icons: Record<ToastVariant, ReactNode> = {
  info: <InfoIcon size={18} />,
  success: <CheckCircleIcon size={18} />,
  warning: <AlertTriangleIcon size={18} />,
  danger: <AlertCircleIcon size={18} />,
  loading: <span className={styles.spinner} />,
};

export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  ({ title, description, variant = 'info', action, onDismiss, className, ...rest }, ref) => (
    <div
      ref={ref}
      role={variant === 'danger' ? 'alert' : 'status'}
      aria-live={variant === 'danger' ? 'assertive' : 'polite'}
      className={cn(styles.toast, styles[variant], className)}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true">
        {icons[variant]}
      </span>
      <div className={styles.content}>
        {title && <p className={styles.title}>{title}</p>}
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action && (
        <button type="button" className={styles.action} onClick={action.onClick}>
          {action.label}
        </button>
      )}
      {onDismiss && (
        <button
          type="button"
          className={styles.dismissButton}
          onClick={onDismiss}
          aria-label="Dismiss toast"
        >
          <CloseIcon size={14} />
        </button>
      )}
    </div>
  ),
);

Toast.displayName = 'Toast';
