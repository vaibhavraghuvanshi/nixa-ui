import type { InputHTMLAttributes, ReactNode } from 'react';
import type { FieldProps } from '../../internal/Field';

export interface FileUploadProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange'>,
    Omit<FieldProps, 'size'> {
  /** File types to accept, as in the native attribute. Dropped files are checked too. */
  accept?: string;
  /** Accept more than one file. */
  multiple?: boolean;
  /** Largest file to accept, in bytes. */
  maxSize?: number;
  /** Called with the current list whenever files are added or removed. */
  onFiles?: (files: File[]) => void;
  /** Called with files that failed `accept` or `maxSize`. */
  onReject?: (files: File[]) => void;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Replaces the default prompt inside the drop zone. */
  children?: ReactNode;
}
