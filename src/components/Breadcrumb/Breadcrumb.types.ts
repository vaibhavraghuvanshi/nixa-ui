import type { HTMLAttributes, ReactElement, ReactNode } from 'react';

export interface BreadcrumbItem {
  /** Display label for the breadcrumb segment. */
  label: ReactNode;
  /** Optional link URL. Omit on the current page item. */
  href?: string;
}

export interface BreadcrumbProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Ordered list of breadcrumb items. The last item is treated as the current page. */
  items: BreadcrumbItem[];
  /** Separator between items. Defaults to a chevron. */
  separator?: ReactNode;
  /** Fold the middle of longer trails behind a button. */
  maxItems?: number;
  /** Render links with your router: `(props) => <Link to={props.href} {...props} />`. */
  renderLink?: (props: { href: string; className: string; children: ReactNode }) => ReactElement;
}
