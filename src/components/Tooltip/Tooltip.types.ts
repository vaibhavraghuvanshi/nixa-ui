import type { ReactElement, ReactNode } from 'react';
import type { Placement } from '../../internal/usePosition';

export type TooltipPlacement = Placement;

export type TooltipTriggerProps = {
  'aria-describedby'?: string;
  onFocus?: (event: React.FocusEvent) => void;
  onBlur?: (event: React.FocusEvent) => void;
};

export type TooltipProps = {
  /** Short text. Put anything interactive in a `Popover` instead. */
  content: ReactNode;
  /** The element being described. */
  children: ReactElement<TooltipTriggerProps>;
  /** Preferred side. Flips when there isn't room. */
  placement?: TooltipPlacement;
  /** Hover delay before opening, in ms. */
  delayMs?: number;
  /** Keep the trigger but never show the tooltip. */
  disabled?: boolean;
  /** Extra classes for the outermost element. */
  className?: string;
  /** Id of the tooltip element. */
  id?: string;
};
