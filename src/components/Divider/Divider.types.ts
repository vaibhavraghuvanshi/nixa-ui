import type { HTMLAttributes, ReactNode } from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';

export type DividerProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  orientation?: DividerOrientation;
  label?: ReactNode;
  className?: string;
};
