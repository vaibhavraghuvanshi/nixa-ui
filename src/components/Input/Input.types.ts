import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
import type { FieldProps, FieldRadius, FieldSize, FieldVariant } from '../../internal/Field';

export type InputSize = FieldSize;
export type InputVariant = FieldVariant;
export type InputRadius = FieldRadius;

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, FieldProps {
  /** Chrome treatment: hairline `outline`, `filled`, borderless `ghost`, or `underline`. */
  variant?: InputVariant;
  /** Corner rounding. */
  radius?: InputRadius;
  /** Content rendered inside the field, before the input (icon, prefix, …). */
  startAdornment?: ReactNode;
  /** Content rendered inside the field, after the input (icon, unit, …). */
  endAdornment?: ReactNode;
  /** Class applied to the outer wrapper (label + field + message). */
  wrapperClassName?: string;
  /** Class applied to the bordered field shell. */
  fieldClassName?: string;
  /** Inline style for the field shell: the hook for `--nixa-field-*` overrides. */
  fieldStyle?: CSSProperties;
}
