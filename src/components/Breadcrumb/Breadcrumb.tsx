import { forwardRef, useState } from 'react';
import { ChevronRightIcon, MoreIcon } from '../../internal/icons';
import { safeHref } from '../../internal/url';
import { cn } from '../../utils/cn';
import type { BreadcrumbItem, BreadcrumbProps } from './Breadcrumb.types';
import styles from './Breadcrumb.module.css';

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items, separator, maxItems, renderLink, className, ...rest }, ref) => {
    const [expanded, setExpanded] = useState(false);
    const collapse = !expanded && maxItems !== undefined && items.length > Math.max(maxItems, 2);
    // Keep the root and the nearest ancestors: they are what people click
    const visible: Array<BreadcrumbItem | 'more'> = collapse
      ? [items[0], 'more', ...items.slice(items.length - Math.max(maxItems - 1, 1))]
      : items;

    const linkFor = (item: BreadcrumbItem) => {
      const props = { href: item.href!, className: styles.link, children: item.label };
      return renderLink ? renderLink(props) : <a {...props}>{item.label}</a>;
    };

    return (
      <nav ref={ref} aria-label="Breadcrumb" className={cn(styles.breadcrumb, className)} {...rest}>
        <ol className={styles.list}>
          {visible.map((item, index) => {
            const isLast = index === visible.length - 1;

            return (
              <li key={index} className={styles.item}>
                {index > 0 && (
                  <span className={styles.separator} aria-hidden="true">
                    {separator ?? <ChevronRightIcon size={14} />}
                  </span>
                )}
                {item === 'more' ? (
                  <button
                    type="button"
                    className={styles.more}
                    aria-label="Show all breadcrumbs"
                    onClick={() => setExpanded(true)}
                  >
                    <MoreIcon />
                  </button>
                ) : isLast || !safeHref(item.href) ? (
                  <span
                    className={isLast ? styles.current : undefined}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {item.label}
                  </span>
                ) : (
                  linkFor(item)
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  },
);

Breadcrumb.displayName = 'Breadcrumb';

export type { BreadcrumbProps, BreadcrumbItem } from './Breadcrumb.types';
