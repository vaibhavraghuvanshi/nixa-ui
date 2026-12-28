import type { HTMLAttributes, ReactNode } from 'react';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Meaning and color. Alerts are announced when they appear; for a message that
   * is always on the page, pass `role="note"`.
   */
  variant?: AlertVariant;
  /** Optional alert heading. */
  title?: ReactNode;
  /** Alert body content. */
  children?: ReactNode;
  /** Buttons or links under the message. */
  actions?: ReactNode;
  /** Called when the dismiss button is clicked. */
  onClose?: () => void;
  /** Accessible name of the dismiss button. */
  closeLabel?: string;
  /** Custom icon; defaults to a variant-specific icon. Pass `null` for none. */
  icon?: ReactNode;
}
