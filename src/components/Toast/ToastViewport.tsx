import { useCallback, useEffect } from 'react';
import { BodyPortal } from '../../internal/BodyPortal';
import { useAutoDismiss } from '../../internal/useAutoDismiss';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { Toast } from './Toast';
import type { ToastData, ToastPosition, ToastViewportProps } from './Toast.types';
import styles from './Toast.module.css';

interface ToastItemProps {
  toast: ToastData;
  duration: number;
  onDismiss: (id: string) => void;
  onRemove: (id: string) => void;
}

function ToastItem({ toast, duration, onDismiss, onRemove }: ToastItemProps) {
  const open = toast.open ?? true;
  const presence = usePresence<HTMLDivElement>(open);
  const dismiss = useCallback(() => onDismiss(toast.id), [onDismiss, toast.id]);
  const pauseProps = useAutoDismiss({
    enabled: open,
    duration: toast.duration ?? duration,
    onDismiss: dismiss,
  });

  useEffect(() => {
    if (!presence.present) onRemove(toast.id);
  }, [presence.present, onRemove, toast.id]);

  if (!presence.present) return null;

  return (
    <div ref={presence.ref} className={styles.item} data-state={presence.state} {...pauseProps}>
      <Toast
        title={toast.title}
        description={toast.description}
        variant={toast.variant}
        action={
          toast.action && {
            label: toast.action.label,
            onClick: () => {
              toast.action?.onClick();
              dismiss();
            },
          }
        }
        onDismiss={dismiss}
      />
    </div>
  );
}

interface ToastViewportInternalProps extends ToastViewportProps {
  /** Toasts to show. */
  toasts: ToastData[];
  /** Corner or edge of the screen. */
  position?: ToastPosition;
  /** Milliseconds before a toast closes. */
  duration?: number;
  /** Called when a toast should start closing. */
  onDismiss: (id: string) => void;
  /** Called once a toast has finished closing. */
  onRemove: (id: string) => void;
}

export function ToastViewport({
  toasts,
  position = 'bottom-right',
  duration = 4000,
  onDismiss,
  onRemove,
  className,
}: ToastViewportInternalProps) {
  if (toasts.length === 0) return null;

  return (
    <BodyPortal>
      <div
        role="region"
        aria-label="Notifications"
        className={cn(styles.viewport, className)}
        data-position={position}
      >
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            duration={duration}
            onDismiss={onDismiss}
            onRemove={onRemove}
          />
        ))}
      </div>
    </BodyPortal>
  );
}
