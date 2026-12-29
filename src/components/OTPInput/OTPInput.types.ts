import type { HTMLAttributes } from 'react';

export interface OTPInputProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Number of characters in the code. */
  length?: number;
  /** Controlled value. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** Called once every box is filled. */
  onComplete?: (value: string) => void;
  /** Characters to accept. */
  type?: 'numeric' | 'alphanumeric';
  /** Mark the code as wrong. */
  invalid?: boolean;
  /** Hide the characters, for PINs. */
  mask?: boolean;
  /** Add a wider gap after every N boxes. */
  groupSize?: number;
  /** Submit the code with a form. */
  name?: string;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
}
