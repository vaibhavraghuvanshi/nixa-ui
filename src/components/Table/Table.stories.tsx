import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  DataTable,
} from './Table';
import type { DataTableColumn } from './Table.types';
import { Badge } from '../Badge';
import { Stack } from '../Stack';

const meta: Meta<typeof Table> = {
  title: 'Components/Data/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Compound: Story = {
  render: () => (
    <Table striped hoverable>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV-001</TableCell>
          <TableCell>Paid</TableCell>
          <TableCell>$250.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>INV-002</TableCell>
          <TableCell>Pending</TableCell>
          <TableCell>$120.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>INV-003</TableCell>
          <TableCell>Paid</TableCell>
          <TableCell>$890.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const StickyHeader: Story = {
  render: () => (
    <Table stickyHeader maxHeight={200} hoverable>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 12 }, (_, i) => (
          <TableRow key={i}>
            <TableCell>User {i + 1}</TableCell>
            <TableCell>Member</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

interface Member {
  id: string;
  name: string;
  role: string;
  status: 'Active' | 'Invited';
  seats: number;
}

const members: Member[] = [
  { id: '1', name: 'Amara Osei', role: 'Admin', status: 'Active', seats: 12 },
  { id: '2', name: 'Jonas Weber', role: 'Editor', status: 'Active', seats: 3 },
  { id: '3', name: 'Priya Nair', role: 'Viewer', status: 'Invited', seats: 1 },
  { id: '4', name: 'Lucía Fernández', role: 'Editor', status: 'Active', seats: 8 },
];

const columns: DataTableColumn<Member>[] = [
  { key: 'name', header: 'Name' },
  { key: 'role', header: 'Role' },
  {
    key: 'status',
    header: 'Status',
    render: ({ status }) => (
      <Badge variant={status === 'Active' ? 'success' : 'warning'}>{status}</Badge>
    ),
  },
  { key: 'seats', header: 'Seats', align: 'end' },
];

/** Pass columns and data. Click a heading to sort. */
export const DataDriven: Story = {
  render: () => (
    <DataTable
      columns={columns}
      data={members}
      getRowId={(row) => row.id}
      sortable
      defaultSortKey="name"
      hoverable
    />
  ),
};

/** Selection follows the row, not its position, so it survives sorting. */
export const Selectable: Story = {
  render: function SelectableStory() {
    const [selected, setSelected] = useState<string[]>(['2']);
    return (
      <DataTable
        columns={columns}
        data={members}
        getRowId={(row) => row.id}
        sortable
        selectable
        selectedIds={selected}
        onSelectionChange={setSelected}
        caption={`${selected.length} of ${members.length} selected`}
      />
    );
  },
};

export const Loading: Story = {
  render: () => <DataTable columns={columns} data={[]} loading loadingRows={3} />,
};

export const Empty: Story = {
  render: () => <DataTable columns={columns} data={[]} emptyMessage="No members yet" />,
};

export const Sizes: Story = {
  render: () => (
    <Stack gap={6}>
      <DataTable size="sm" columns={columns} data={members.slice(0, 2)} />
      <DataTable size="lg" columns={columns} data={members.slice(0, 2)} />
    </Stack>
  ),
};
