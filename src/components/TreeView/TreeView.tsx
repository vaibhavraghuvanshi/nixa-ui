import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type KeyboardEvent,
} from 'react';
import { useControllableState } from '../../hooks/useControllableState';
import { EMPTY } from '../../internal/empty';
import { ChevronRightIcon } from '../../internal/icons';
import { moveFocus, typeahead } from '../../internal/rovingFocus';
import { cn } from '../../utils/cn';
import { composeHandlers } from '../../utils/compose';
import type { TreeNodeData, TreeNodeProps, TreeViewProps } from './TreeView.types';
import styles from './TreeView.module.css';

function collectExpandableIds(nodes: TreeNodeData[]): string[] {
  const ids: string[] = [];
  const walk = (items: TreeNodeData[]) => {
    for (const node of items) {
      if (node.children?.length) {
        ids.push(node.id);
        walk(node.children);
      }
    }
  };
  walk(nodes);
  return ids;
}

const ITEM = '[role="treeitem"]';

/** The expanded ids as a set, so every node doesn't search the whole list. */
const ExpandedContext = createContext<Set<string> | null>(null);

export const TreeNode = ({
  node,
  level,
  expandedIds,
  selectedId,
  tabStopId,
  onToggle,
  onSelect,
}: TreeNodeProps) => {
  const labelId = useId();
  const hasChildren = Boolean(node.children?.length);
  const expanded = useContext(ExpandedContext);
  const isExpanded = expanded ? expanded.has(node.id) : expandedIds.includes(node.id);
  const isSelected = selectedId === node.id;

  return (
    <li
      className={styles.item}
      role="treeitem"
      aria-expanded={hasChildren ? isExpanded : undefined}
      aria-selected={isSelected}
      aria-labelledby={labelId}
      aria-level={level + 1}
      tabIndex={(tabStopId ?? selectedId) === node.id ? 0 : -1}
      data-id={node.id}
    >
      <div
        className={cn(styles.row, isSelected && styles.rowSelected)}
        style={{ paddingInlineStart: `calc(${level} * 1.25rem + var(--nixa-space-1))` }}
        onClick={() => onSelect(node.id)}
      >
        {hasChildren ? (
          <button
            type="button"
            className={styles.toggle}
            tabIndex={-1}
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
            onClick={(event) => {
              event.stopPropagation();
              onToggle(node.id);
            }}
          >
            <ChevronRightIcon
              size={14}
              className={cn(styles.toggleIcon, isExpanded && styles.toggleIconExpanded)}
            />
          </button>
        ) : (
          <span className={styles.togglePlaceholder} aria-hidden="true" />
        )}
        {node.icon && (
          <span className={styles.icon} aria-hidden="true">
            {node.icon}
          </span>
        )}
        <span id={labelId} className={styles.label}>
          {node.label}
        </span>
      </div>
      {hasChildren && isExpanded && (
        <ul className={styles.list} role="group">
          {node.children!.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              expandedIds={expandedIds}
              selectedId={selectedId}
              tabStopId={tabStopId}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

TreeNode.displayName = 'TreeNode';

/** Is the node on screen, meaning every ancestor is expanded? */
function isVisible(nodes: TreeNodeData[], id: string, expanded: Set<string>): boolean {
  return nodes.some(
    (node) =>
      node.id === id || (expanded.has(node.id) && isVisible(node.children ?? EMPTY, id, expanded)),
  );
}

export const TreeView = forwardRef<HTMLDivElement, TreeViewProps>(
  (
    {
      nodes: nodesProp,
      expandedIds: expandedIdsProp,
      defaultExpandedIds = [],
      onExpandedChange,
      selectedId: selectedIdProp,
      defaultSelectedId,
      onSelect,
      onKeyDown,
      onFocus,
      className,
      ...rest
    },
    ref,
  ) => {
    const nodes = nodesProp ?? EMPTY;
    const [expandedValue, setExpandedIds] = useControllableState({
      value: expandedIdsProp,
      defaultValue: defaultExpandedIds,
      onChange: onExpandedChange,
    });
    const expandedIds = expandedValue ?? EMPTY;
    const expandedSet = useMemo(() => new Set(expandedIds), [expandedIds]);
    const [selectedId, setSelectedId] = useControllableState<string | undefined>({
      value: selectedIdProp,
      defaultValue: defaultSelectedId,
      onChange: (id) => id !== undefined && onSelect?.(id),
    });
    const [focusedId, setFocusedId] = useState<string>();

    const toggleNode = useCallback(
      (id: string) =>
        setExpandedIds(
          expandedIds.includes(id)
            ? expandedIds.filter((item) => item !== id)
            : [...expandedIds, id],
        ),
      [expandedIds, setExpandedIds],
    );

    // The tree is one tab stop: the last focused item, else the selection, else the first
    const tabStopId =
      [focusedId, selectedId].find((id) => id && isVisible(nodes, id, expandedSet)) ?? nodes[0]?.id;

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      const item = (event.target as HTMLElement).closest<HTMLElement>(ITEM);
      const id = item?.dataset.id;
      if (!item || !id) return;
      const expanded = item.getAttribute('aria-expanded');

      switch (event.key) {
        case 'Enter':
        case ' ':
          event.preventDefault();
          setSelectedId(id);
          return;
        case 'ArrowRight':
          event.preventDefault();
          if (expanded === 'false') toggleNode(id);
          else if (expanded) item.querySelector<HTMLElement>(ITEM)?.focus();
          return;
        case 'ArrowLeft':
          event.preventDefault();
          if (expanded === 'true') toggleNode(id);
          else item.parentElement?.closest<HTMLElement>(ITEM)?.focus();
          return;
        case '*':
          event.preventDefault();
          setExpandedIds([...new Set([...expandedIds, ...collectExpandableIds(nodes)])]);
          return;
      }
      if (moveFocus(event, event.currentTarget, { selector: ITEM, loop: false })) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      typeahead(event, event.currentTarget, ITEM);
    };

    return (
      <ExpandedContext.Provider value={expandedSet}>
        <div
          ref={ref}
          role="tree"
          className={cn(styles.tree, className)}
          onKeyDown={composeHandlers(onKeyDown, handleKeyDown)}
          onFocus={composeHandlers(onFocus, (event) =>
            setFocusedId((event.target as HTMLElement).closest<HTMLElement>(ITEM)?.dataset.id),
          )}
          {...rest}
        >
          <ul className={styles.list} role="presentation">
            {nodes.map((node) => (
              <TreeNode
                key={node.id}
                node={node}
                level={0}
                expandedIds={expandedIds}
                selectedId={selectedId}
                tabStopId={tabStopId}
                onToggle={toggleNode}
                onSelect={setSelectedId}
              />
            ))}
          </ul>
        </div>
      </ExpandedContext.Provider>
    );
  },
);

TreeView.displayName = 'TreeView';

export type { TreeViewProps, TreeNodeProps, TreeNodeData } from './TreeView.types';
