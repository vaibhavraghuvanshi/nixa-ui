import type { HTMLAttributes, ReactNode } from 'react';

export type TreeNodeData = {
  id: string;
  label: ReactNode;
  /** Icon before the label. */
  icon?: ReactNode;
  children?: TreeNodeData[];
};

export type TreeViewProps = Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> & {
  /** Top-level items, each with its own children. */
  nodes: TreeNodeData[];
  /** Controlled ids of the open items. */
  expandedIds?: string[];
  /** Items open at first when uncontrolled. */
  defaultExpandedIds?: string[];
  /** Called with the ids of every open item. */
  onExpandedChange?: (expandedIds: string[]) => void;
  /** Controlled id of the selected item. */
  selectedId?: string;
  /** Item selected at first when uncontrolled. */
  defaultSelectedId?: string;
  /** Called with the id of the chosen item. */
  onSelect?: (id: string) => void;
  className?: string;
};

export type TreeNodeProps = {
  /** The item and its children. */
  node: TreeNodeData;
  /** Depth, starting at 0. */
  level: number;
  /** Ids of the open items. */
  expandedIds: string[];
  /** Id of the selected item. */
  selectedId?: string;
  /** The one item in the tab order. Defaults to the selected item. */
  tabStopId?: string;
  /** Called to open or close an item. */
  onToggle: (id: string) => void;
  /** Called to select an item. */
  onSelect: (id: string) => void;
};
