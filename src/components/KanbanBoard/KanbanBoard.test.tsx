import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { KanbanBoard } from './KanbanBoard';
import type { KanbanColumn } from './KanbanBoard.types';

const columns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To Do',
    cards: [{ id: 'c1', title: 'Task 1' }],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [],
  },
];

describe('KanbanBoard', () => {
  it('renders columns and cards', () => {
    render(<KanbanBoard columns={columns} />);
    expect(screen.getByText('To Do')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Drop cards here')).toBeInTheDocument();
  });

  it('calls onCardMove on drop', () => {
    const onCardMove = vi.fn();
    render(<KanbanBoard columns={columns} onCardMove={onCardMove} />);

    const card = screen.getByText('Task 1').closest('[draggable="true"]')!;
    const doneColumn = screen.getByText('Done').closest('div')!.parentElement!;

    fireEvent.dragStart(card, { dataTransfer: { effectAllowed: 'move', setData: vi.fn() } });
    fireEvent.dragOver(doneColumn, { dataTransfer: { dropEffect: 'move' } });
    fireEvent.drop(doneColumn, { preventDefault: vi.fn() });

    expect(onCardMove).toHaveBeenCalledWith('c1', 'todo', 'done');
  });

  it('forwards ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<KanbanBoard ref={ref} columns={columns} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
