import { forwardRef, useEffect, useRef, useState } from 'react';
import { useEvent } from '../../internal/useEvent';
import { cn } from '../../utils/cn';
import { Spinner } from '../Spinner';
import type { InfiniteScrollProps } from './InfiniteScroll.types';
import styles from './InfiniteScroll.module.css';

export const InfiniteScroll = forwardRef<HTMLDivElement, InfiniteScrollProps>(
  (
    {
      onLoadMore,
      hasMore,
      loading = false,
      error,
      retryLabel = 'Try again',
      loader,
      endMessage = 'No more items',
      loadMoreLabel = 'Load more',
      children,
      rootMargin = '0px',
      className,
    },
    ref,
  ) => {
    const sentinelRef = useRef<HTMLDivElement | null>(null);

    const pending = useRef(false);
    // A rejected promise counts as an error even when `error` isn't passed
    const [rejected, setRejected] = useState(false);
    const failed = !loading && (rejected || Boolean(error));

    const loadMore = useEvent(() => {
      if (pending.current) return;
      setRejected(false);
      const result = onLoadMore();
      if (!(result instanceof Promise)) return;
      pending.current = true;
      // Settles the state only; the rejection still reaches the app's error reporting
      void result
        .catch((reason: unknown) => {
          setRejected(true);
          throw reason;
        })
        .finally(() => {
          pending.current = false;
        });
    });

    useEffect(() => {
      if (!hasMore || loading || failed || typeof IntersectionObserver === 'undefined') {
        return;
      }

      const sentinel = sentinelRef.current;
      if (!sentinel) {
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            loadMore();
          }
        },
        { rootMargin },
      );

      observer.observe(sentinel);

      return () => {
        observer.disconnect();
      };
    }, [hasMore, loading, failed, loadMore, rootMargin]);

    return (
      <div ref={ref} className={cn(styles.root, className)}>
        {children}
        {hasMore && <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />}
        {failed && error && <div role="alert">{error}</div>}
        {hasMore && !loading && (
          // For keyboards, screen readers, and lists too short to scroll
          <button type="button" className={styles.more} onClick={() => loadMore()}>
            {failed ? retryLabel : loadMoreLabel}
          </button>
        )}
        <div role="status">
          {loading &&
            (loader ?? (
              <div className={styles.loading}>
                <Spinner size="sm" color="secondary" aria-hidden="true" />
                Loading…
              </div>
            ))}
          {!hasMore && !loading && endMessage && <div className={styles.end}>{endMessage}</div>}
        </div>
      </div>
    );
  },
);

InfiniteScroll.displayName = 'InfiniteScroll';

export type { InfiniteScrollProps } from './InfiniteScroll.types';
