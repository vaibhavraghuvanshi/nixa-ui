import type { ButtonHTMLAttributes } from 'react';

export interface ScrollToTopProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {
  /** Pixels scrolled before the button appears. */
  threshold?: number;
}
