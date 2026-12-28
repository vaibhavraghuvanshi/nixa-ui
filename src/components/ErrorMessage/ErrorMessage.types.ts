import type { HTMLAttributes, ReactNode } from 'react';

export interface ErrorMessageProps extends HTMLAttributes<HTMLParagraphElement> {
  id?: string;
  children: ReactNode;
}
