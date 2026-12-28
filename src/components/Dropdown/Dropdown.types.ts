import type { HTMLAttributes, ReactNode } from 'react';
import type { Placement } from '../../internal/usePosition';

export type DropdownTriggerRenderProps = {
  open: boolean;
  toggle: () => void;
};

export interface DropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Trigger element or render function. It receives the menu's ARIA attributes. */
  trigger: ReactNode | ((props: DropdownTriggerRenderProps) => ReactNode);
  /** Controlled open state. */
  open?: boolean;
  /** Called when open state changes. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred side and alignment. Flips when there isn't room. */
  placement?: Placement;
  /** Close after an item is chosen. Defaults to true. */
  closeOnSelect?: boolean;
  /** Accessible name of the menu, when the trigger text isn't enough. */
  menuLabel?: string;
  /** Class for the floating menu itself. */
  menuClassName?: string;
  /** `MenuItem`, `MenuLabel` and `MenuSeparator` elements. */
  children?: ReactNode;
}
