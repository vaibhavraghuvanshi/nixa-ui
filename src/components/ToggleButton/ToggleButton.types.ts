import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { ButtonSize, ButtonVariant } from '../Button/Button.types';

export interface ToggleButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  /** Fill applied while pressed. Unpressed always renders as a subtle outline. */
  variant?: ButtonVariant;
  /** Size of the button. */
  size?: ButtonSize;
  /** Button label or content. */
  children: ReactNode;
  /** Controlled pressed state. */
  pressed?: boolean;
  /** Initial pressed state for uncontrolled usage. */
  defaultPressed?: boolean;
  /** Called when the pressed state changes. */
  onPressedChange?: (pressed: boolean) => void;
  /** Content rendered before the label. */
  leftIcon?: ReactNode;
  /** Content rendered after the label. */
  rightIcon?: ReactNode;
  /** Stretch the button to fill its container width. */
  fullWidth?: boolean;
}

export type { ButtonVariant, ButtonSize };
