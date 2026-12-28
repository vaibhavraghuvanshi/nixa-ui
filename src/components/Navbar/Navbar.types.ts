import type { HTMLAttributes, ReactNode } from 'react';

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  /** Brand content rendered on the left (logo, title, etc.). */
  brand?: ReactNode;
  /** Links, inside a `<nav>`. */
  children?: ReactNode;
  /** Controls after the links that aren't navigation: search, theme, account. */
  actions?: ReactNode;
  /** Accessible name of the `<nav>`. */
  navLabel?: string;
  /** Stick the navbar to the top of the viewport. */
  sticky?: boolean;
  /** Show a bottom border. */
  bordered?: boolean;
}
