import type { AnchorHTMLAttributes, ReactNode } from 'react';
import type { ButtonRadius, ButtonSize, ButtonVariant } from '../Button/Button.types';

export interface LinkButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /** Destination URL — required. */
  href: string;
  /** Visual style matching Button variants. */
  variant?: ButtonVariant;
  /** Size matching Button sizes. */
  size?: ButtonSize;
  /** Corner rounding. */
  radius?: ButtonRadius;
  /** Stretch the link to fill its container width. */
  fullWidth?: boolean;
  /** Adds a resting drop shadow. */
  elevated?: boolean;
  /** Optional content rendered before the label. */
  leftIcon?: ReactNode;
  /** Optional content rendered after the label. */
  rightIcon?: ReactNode;
  /** Disables interaction via aria-disabled and pointer-events. */
  disabled?: boolean;
  /** Opens the link in a new tab with rel="noopener noreferrer". */
  external?: boolean;
  /** Button label or content. */
  children: ReactNode;
}

export type { ButtonVariant, ButtonSize, ButtonRadius };
