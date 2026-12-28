import type { HTMLAttributes, ReactNode } from 'react';

export interface HelperTextProps extends HTMLAttributes<HTMLParagraphElement> {
  id?: string;
  children: ReactNode;
}
