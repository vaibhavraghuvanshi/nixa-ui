import type { HTMLAttributes, ReactNode } from 'react';

export type SnackbarVariant = 'info' | 'success' | 'warning' | 'danger';

export interface SnackbarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Whether the snackbar is visible. */
  open: boolean;
  /** Called when the snackbar should close. */
  onClose: () => void;
  /** Message content. */
  message: ReactNode;
  /** Optional action element (e.g. undo button). */
  action?: ReactNode;
  /** Auto-hide duration in ms. Defaults to 4000. Set to 0 to disable. */
  duration?: number;
  /** Whether to auto-hide after duration. Defaults to true. */
  autoHide?: boolean;
  /** Visual style variant. */
  variant?: SnackbarVariant;
}

export interface SnackbarOptions {
  message: ReactNode;
  action?: ReactNode;
  variant?: SnackbarVariant;
  duration?: number;
}

export interface SnackbarContextValue {
  show: (options: SnackbarOptions) => void;
  close: () => void;
}

export interface SnackbarProviderProps {
  children: ReactNode;
}
