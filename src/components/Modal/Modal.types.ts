import type { DialogHTMLAttributes, ReactNode, RefObject } from 'react';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ModalProps extends Omit<
  DialogHTMLAttributes<HTMLDialogElement>,
  'open' | 'title'
> {
  /** Controls whether the modal is visible. */
  open: boolean;
  /** Called when the modal should close (overlay click, Escape, or close button). */
  onClose: () => void;
  /** Optional title rendered in the header. */
  title?: ReactNode;
  /** Supporting text under the title, announced with it. */
  description?: ReactNode;
  /** Maximum width. `full` fills the viewport. */
  size?: ModalSize;
  /** Optional footer content (e.g. action buttons). */
  footer?: ReactNode;
  /** Whether clicking the overlay closes the modal. Defaults to true. */
  closeOnOverlayClick?: boolean;
  /** Whether pressing Escape closes the modal. Defaults to true. */
  closeOnEscape?: boolean;
  /** Hide the built-in close button. */
  hideCloseButton?: boolean;
  /** Accessible name of the close button. */
  closeLabel?: string;
  /** Element to focus on open. Defaults to the first focusable control. */
  initialFocusRef?: RefObject<HTMLElement>;
  /** Where to portal to. Defaults to `document.body`. */
  container?: HTMLElement | null;
}
