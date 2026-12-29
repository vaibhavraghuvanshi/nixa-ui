import type { HTMLAttributes, ReactNode } from 'react';

export type KanbanCard = {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  /** Row under the text: labels, assignee, due date. */
  footer?: ReactNode;
};

export type KanbanColumn = {
  id: string;
  title: ReactNode;
  cards: KanbanCard[];
};

export type KanbanBoardProps = HTMLAttributes<HTMLDivElement> & {
  /** Columns and the cards in them. */
  columns: KanbanColumn[];
  /** Called when a card lands in another column. Without it the board is read-only. */
  onCardMove?: (cardId: string, fromColumnId: string, toColumnId: string) => void;
  /** Replaces the inside of a card. */
  renderCard?: (card: KanbanCard, column: KanbanColumn) => ReactNode;
  /** Shown in a column without cards. */
  emptyMessage?: ReactNode;
  className?: string;
};
