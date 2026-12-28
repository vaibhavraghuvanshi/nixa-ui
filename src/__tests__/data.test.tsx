import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Box,
  Calendar,
  Card,
  DataTable,
  KanbanBoard,
  Stack,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Text,
  TreeView,
} from '../index';

interface Row {
  id: string;
  name: string;
  size: number | null;
}

const rows: Row[] = [
  { id: 'b', name: 'item 10', size: 2 },
  { id: 'a', name: 'item 9', size: null },
  { id: 'c', name: 'Item 1', size: 5 },
];
const columns = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'size', header: 'Size', sortable: true },
];
const firstColumn = () =>
  screen
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[0].textContent);

describe('DataTable', () => {
  it('sorts from the keyboard, naturally, with empty values last both ways', async () => {
    const user = userEvent.setup();
    render(<DataTable columns={columns} data={rows} getRowId={(row) => row.id} />);
    await user.tab();
    await user.keyboard('{Enter}');
    expect(firstColumn()).toEqual(['Item 1', 'item 9', 'item 10']);
    const size = screen.getByRole('button', { name: 'Size' });
    await user.click(size);
    expect(firstColumn()).toEqual(['item 10', 'Item 1', 'item 9']);
    await user.click(size);
    expect(firstColumn()).toEqual(['Item 1', 'item 10', 'item 9']);
    expect(screen.getByRole('columnheader', { name: 'Size' })).toHaveAttribute(
      'aria-sort',
      'descending',
    );
  });

  it('keeps the selection on the same rows after sorting', async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    render(
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.id}
        selectable
        onSelectionChange={onSelectionChange}
      />,
    );
    await user.click(screen.getByRole('checkbox', { name: 'Select row 1' }));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['b']);
    await user.click(screen.getByRole('button', { name: 'Name' }));
    expect(screen.getByRole('checkbox', { name: 'Select row 3' })).toBeChecked();
    await user.click(screen.getByRole('checkbox', { name: 'Select all rows' }));
    expect(onSelectionChange.mock.lastCall![0].sort()).toEqual(['a', 'b', 'c']);
  });
});

describe('TreeView', () => {
  const nodes = [
    { id: 'src', label: 'src', children: [{ id: 'app', label: 'app.tsx' }] },
    { id: 'readme', label: 'README' },
  ];

  it('is one tab stop with arrow-key navigation', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<TreeView aria-label="Files" nodes={nodes} onSelect={onSelect} />);
    await user.tab();
    const src = screen.getByRole('treeitem', { name: 'src' });
    expect(src).toHaveFocus();
    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(screen.getByRole('treeitem', { name: 'app.tsx' })).toHaveFocus();
    await user.keyboard('{Enter}');
    // Only the focused item, not its ancestors
    expect(onSelect.mock.calls).toEqual([['app']]);
    await user.keyboard('{ArrowLeft}');
    expect(src).toHaveFocus();
    await user.keyboard('{End}');
    expect(screen.getByRole('treeitem', { name: 'README' })).toHaveFocus();
  });
});

describe('Calendar', () => {
  it('moves by day, week and month from the keyboard', async () => {
    const user = userEvent.setup();
    render(<Calendar defaultValue={new Date(2026, 0, 31)} />);
    screen.getByRole('gridcell', { selected: true }).focus();
    await user.keyboard('{PageDown}');
    expect(screen.getByText('February 2026')).toBeInTheDocument();
    // January 31 has no February twin, so it lands on the last day
    expect(screen.getByRole('gridcell', { name: 'Saturday, February 28, 2026' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('gridcell', { name: 'Sunday, March 1, 2026' })).toHaveFocus();
  });

  it('refuses days out of range', () => {
    const onChange = vi.fn();
    render(
      <Calendar
        defaultMonth={new Date(2026, 6, 1)}
        minDate={new Date(2026, 6, 10, 15)}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole('gridcell', { name: /July 9, 2026/ }));
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('gridcell', { name: /July 10, 2026/ }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();
  });
});

describe('KanbanBoard', () => {
  it('moves a card with the keyboard', async () => {
    const user = userEvent.setup();
    const onCardMove = vi.fn();
    render(
      <KanbanBoard
        onCardMove={onCardMove}
        columns={[
          { id: 'todo', title: 'To do', cards: [{ id: 'c1', title: 'Ship it' }] },
          { id: 'done', title: 'Done', cards: [] },
        ]}
      />,
    );
    await user.tab();
    await user.keyboard(' {ArrowRight}');
    expect(screen.getByRole('status')).toHaveTextContent('Over Done.');
    await user.keyboard(' ');
    expect(onCardMove).toHaveBeenCalledWith('c1', 'todo', 'done');
  });
});

describe('Tabs', () => {
  const setup = (activation?: 'manual') =>
    render(
      <Tabs defaultValue="a" activation={activation}>
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b" disabled>
            B
          </TabsTrigger>
          <TabsTrigger value="c">C</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Panel A</TabsContent>
        <TabsContent value="c">Panel C</TabsContent>
      </Tabs>,
    );

  it('selects on arrow keys and skips disabled tabs', async () => {
    const user = userEvent.setup();
    setup();
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'C' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'C' })).toBeVisible();
  });

  it('waits for Enter when activation is manual', async () => {
    const user = userEvent.setup();
    setup('manual');
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'A' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{Enter}');
    expect(screen.getByRole('tab', { name: 'C' })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('Accordion', () => {
  it('keeps toggling when the consumer adds onClick', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Accordion>
        <AccordionItem value="a">
          <AccordionTrigger onClick={onClick}>Shipping</AccordionTrigger>
          <AccordionContent>Two days</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    const trigger = screen.getByRole('button', { name: 'Shipping' });
    await user.click(trigger);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'Shipping' })).toHaveTextContent('Two days');
  });
});

describe('layout', () => {
  it('leaves a style alone when the matching prop is unset', () => {
    render(<Box data-testid="box" p={4} style={{ width: 100, color: 'red' }} />);
    expect(screen.getByTestId('box')).toHaveStyle({ width: '100px', color: 'rgb(255, 0, 0)' });
  });

  it('types polymorphic props by element', () => {
    render(
      <>
        <Stack as="a" href="/home" gap={2}>
          Home
        </Stack>
        {/* @ts-expect-error a div has no href */}
        <Stack href="/home" />
        {/* @ts-expect-error misspelled props are errors */}
        <Text colour="muted" />
      </>,
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/home');
  });

  it('renders a card as its child with asChild', () => {
    render(
      <Card asChild>
        <a href="/plan">Plan</a>
      </Card>,
    );
    expect(screen.getByRole('link', { name: 'Plan' })).toHaveClass(/card/);
  });
});
