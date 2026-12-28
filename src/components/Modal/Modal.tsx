import { forwardRef, useId, useRef, type MouseEvent } from 'react';
import { BodyPortal } from '../../internal/BodyPortal';
import { CloseIcon } from '../../internal/icons';
import { useOverlay } from '../../internal/useOverlay';
import { usePresence } from '../../internal/usePresence';
import { cn } from '../../utils/cn';
import { useMergedRefs } from '../../utils/compose';
import type { ModalProps } from './Modal.types';
import styles from './Modal.module.css';

export const Modal = forwardRef<HTMLDialogElement, ModalProps>(
  (
    {
      open,
      onClose,
      title,
      description,
      footer,
      size = 'md',
      closeOnOverlayClick = true,
      closeOnEscape = true,
      hideCloseButton = false,
      closeLabel = 'Close modal',
      initialFocusRef,
      container,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const titleId = useId();
    const descriptionId = useId();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const mergedRef = useMergedRefs(ref, dialogRef);
    const presence = usePresence<HTMLDivElement>(open);
    // Only a press that starts on the backdrop closes, so dragging a text
    // selection out of the dialog doesn't
    const pressedBackdrop = useRef(false);

    useOverlay({
      open,
      contentRef: dialogRef,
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
          data-testid="modal-overlay"
        >
          <dialog
            ref={mergedRef}
            className={cn(styles.dialog, styles[size], className)}
            open
            tabIndex={-1}
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            aria-describedby={description ? descriptionId : undefined}
            {...rest}
          >
            {(title || description || !hideCloseButton) && (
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
                {!hideCloseButton && (
                  <button
                    type="button"
                    className={styles.closeButton}
                    onClick={onClose}
                    aria-label={closeLabel}
                  >
                    <CloseIcon />
                  </button>
                )}
              </div>
            )}
            <div className={styles.body}>{children}</div>
            {footer && <div className={styles.footer}>{footer}</div>}
          </dialog>
        </div>
      </BodyPortal>
    );
  },
);

Modal.displayName = 'Modal';

export type { ModalProps, ModalSize } from './Modal.types';
