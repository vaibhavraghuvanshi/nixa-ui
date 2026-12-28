import type { HTMLAttributes } from 'react';

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Current active page (1-based). */
  page: number;
  /** Total number of pages. */
  pageCount: number;
  /** Called when the user selects a different page. */
  onPageChange: (page: number) => void;
  /** Number of sibling pages shown on each side of the current page. Defaults to 1. */
  siblingCount?: number;
}

export type PaginationItem = number | 'ellipsis';
