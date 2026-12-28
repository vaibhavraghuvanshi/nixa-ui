import type { HTMLAttributes, ReactNode, RefObject } from 'react';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg';

export interface DrawerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> {
  /** Controls whether the drawer is visible. */
  open: boolean;
  /** Called when the drawer should close. */
  onClose: () => void;
  /** Side from which the drawer slides in. */
  side?: DrawerSide;
  /** Width for left/right drawers, height for top/bottom. */
  size?: DrawerSize;
  /** Optional title rendered in the header. */
  title?: ReactNode;
  /** Supporting text under the title, announced with it. */
  description?: ReactNode;
  /** Actions pinned below the scrolling body. */
  footer?: ReactNode;
  /** Drawer body content. */
  children?: ReactNode;
  /** Whether clicking the overlay closes the drawer. Defaults to true. */
  closeOnOverlayClick?: boolean;
  /** Whether pressing Escape closes the drawer. Defaults to true. */
  closeOnEscape?: boolean;
  /** Accessible name of the close button. */
  closeLabel?: string;
  /** Element to focus on open. Defaults to the first focusable control. */
  initialFocusRef?: RefObject<HTMLElement>;
  /** Where to portal to. Defaults to `document.body`. */
  container?: HTMLElement | null;
}
