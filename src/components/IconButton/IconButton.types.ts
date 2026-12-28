import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { ButtonRadius, ButtonSize, ButtonVariant } from '../Button/Button.types';

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-label'
> {
  /** Icon content rendered inside the button. */
  children: ReactNode;
  /** Accessible label — required because the button has no visible text. */
  'aria-label': string;
  /** Visual style of the button. Defaults to `outline`. */
  variant?: ButtonVariant;
  /** Size of the button; drives both the square target and the glyph size. */
  size?: ButtonSize;
  /** Corner rounding — use `full` for a circular icon button. */
  radius?: ButtonRadius;
  /** Shows a loading state and disables interaction. */
  loading?: boolean;
  /** Adds a resting drop shadow. */
  elevated?: boolean;
}

export type { ButtonVariant, ButtonSize, ButtonRadius };
