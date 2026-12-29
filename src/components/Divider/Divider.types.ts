import type { HTMLAttributes, ReactNode } from 'react';

export type DividerOrientation = 'horizontal' | 'vertical';

export type DividerProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** Direction of the line. */
  orientation?: DividerOrientation;
  /** Text in the middle of the line. */
  label?: ReactNode;
  className?: string;
};
