import type { HTMLAttributes, ReactNode } from 'react';

export type EmptyStateProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** What is empty. */
  title: ReactNode;
  /** Why it's empty, or what to do next. */
  description?: ReactNode;
  /** Button or link that fills the gap. */
  action?: ReactNode;
  /** Decorative picture above the title. */
  icon?: ReactNode;
  /** Heading level for the title. */
  headingLevel?: 'h2' | 'h3' | 'h4';
  /** Draw a dashed outline, for empty drop areas and grids. */
  bordered?: boolean;
  className?: string;
};
