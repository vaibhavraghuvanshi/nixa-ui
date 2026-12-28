import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { InfiniteScroll } from './InfiniteScroll';

const meta: Meta<typeof InfiniteScroll> = {
  title: 'Components/Utilities/InfiniteScroll',
  component: InfiniteScroll,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof InfiniteScroll>;

function InfiniteScrollDemo() {
  const [items, setItems] = useState(Array.from({ length: 10 }, (_, index) => `Item ${index + 1}`));
  const [loading, setLoading] = useState(false);
  const hasMore = items.length < 30;

  const onLoadMore = () => {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => {
      setItems((current) => [
        ...current,
        ...Array.from({ length: 5 }, (_, index) => `Item ${current.length + index + 1}`),
      ]);
      setLoading(false);
    }, 800);
  };

  return (
    <InfiniteScroll onLoadMore={onLoadMore} hasMore={hasMore} loading={loading}>
      <ul style={{ margin: 0, padding: '0 1rem' }}>
        {items.map((item) => (
          <li key={item} style={{ padding: '0.5rem 0' }}>
            {item}
          </li>
        ))}
      </ul>
    </InfiniteScroll>
  );
}

export const Default: Story = {
  render: () => <InfiniteScrollDemo />,
};
