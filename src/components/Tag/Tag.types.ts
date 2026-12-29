import type { HTMLAttributes, ReactNode } from 'react';

export type TagVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

export type TagProps = HTMLAttributes<HTMLSpanElement> & {
  /** Colour and meaning. */
  variant?: TagVariant;
  className?: string;
  children?: ReactNode;
};
