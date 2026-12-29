import type { TextareaHTMLAttributes } from 'react';
import type { FieldProps } from '../../internal/Field';
import type { InputVariant } from '../Input';

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>, FieldProps {
  /** Chrome treatment, shared with `Input`. */
  variant?: InputVariant;
  /** Height in lines of text. */
  rows?: number;
  /** Which handles the user gets: `true` for both axes, `false` or `none` for neither. */
  resize?: boolean | 'vertical' | 'none';
  /** Grow with the content instead of scrolling. */
  autoResize?: boolean;
  /** Show the character count (against `maxLength` when set). */
  showCount?: boolean;
}
