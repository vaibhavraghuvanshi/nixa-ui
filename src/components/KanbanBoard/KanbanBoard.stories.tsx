import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Badge } from '../Badge';
import { KanbanBoard } from './KanbanBoard';
import type { KanbanColumn } from './KanbanBoard.types';

const initialColumns: KanbanColumn[] = [
  {
    id: 'todo',
    title: 'To do',
    cards: [
      {
        id: 'c1',
        title: 'Design mockups',
        description: 'Wireframes for the new checkout',
        footer: <Badge variant="info">Design</Badge>,
      },
      { id: 'c2', title: 'Write docs' },
    ],
  },
  {
    id: 'doing',
    title: 'In progress',
    cards: [{ id: 'c3', title: 'Build Table component' }],
  },
  {
    id: 'done',
    title: 'Done',
    cards: [{ id: 'c4', title: 'Set up Storybook' }],
  },
];

const meta: Meta<typeof KanbanBoard> = {
  title: 'Components/Data/KanbanBoard',
  component: KanbanBoard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof KanbanBoard>;

export const Default: Story = {
  render: function DefaultStory() {
    const [columns, setColumns] = useState(initialColumns);

    const handleCardMove = (cardId: string, fromColumnId: string, toColumnId: string) => {
      setColumns((prev) => {
        const next = prev.map((col) => ({ ...col, cards: [...col.cards] }));
        const fromCol = next.find((col) => col.id === fromColumnId);
        const toCol = next.find((col) => col.id === toColumnId);
        if (!fromCol || !toCol) return prev;

        const cardIndex = fromCol.cards.findIndex((card) => card.id === cardId);
        if (cardIndex === -1) return prev;

        const [card] = fromCol.cards.splice(cardIndex, 1);
        toCol.cards.push(card);
        return next;
      });
    };

    return <KanbanBoard columns={columns} onCardMove={handleCardMove} />;
  },
};

/** Without `onCardMove` the cards stay put. */
export const ReadOnly: Story = {
  args: {
    columns: initialColumns,
  },
};
