import type { HTMLAttributes, ReactNode } from 'react';

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger' | 'loading';

export type ToastPosition =
  'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface ToastAction {
  label: ReactNode;
  onClick: () => void;
}

export interface ToastOptions {
  title?: ReactNode;
  description?: ReactNode;
  variant?: ToastVariant;
  /** Milliseconds on screen. `0` keeps it until dismissed. */
  duration?: number;
  /** One follow-up, such as Undo. Choosing it dismisses the toast. */
  action?: ToastAction;
}

export interface ToastData extends ToastOptions {
  id: string;
  /** False while the exit animation plays. */
  open?: boolean;
}

export interface ToastPromiseMessages<T> {
  loading: ToastOptions | string;
  success: ToastOptions | string | ((value: T) => ToastOptions | string);
  error: ToastOptions | string | ((reason: unknown) => ToastOptions | string);
}

export interface ToastContextValue {
  /** Shows a toast and returns its id. */
  toast: (options: ToastOptions) => string;
  /** Changes a toast that is already on screen. */
  update: (id: string, options: ToastOptions) => void;
  /** Dismisses one toast, or all of them without an id. */
  dismiss: (id?: string) => void;
  /** One toast that follows a promise from loading to success or error. */
  promise: <T>(promise: Promise<T>, messages: ToastPromiseMessages<T>) => Promise<T>;
}

export interface ToastProviderProps {
  children: ReactNode;
  /** Corner the stack grows from. */
  position?: ToastPosition;
  /** Default time on screen, in ms. */
  duration?: number;
  /** Most toasts to show at once; older ones leave first. */
  max?: number;
}

export interface ToastViewportProps {
  /** Extra classes for the outermost element. */
  className?: string;
}

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Toast heading. */
  title?: ReactNode;
  /** Toast body text. */
  description?: ReactNode;
  /** Meaning and icon. */
  variant?: ToastVariant;
  /** One follow-up, such as Undo. */
  action?: ToastAction;
  /** Called when the dismiss button is clicked. */
  onDismiss?: () => void;
}
