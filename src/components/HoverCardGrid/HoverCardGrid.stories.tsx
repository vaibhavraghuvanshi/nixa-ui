import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChartIcon, MailIcon, TableIcon } from '../../docs/icons';
import { Link } from '../Link';
import { HoverCardGrid, HoverCardItem } from './HoverCardGrid';

const meta: Meta<typeof HoverCardGrid> = {
  title: 'Components/Marketing/HoverCardGrid',
  component: HoverCardGrid,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof HoverCardGrid>;

/** Put a link in the title and the whole card becomes clickable. Any router's link works. */
export const Playground: Story = {
  render: (args) => (
    <HoverCardGrid {...args}>
      <HoverCardItem
        icon={<TableIcon />}
        title={<Link href="#orders">Orders</Link>}
        description="Pickups and deliveries, day by day."
      />
      <HoverCardItem
        icon={<ChartIcon />}
        title={<Link href="#sales">Sales</Link>}
        description="What sold, when, and what was left over."
      />
      <HoverCardItem
        icon={<MailIcon />}
        title={<Link href="#messages">Messages</Link>}
        description="Questions from customers in one place."
      />
    </HoverCardGrid>
  ),
};

export const WithoutLinks: Story = {
  render: () => (
    <HoverCardGrid minChildWidth="12rem" gap={3}>
      {['Rye', 'Oat', 'Spelt', 'Sourdough'].map((name) => (
        <HoverCardItem key={name} title={name} description="Baked every morning." />
      ))}
    </HoverCardGrid>
  ),
};
