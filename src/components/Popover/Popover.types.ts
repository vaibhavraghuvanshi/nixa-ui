import type { HTMLAttributes, ReactElement, ReactNode, RefObject } from 'react';
import type { Placement } from '../../internal/usePosition';

export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
  /** Button that opens the popover. It receives the ARIA attributes. */
  trigger: ReactElement;
  /** Controlled open state. */
  open?: boolean;
  /** Open at first when uncontrolled. */
  defaultOpen?: boolean;
  /** Called when the popover opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Preferred side and alignment. Flips when there isn't room. */
  placement?: Placement;
  /** Heading that also names the popover. Without one, pass `aria-label`. */
  title?: ReactNode;
  /** Element to focus on open. Defaults to the first focusable control. */
  initialFocusRef?: RefObject<HTMLElement>;
  /** Content, or a function that receives `close`. */
  children?: ReactNode | ((helpers: { close: () => void }) => ReactNode);
}
