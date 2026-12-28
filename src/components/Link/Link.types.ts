import type { AnchorHTMLAttributes, ReactNode } from 'react';

export type LinkUnderline = 'always' | 'hover' | 'none';
export type LinkColor = 'default' | 'muted';

export type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  /** Destination. Leave it to the child when using `asChild`. */
  href?: string;
  /** Open in a new tab with a safe `rel`. */
  external?: boolean;
  /** When to underline. Use `always` for links inside running text. */
  underline?: LinkUnderline;
  /** Style the single child element instead of rendering an `<a>` (router links). */
  asChild?: boolean;
  color?: LinkColor;
  className?: string;
  children?: ReactNode;
};
