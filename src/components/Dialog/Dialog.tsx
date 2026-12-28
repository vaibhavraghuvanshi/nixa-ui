import { forwardRef } from 'react';
import { Button } from '../Button';
import { Modal } from '../Modal';
import type { DialogConfirmFooterProps, DialogProps } from './Dialog.types';
import styles from './Dialog.module.css';

export const Dialog = forwardRef<HTMLDialogElement, DialogProps>((props, ref) => (
  <Modal ref={ref} {...props} />
));

Dialog.displayName = 'Dialog';

export function DialogConfirmFooter({
  onCancel,
  onConfirm,
  cancelLabel = 'Cancel',
  confirmLabel = 'Confirm',
  destructive = false,
  loading = false,
}: DialogConfirmFooterProps) {
  return (
    <div className={styles.dialogFooter}>
      <Button variant="outline" onClick={onCancel} disabled={loading}>
        {cancelLabel}
      </Button>
      <Button variant={destructive ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>
        {confirmLabel}
      </Button>
    </div>
  );
}

export type { DialogProps, DialogConfirmFooterProps } from './Dialog.types';
