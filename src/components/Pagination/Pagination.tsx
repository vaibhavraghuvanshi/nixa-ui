import { forwardRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, MoreIcon } from '../../internal/icons';
import { cn } from '../../utils/cn';
import type { PaginationItem, PaginationProps } from './Pagination.types';
import styles from './Pagination.module.css';

function range(start: number, end: number): number[] {
  const result: number[] = [];
  for (let i = start; i <= end; i += 1) {
    result.push(i);
  }
  return result;
}

export function getPaginationRange(
  page: number,
  total: number,
  siblingCount = 1,
): PaginationItem[] {
  // `items / perPage` without rounding still has a last, shorter page
  const pageCount = Math.ceil(total);
  if (pageCount <= 0) {
    return [];
  }

  const totalPageNumbers = siblingCount * 2 + 5;

  if (pageCount <= totalPageNumbers) {
    return range(1, pageCount);
  }

  const leftSibling = Math.max(page - siblingCount, 1);
  const rightSibling = Math.min(page + siblingCount, pageCount);

  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < pageCount - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = range(1, 3 + siblingCount * 2);
    return [...leftRange, 'ellipsis', pageCount];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightRange = range(pageCount - (3 + siblingCount * 2) + 1, pageCount);
    return [1, 'ellipsis', ...rightRange];
  }

  if (showLeftEllipsis && showRightEllipsis) {
    return [1, 'ellipsis', ...range(leftSibling, rightSibling), 'ellipsis', pageCount];
  }

  return range(1, pageCount);
}

export const Pagination = forwardRef<HTMLElement, PaginationProps>(
  ({ page, pageCount, onPageChange, siblingCount = 1, className, ...rest }, ref) => {
    const pages = getPaginationRange(page, pageCount, siblingCount);

    return (
      <nav ref={ref} aria-label="Pagination" className={cn(styles.pagination, className)} {...rest}>
        <ul className={styles.list}>
          <li>
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              aria-label="Go to previous page"
            >
              <ChevronLeftIcon />
            </button>
          </li>
          {pages.map((item, index) =>
            item === 'ellipsis' ? (
              <li key={`ellipsis-${index}`} className={styles.ellipsis} aria-hidden="true">
                <MoreIcon />
              </li>
            ) : (
              <li key={item}>
                <button
                  type="button"
                  className={cn(styles.pageButton, page === item && styles.active)}
                  onClick={() => onPageChange(item)}
                  aria-label={`Go to page ${item}`}
                  aria-current={page === item ? 'page' : undefined}
                >
                  {item}
                </button>
              </li>
            ),
          )}
          <li>
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => onPageChange(page + 1)}
              disabled={page >= pageCount}
              aria-label="Go to next page"
            >
              <ChevronRightIcon />
            </button>
          </li>
        </ul>
      </nav>
    );
  },
);

Pagination.displayName = 'Pagination';

export type { PaginationProps, PaginationItem } from './Pagination.types';
