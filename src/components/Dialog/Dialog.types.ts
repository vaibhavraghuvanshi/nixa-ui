import type { ReactNode } from 'react';
import type { ModalProps } from '../Modal';

export type DialogProps = ModalProps;

export interface DialogConfirmFooterProps {
  /** Called when cancel is clicked. */
  onCancel: () => void;
  /** Called when confirm is clicked. */
  onConfirm: () => void;
  /** Cancel button label. */
  cancelLabel?: ReactNode;
  /** Confirm button label. */
  confirmLabel?: ReactNode;
  /** Whether the confirm action is destructive. */
  destructive?: boolean;
  /** Show a spinner on confirm and block both buttons while the action runs. */
  loading?: boolean;
}
