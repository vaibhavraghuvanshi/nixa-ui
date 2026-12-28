import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Components/Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Pagination>;

function PaginationDemo() {
  const [page, setPage] = useState(1);

  return <Pagination page={page} pageCount={20} onPageChange={setPage} siblingCount={1} />;
}

export const Default: Story = {
  render: () => <PaginationDemo />,
};

export const FewPages: Story = {
  args: {
    page: 2,
    pageCount: 5,
    onPageChange: () => undefined,
  },
};
