import { forwardRef, useMemo, useRef, useState } from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { EMPTY } from '../../internal/empty';
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from '../../internal/icons';
import { useScrollFocus } from '../../internal/useScrollFocus';
import { cn } from '../../utils/cn';
import { Checkbox } from '../Checkbox';
import { Skeleton } from '../Skeleton';
import type {
  DataTableProps,
  SortDirection,
  TableBodyProps,
  TableCaptionProps,
  TableCellProps,
  TableHeadProps,
  TableHeaderProps,
  TableProps,
  TableRowProps,
} from './Table.types';
import styles from './Table.module.css';

function getSizeClass(size: TableProps['size']): string | false {
  if (size === 'sm') return styles.sizeSm;
  if (size === 'lg') return styles.sizeLg;
  return false;
}

export const Table = forwardRef<HTMLTableElement, TableProps>(
  (
    {
      striped = false,
      hoverable = false,
      size = 'md',
      stickyHeader = false,
      maxHeight,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const scrollTabIndex = useScrollFocus(wrapperRef);

    return (
      <div
        ref={wrapperRef}
        className={styles.wrapper}
        style={maxHeight ? { maxHeight } : undefined}
        tabIndex={scrollTabIndex}
      >
        <table
          ref={ref}
          className={cn(
            styles.table,
            getSizeClass(size),
            striped && styles.striped,
            hoverable && styles.hoverable,
            stickyHeader && styles.stickyHeader,
            className,
          )}
          {...rest}
        >
          {children}
        </table>
      </div>
    );
  },
);

Table.displayName = 'Table';

export const TableHeader = forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  ({ className, children, ...rest }, ref) => (
    <thead ref={ref} className={className} {...rest}>
      {children}
    </thead>
  ),
);

TableHeader.displayName = 'TableHeader';

export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(
  ({ className, children, ...rest }, ref) => (
    <tbody ref={ref} className={className} {...rest}>
      {children}
    </tbody>
  ),
);

TableBody.displayName = 'TableBody';

export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ className, children, ...rest }, ref) => (
    <tr ref={ref} className={className} {...rest}>
      {children}
    </tr>
  ),
);

TableRow.displayName = 'TableRow';

export const TableHead = forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({ className, children, ...rest }, ref) => (
    <th ref={ref} className={cn(styles.head, className)} scope="col" {...rest}>
      {children}
    </th>
  ),
);

TableHead.displayName = 'TableHead';

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, children, ...rest }, ref) => (
    <td ref={ref} className={cn(styles.cell, className)} {...rest}>
      {children}
    </td>
  ),
);

TableCell.displayName = 'TableCell';

export const TableCaption = forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
  ({ className, children, ...rest }, ref) => (
    <caption ref={ref} className={cn(styles.caption, className)} {...rest}>
      {children}
    </caption>
  ),
);

TableCaption.displayName = 'TableCaption';

const readCell = (row: object, key: string) => (row as Record<string, unknown> | null)?.[key];

let collator: Intl.Collator | undefined;
/** `localeCompare` with options builds a collator on every call, which is slow for long lists. */
const compareText = (a: string, b: string) =>
  (collator ??= new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })).compare(a, b);

const isEmpty = (value: unknown) => value == null || Number.isNaN(value);

/** Empty values sort last in both directions; numbers inside text sort naturally. */
function compareValues(a: unknown, b: unknown, direction: SortDirection): number {
  if (isEmpty(a) || isEmpty(b)) return Number(isEmpty(a)) - Number(isEmpty(b));
  const order =
    typeof a === 'string' && typeof b === 'string'
      ? compareText(a, b)
      : a! < b!
        ? -1
        : a! > b!
          ? 1
          : 0;
  return direction === 'asc' ? order : -order;
}

export function DataTable<T extends object>({
  columns,
  data,
  getRowId,
  sortable = false,
  sortKey: controlledSortKey,
  sortDirection: controlledSortDirection,
  defaultSortKey,
  defaultSortDirection = 'asc',
  onSort,
  manualSort = false,
  selectable = false,
  selectedIds: selectedIdsProp,
  defaultSelectedIds = [],
  onSelectionChange,
  loading = false,
  loadingRows = 5,
  caption,
  striped = false,
  hoverable = true,
  size = 'md',
  stickyHeader = false,
  maxHeight,
  className,
  emptyMessage = 'No data',
}: DataTableProps<T>) {
  const [internalSort, setInternalSort] = useState({
    key: defaultSortKey,
    direction: defaultSortDirection,
  });
  const isSortControlled = controlledSortKey !== undefined;
  const sortKey = isSortControlled ? controlledSortKey : internalSort.key;
  const direction = isSortControlled ? (controlledSortDirection ?? 'asc') : internalSort.direction;

  const [selection, setSelectedIds] = useControllableState({
    value: selectedIdsProp,
    defaultValue: defaultSelectedIds,
    onChange: onSelectionChange,
  });

  const selectedIds = selection ?? EMPTY;

  const handleSort = (key: string) => {
    const next: SortDirection = sortKey === key && direction === 'asc' ? 'desc' : 'asc';
    if (!isSortControlled) setInternalSort({ key, direction: next });
    onSort?.(key, next);
  };

  // Ids come from the unsorted position, so rows keep identity when sorting
  const rows = useMemo(() => {
    const entries = (data ?? (EMPTY as T[])).map((row, index) => ({
      row,
      id: getRowId ? getRowId(row, index) : String(index),
    }));
    const column = columns.find((col) => col.key === sortKey);
    if (!sortKey || manualSort || !(column?.sortable ?? sortable)) return entries;
    const valueOf = (row: T) => column?.sortValue?.(row) ?? readCell(row, sortKey);
    // Read each value once, not once per comparison
    return entries
      .map((entry) => ({ entry, value: valueOf(entry.row) }))
      .sort((a, b) => compareValues(a.value, b.value, direction))
      .map(({ entry }) => entry);
  }, [data, getRowId, columns, sortKey, direction, sortable, manualSort]);

  const selected = new Set(selectedIds);
  const selectedCount = rows.filter(({ id }) => selected.has(id)).length;
  const allSelected = rows.length > 0 && selectedCount === rows.length;
  const columnCount = columns.length + (selectable ? 1 : 0);

  const toggleAll = () => {
    const visible = new Set(rows.map(({ id }) => id));
    const others = selectedIds.filter((id) => !visible.has(id));
    setSelectedIds(allSelected ? others : [...others, ...visible]);
  };

  const toggleRow = (id: string) =>
    setSelectedIds(
      selected.has(id) ? selectedIds.filter((item) => item !== id) : [...selectedIds, id],
    );

  return (
    <Table
      striped={striped}
      hoverable={hoverable}
      size={size}
      stickyHeader={stickyHeader}
      maxHeight={maxHeight}
      className={className}
      aria-busy={loading || undefined}
    >
      {caption && <TableCaption>{caption}</TableCaption>}
      <TableHeader>
        <TableRow>
          {selectable && (
            <TableHead className={styles.selectCell}>
              <Checkbox
                aria-label="Select all rows"
                checked={allSelected}
                indeterminate={selectedCount > 0 && !allSelected}
                onChange={toggleAll}
                disabled={loading || rows.length === 0}
              />
            </TableHead>
          )}
          {columns.map((column) => {
            const isActive = sortKey === column.key;
            const ariaSort = direction === 'asc' ? 'ascending' : 'descending';
            const canSort = column.sortable ?? sortable;

            return (
              <TableHead
                key={column.key}
                style={{ width: column.width }}
                data-align={column.align}
                aria-sort={canSort ? (isActive ? ariaSort : 'none') : undefined}
              >
                {canSort ? (
                  <button
                    type="button"
                    className={cn(styles.sortButton, isActive && styles.sortButtonActive)}
                    onClick={() => handleSort(column.key)}
                  >
                    {column.header}
                    {isActive ? (
                      direction === 'asc' ? (
                        <ArrowUpIcon size={14} />
                      ) : (
                        <ArrowDownIcon size={14} />
                      )
                    ) : (
                      <ChevronsUpDownIcon size={14} className={styles.sortHint} />
                    )}
                  </button>
                ) : (
                  column.header
                )}
              </TableHead>
            );
          })}
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading &&
          Array.from({ length: loadingRows }, (_, index) => (
            <TableRow key={index}>
              {Array.from({ length: columnCount }, (__, cell) => (
                <TableCell key={cell}>
                  <Skeleton width={`${85 - ((index + cell) % 3) * 20}%`} />
                </TableCell>
              ))}
            </TableRow>
          ))}
        {!loading && rows.length === 0 && (
          <TableRow className={styles.emptyRow}>
            <TableCell colSpan={columnCount} className={styles.empty}>
              {emptyMessage}
            </TableCell>
          </TableRow>
        )}
        {!loading &&
          rows.map(({ row, id }, rowIndex) => (
            <TableRow key={id} data-selected={(selectable && selected.has(id)) || undefined}>
              {selectable && (
                <TableCell className={styles.selectCell}>
                  <Checkbox
                    aria-label={`Select row ${rowIndex + 1}`}
                    checked={selected.has(id)}
                    onChange={() => toggleRow(id)}
                  />
                </TableCell>
              )}
              {columns.map((column) => (
                <TableCell key={column.key} data-align={column.align}>
                  {column.render
                    ? column.render(row, rowIndex)
                    : String(readCell(row, column.key) ?? '')}
                </TableCell>
              ))}
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
}

DataTable.displayName = 'DataTable';

export type {
  TableProps,
  TableHeaderProps,
  TableBodyProps,
  TableRowProps,
  TableHeadProps,
  TableCellProps,
  TableCaptionProps,
  TableSize,
  DataTableColumn,
  DataTableProps,
  SortDirection,
} from './Table.types';
