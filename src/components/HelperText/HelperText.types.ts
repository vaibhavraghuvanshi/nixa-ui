import type { HTMLAttributes, ReactNode } from 'react';

export interface HelperTextProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Id of the element. */
  id?: string;
  children: ReactNode;
}
