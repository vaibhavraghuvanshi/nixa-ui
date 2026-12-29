import type { HTMLAttributes, ReactNode } from 'react';

export interface ErrorMessageProps extends HTMLAttributes<HTMLParagraphElement> {
  /** Id of the element. */
  id?: string;
  children: ReactNode;
}
