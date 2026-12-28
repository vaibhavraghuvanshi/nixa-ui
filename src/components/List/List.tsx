import { forwardRef, type Ref } from 'react';
import { safeHref } from '../../internal/url';
import { cn } from '../../utils/cn';
import type { ListItemProps, ListProps } from './List.types';
import styles from './List.module.css';

export const List = forwardRef<HTMLUListElement | HTMLOListElement, ListProps>(
  ({ ordered = false, variant = 'divided', className, children, ...rest }, ref) => {
    if (ordered) {
      return (
        <ol
          ref={ref as Ref<HTMLOListElement>}
          className={cn(styles.list, styles[variant], styles.ordered, className)}
          {...rest}
        >
          {children}
        </ol>
      );
    }

    return (
      <ul
        ref={ref as Ref<HTMLUListElement>}
        className={cn(styles.list, styles[variant], className)}
        {...rest}
      >
        {children}
      </ul>
    );
  },
);

List.displayName = 'List';

export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
  (
    {
      title,
      description,
      left,
      right,
      onClick,
      href: hrefProp,
      disabled = false,
      selected = false,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const href = safeHref(hrefProp);
    const content = (
      <>
        {left && <span className={styles.left}>{left}</span>}
        <span className={styles.content}>
          <span className={styles.title}>{title}</span>
          {description && <span className={styles.description}>{description}</span>}
        </span>
        {right && <span className={styles.right}>{right}</span>}
      </>
    );
    const rowClass = cn(styles.row, selected && styles.selected);

    return (
      <li ref={ref} className={cn(styles.item, className)} {...rest}>
        {href && !disabled ? (
          <a
            href={href}
            className={cn(rowClass, styles.interactive)}
            aria-current={selected ? 'page' : undefined}
            onClick={onClick}
          >
            {content}
          </a>
        ) : onClick ? (
          <button
            type="button"
            className={cn(rowClass, styles.interactive)}
            aria-current={selected || undefined}
            disabled={disabled}
            onClick={onClick}
          >
            {content}
          </button>
        ) : (
          <div className={rowClass}>{content}</div>
        )}
        {children && <div className={styles.extra}>{children}</div>}
      </li>
    );
  },
);

ListItem.displayName = 'ListItem';

export type { ListProps, ListItemProps } from './List.types';
