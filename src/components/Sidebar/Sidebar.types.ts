import type { HTMLAttributes, ReactNode } from 'react';

export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Whether the sidebar is open. Pass `onOpenChange` too to control it. */
  open?: boolean;
  /** Initial state when uncontrolled. Defaults to true. */
  defaultOpen?: boolean;
  /** Called when open state should change. */
  onOpenChange?: (open: boolean) => void;
  /** Add a button that shrinks the sidebar to its icons. */
  collapsible?: boolean;
  /** Sidebar width when open (CSS value). */
  width?: string | number;
  /** Header content at the top of the sidebar. */
  header?: ReactNode;
  /** Footer content at the bottom of the sidebar. */
  footer?: ReactNode;
  /** Accessible name of the `<nav>`. */
  navLabel?: string;
  /** `SidebarGroup` and `SidebarItem` elements, or your own links. */
  children?: ReactNode;
}

export interface SidebarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Heading above the items. Hidden while collapsed. */
  label?: ReactNode;
}

export interface SidebarItemProps extends HTMLAttributes<HTMLElement> {
  /** Icon, which is all that shows while the sidebar is collapsed. */
  icon?: ReactNode;
  /** Count or status at the end of the row. */
  badge?: ReactNode;
  /** The current page. */
  active?: boolean;
  /** Renders a link. Without it the item is a button. */
  href?: string;
  /** Use the single child as the link, for client-side routers. */
  asChild?: boolean;
  children?: ReactNode;
}
