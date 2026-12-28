import type { Meta, StoryObj } from '@storybook/react-vite';
import { Timeline, TimelineItem } from './Timeline';

const meta: Meta<typeof Timeline> = {
  title: 'Components/Display/Timeline',
  component: Timeline,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Timeline>;

export const WithItems: Story = {
  args: {
    items: [
      {
        title: 'Order placed',
        description: 'Your order has been received.',
        time: '9:00 AM',
        active: true,
      },
      {
        title: 'Processing',
        description: 'Warehouse is preparing your items.',
        time: '10:30 AM',
      },
      {
        title: 'Shipped',
        description: 'Package is on the way.',
        time: '2:15 PM',
      },
    ],
  },
};

export const WithChildren: Story = {
  render: () => (
    <Timeline>
      <TimelineItem title="Created" time="Mon" active />
      <TimelineItem title="In review" time="Tue" />
      <TimelineItem title="Approved" time="Wed" />
    </Timeline>
  ),
};
