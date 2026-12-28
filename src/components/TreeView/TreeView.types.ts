import type { HTMLAttributes, ReactNode } from 'react';

export type TreeNodeData = {
  id: string;
  label: ReactNode;
  /** Icon before the label. */
  icon?: ReactNode;
  children?: TreeNodeData[];
};

export type TreeViewProps = Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> & {
  nodes: TreeNodeData[];
  expandedIds?: string[];
  defaultExpandedIds?: string[];
  onExpandedChange?: (expandedIds: string[]) => void;
  selectedId?: string;
  defaultSelectedId?: string;
  onSelect?: (id: string) => void;
  className?: string;
};

export type TreeNodeProps = {
  node: TreeNodeData;
  level: number;
  expandedIds: string[];
  selectedId?: string;
  /** The one item in the tab order. Defaults to the selected item. */
  tabStopId?: string;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
};
