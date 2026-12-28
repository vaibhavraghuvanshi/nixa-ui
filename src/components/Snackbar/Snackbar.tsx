import { forwardRef } from 'react';
import { BodyPortal } from '../../internal/BodyPortal';
import { CloseIcon } from '../../internal/icons';
import { useEvent } from '../../internal/useEvent';
import { usePresence } from '../../internal/usePresence';
import { useAutoDismiss } from '../../internal/useAutoDismiss';
import { cn } from '../../utils/cn';
import type { SnackbarProps } from './Snackbar.types';
import styles from './Snackbar.module.css';

const DEFAULT_DURATION = 4000;

export const Snackbar = forwardRef<HTMLDivElement, SnackbarProps>(
  (
    {
      open,
      onClose,
      message,
      action,
      duration = DEFAULT_DURATION,
      autoHide = true,
      variant = 'info',
      className,
      ...rest
    },
    ref,
  ) => {
    const presence = usePresence<HTMLDivElement>(open);
    const close = useEvent(onClose);
    const pauseProps = useAutoDismiss({
      enabled: open && autoHide,
      duration,
      onDismiss: close,
    });

    if (!presence.present) return null;

    return (
      <BodyPortal>
        <div
          ref={presence.ref}
          className={styles.viewport}
          data-state={presence.state}
          {...pauseProps}
        >
          <div
            ref={ref}
            role="status"
            aria-live="polite"
            className={cn(styles.snackbar, styles[variant], className)}
            {...rest}
          >
            <span className={styles.message}>{message}</span>
            {action && <span className={styles.action}>{action}</span>}
            <button
              type="button"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close snackbar"
            >
              <CloseIcon size={14} />
            </button>
          </div>
        </div>
      </BodyPortal>
    );
  },
);

Snackbar.displayName = 'Snackbar';

export type { SnackbarProps, SnackbarVariant } from './Snackbar.types';
