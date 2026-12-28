import { createContext, forwardRef, useContext, useMemo, type ReactElement } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { Slot } from '../../internal/Slot';
import { ChevronLeftIcon } from '../../internal/icons';
import { safeHref } from '../../internal/url';
import { cn } from '../../utils/cn';
import { Tooltip } from '../Tooltip';
import type { SidebarGroupProps, SidebarItemProps, SidebarProps } from './Sidebar.types';
import styles from './Sidebar.module.css';

const SidebarContext = createContext({ collapsed: false });

export const Sidebar = forwardRef<HTMLElement, SidebarProps>(
  (
    {
      open: openProp,
      defaultOpen = true,
      onOpenChange,
      collapsible = false,
      width = '16rem',
      header,
      footer,
      navLabel = 'Sidebar',
      children,
      className,
      style,
      ...rest
    },
    ref,
  ) => {
    const [open, setOpen] = useControllableState({
      // `open` without a handler has always meant "starts open", so keep that working
      value: onOpenChange ? openProp : undefined,
      defaultValue: openProp ?? defaultOpen,
      onChange: onOpenChange,
    });
    const collapsed = collapsible && !open;
    const closed = !collapsible && !open;
    const context = useMemo(() => ({ collapsed }), [collapsed]);

    return (
      <SidebarContext.Provider value={context}>
        <aside
          ref={ref}
          className={cn(
            styles.sidebar,
            collapsed && styles.collapsed,
            closed && styles.closed,
            className,
          )}
          style={{ width: collapsed || closed ? undefined : width, ...style }}
          aria-hidden={closed || undefined}
          data-state={open ? 'open' : 'collapsed'}
          {...rest}
        >
          {(header || collapsible) && (
            <div className={styles.header}>
              {header && <div className={styles.headerContent}>{header}</div>}
              {collapsible && (
                <button
                  type="button"
                  className={styles.toggle}
                  onClick={() => setOpen(!open)}
                  aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
                  aria-expanded={open}
                >
                  <ChevronLeftIcon className={styles.toggleIcon} />
                </button>
              )}
            </div>
          )}
          <nav className={styles.nav} aria-label={navLabel}>
            {children}
          </nav>
          {footer && <div className={styles.footer}>{footer}</div>}
        </aside>
      </SidebarContext.Provider>
    );
  },
);

Sidebar.displayName = 'Sidebar';

/** A titled set of `SidebarItem`s. */
export const SidebarGroup = forwardRef<HTMLDivElement, SidebarGroupProps>(
  ({ label, className, children, ...rest }, ref) => (
    <div ref={ref} className={cn(styles.group, className)} {...rest}>
      {label && <div className={styles.groupLabel}>{label}</div>}
      {children}
    </div>
  ),
);

SidebarGroup.displayName = 'SidebarGroup';

export const SidebarItem = forwardRef<HTMLElement, SidebarItemProps>(
  (
    { icon, badge, active = false, asChild = false, href: hrefProp, className, children, ...rest },
    ref,
  ) => {
    const href = safeHref(hrefProp);
    const { collapsed } = useContext(SidebarContext);

    // With asChild, the child is the link and its text is the label
    const childElement = asChild
      ? (children as ReactElement<{ children?: React.ReactNode }>)
      : null;
    const label = childElement ? childElement.props.children : children;
    const content = (
      <>
        {icon && (
          <span className={styles.itemIcon} aria-hidden="true">
            {icon}
          </span>
        )}
        <span className={styles.itemLabel}>{label}</span>
        {badge && <span className={styles.itemBadge}>{badge}</span>}
      </>
    );
    const shared = {
      ref: ref as never,
      className: cn(styles.navItem, active && styles.navItemActive, className),
      'aria-current': active ? ('page' as const) : undefined,
      ...rest,
    };

    const item = childElement ? (
      <Slot {...shared}>
        <childElement.type {...childElement.props}>{content}</childElement.type>
      </Slot>
    ) : href !== undefined ? (
      <a href={href} {...shared}>
        {content}
      </a>
    ) : (
      <button type="button" {...shared}>
        {content}
      </button>
    );

    return (
      <Tooltip
        content={label}
        placement="right"
        disabled={!collapsed}
        className={styles.itemWrapper}
      >
        {item}
      </Tooltip>
    );
  },
);

SidebarItem.displayName = 'SidebarItem';

export type { SidebarProps, SidebarGroupProps, SidebarItemProps } from './Sidebar.types';
