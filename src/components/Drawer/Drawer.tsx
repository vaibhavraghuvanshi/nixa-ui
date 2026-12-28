import { forwardRef, useId, useRef, type MouseEvent } from 'react';
import { BodyPortal } from '../../internal/BodyPortal';
import { CloseIcon } from '../../internal/icons';
import { useOverlay } from '../../internal/useOverlay';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import type { DrawerProps } from './Drawer.types';
import styles from './Drawer.module.css';

export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(
  (
    {
      open,
      onClose,
      side = 'right',
      size = 'md',
      title,
      description,
      footer,
      children,
      closeOnOverlayClick = true,
      closeOnEscape = true,
      closeLabel = 'Close drawer',
      initialFocusRef,
      container,
      className,
      ...rest
    },
    ref,
  ) => {
    const titleId = useId();
    const descriptionId = useId();
    const panelRef = useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRefs(ref, panelRef);
    const presence = usePresence<HTMLDivElement>(open);
    const pressedBackdrop = useRef(false);

    useOverlay({
      open,
      contentRef: panelRef,
      modal: true,
      initialFocus: initialFocusRef ?? true,
      onEscape: (event) => {
        if (!closeOnEscape) return;
        event.preventDefault();
        onClose();
      },
    });

    if (!presence.present) return null;

    const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
      const onBackdrop = event.target === event.currentTarget;
      if (closeOnOverlayClick && onBackdrop && pressedBackdrop.current) onClose();
      pressedBackdrop.current = false;
    };

    return (
      <BodyPortal container={container}>
        <div
          ref={presence.ref}
          className={styles.overlay}
          data-state={presence.state}
          onMouseDown={(event) => {
            pressedBackdrop.current = event.target === event.currentTarget;
          }}
          onClick={handleOverlayClick}
          data-testid="drawer-overlay"
        >
          <div
            ref={mergedRef}
            className={cn(styles.panel, styles[side], styles[size], className)}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            aria-describedby={description ? descriptionId : undefined}
            tabIndex={-1}
            {...rest}
          >
            <div className={styles.header}>
              <div className={styles.heading}>
                {title && (
                  <h2 id={titleId} className={styles.title}>
                    {title}
                  </h2>
                )}
                {description && (
                  <p id={descriptionId} className={styles.description}>
                    {description}
                  </p>
                )}
              </div>
              <button
                type="button"
                className={styles.closeButton}
                onClick={onClose}
                aria-label={closeLabel}
              >
                <CloseIcon />
              </button>
            </div>
            <div className={styles.body}>{children}</div>
            {footer && <div className={styles.footer}>{footer}</div>}
          </div>
        </div>
      </BodyPortal>
    );
  },
);

Drawer.displayName = 'Drawer';

export type { DrawerProps, DrawerSide, DrawerSize } from './Drawer.types';
