import type { ReactNode } from 'react';

export interface InfiniteScrollProps {
  /**
   * Fetch the next page. Called when the end of the list scrolls into view.
   * Return the promise and it won't be called again until that settles.
   */
  onLoadMore: () => void | Promise<unknown>;
  /** Whether there is another page. */
  hasMore: boolean;
  /** A page is on its way. Pauses `onLoadMore`. */
  loading?: boolean;
  /**
   * Set when a page fails to load. Stops the automatic calls, which would
   * otherwise repeat as fast as they fail, and offers a retry button.
   */
  error?: ReactNode;
  /** Label of the retry button. */
  retryLabel?: ReactNode;
  children?: ReactNode;
  /** Start loading this far before the end, e.g. `"200px"`. */
  rootMargin?: string;
  /** Replaces the default spinner row. */
  loader?: ReactNode;
  /** Shown after the last page. Pass `null` for nothing. */
  endMessage?: ReactNode;
  /** Label of the fallback button. */
  loadMoreLabel?: ReactNode;
  /** Extra classes for the outermost element. */
  className?: string;
}
