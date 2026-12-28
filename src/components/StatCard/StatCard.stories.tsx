import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '../Grid';
import { StatCard } from './StatCard';

const meta: Meta<typeof StatCard> = {
  title: 'Components/Display/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ minWidth: 240 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof StatCard>;

export const Default: Story = {
  args: {
    label: 'Revenue',
    value: '$48,200',
    change: '12.5%',
    trend: 'up',
    helpText: 'vs last month',
  },
};

/** Set `sentiment` when going up is bad news. */
export const UpIsBad: Story = {
  args: {
    label: 'Response time',
    value: '480 ms',
    change: '60 ms',
    trend: 'up',
    sentiment: 'negative',
    helpText: 'vs last week',
  },
};

export const Row: Story = {
  render: () => (
    <Grid minChildWidth="13rem" gap={4}>
      <StatCard label="Orders" value="1,204" change="8%" trend="up" helpText="vs last week" />
      <StatCard
        label="Refunds"
        value="18"
        change="3%"
        trend="down"
        sentiment="positive"
        helpText="vs last week"
      />
      <StatCard label="Average order" value="$42.10" change="No change" helpText="vs last week" />
    </Grid>
  ),
  parameters: { layout: 'padded' },
};

export const Loading: Story = { args: { label: 'Revenue', value: '', loading: true } };
