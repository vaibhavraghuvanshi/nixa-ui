import type { LabelHTMLAttributes, ReactNode } from 'react';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** Associates the label with a form control. */
  htmlFor?: string;
  /** Shows a required asterisk after the label text. */
  required?: boolean;
  children: ReactNode;
}
