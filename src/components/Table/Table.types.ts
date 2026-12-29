import type {
  CSSProperties,
  HTMLAttributes,
  ReactNode,
  TdHTMLAttributes,
  ThHTMLAttributes,
} from 'react';

export type TableSize = 'sm' | 'md' | 'lg';

export type TableProps = HTMLAttributes<HTMLTableElement> & {
  /** Shade every other row. */
  striped?: boolean;
  /** Highlight the row under the pointer. */
  hoverable?: boolean;
  /** Row height. */
  size?: TableSize;
  /** Keep the header visible while the body scrolls. Needs `maxHeight`. */
  stickyHeader?: boolean;
  /** Scroll inside the table past this height. */
  maxHeight?: CSSProperties['maxHeight'];
  className?: string;
  children?: ReactNode;
};

export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement> & {
  className?: string;
  children?: ReactNode;
};

export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement> & {
  className?: string;
  children?: ReactNode;
};

export type TableRowProps = HTMLAttributes<HTMLTableRowElement> & {
  className?: string;
  children?: ReactNode;
};

export type TableHeadProps = ThHTMLAttributes<HTMLTableCellElement> & {
  className?: string;
  children?: ReactNode;
};

export type TableCellProps = TdHTMLAttributes<HTMLTableCellElement> & {
  className?: string;
  children?: ReactNode;
};

export type TableCaptionProps = HTMLAttributes<HTMLTableCaptionElement> & {
  className?: string;
  children?: ReactNode;
};

export type DataTableColumn<T extends object = Record<string, unknown>> = {
  /** Property to read from each row, and the column's id for sorting. */
  key: string;
  header: ReactNode;
  /** Custom cell. Without it the property is printed as text. */
  render?: (row: T, index: number) => ReactNode;
  /** Overrides the table's `sortable` for this column. */
  sortable?: boolean;
  /** Value to sort by, when it isn't the property itself. */
  sortValue?: (row: T) => string | number | Date | null | undefined;
  /** Align numbers to the end so their digits line up. */
  align?: 'start' | 'center' | 'end';
  width?: CSSProperties['width'];
};

export type SortDirection = 'asc' | 'desc';

export type DataTableProps<T extends object = Record<string, unknown>> = {
  /** Columns, in order. */
  columns: DataTableColumn<T>[];
  /** Rows to show. */
  data: T[];
  /** Stable id per row. Needed when rows are selected, added or removed. */
  getRowId?: (row: T, index: number) => string;
  /** Let every column sort. Override per column. */
  sortable?: boolean;
  /** Controlled sort column. */
  sortKey?: string;
  /** Controlled sort direction. */
  sortDirection?: SortDirection;
  /** Column sorted at first when uncontrolled. */
  defaultSortKey?: string;
  /** Sort direction at first when uncontrolled. */
  defaultSortDirection?: SortDirection;
  /** Called when a heading is used to sort. */
  onSort?: (key: string, direction: SortDirection) => void;
  /** Rows arrive sorted already, for example from a server. */
  manualSort?: boolean;
  /** Add a checkbox column. */
  selectable?: boolean;
  /** Controlled selection, by row id. */
  selectedIds?: string[];
  /** Rows selected at first when uncontrolled. */
  defaultSelectedIds?: string[];
  /** Called with the ids of every selected row. */
  onSelectionChange?: (ids: string[]) => void;
  /** Show placeholder rows. */
  loading?: boolean;
  /** Number of placeholder rows while loading. */
  loadingRows?: number;
  /** Describes the table, shown underneath. */
  caption?: ReactNode;
  /** Shade every other row. */
  striped?: boolean;
  /** Highlight the row under the pointer. */
  hoverable?: boolean;
  /** Row height. */
  size?: TableSize;
  /** Keep the headings in view while scrolling. */
  stickyHeader?: boolean;
  /** Scroll inside the table past this height. */
  maxHeight?: CSSProperties['maxHeight'];
  /** Extra classes for the outermost element. */
  className?: string;
  /** Shown when there are no rows. */
  emptyMessage?: ReactNode;
};
