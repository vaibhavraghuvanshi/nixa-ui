import type { HTMLAttributes, ReactNode } from 'react';

export type CollapseProps = HTMLAttributes<HTMLDivElement> & {
  /** Whether the content is shown. Pair with `useDisclosure` and a button. */
  open: boolean;
  className?: string;
  children?: ReactNode;
};
