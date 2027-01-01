import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MailIcon, TableIcon } from '../../docs/icons';
import { Badge } from '../Badge';
import { Link } from '../Link';
import { ProgressBar } from '../ProgressBar';
import { BentoGrid, BentoItem } from './BentoGrid';

const meta: Meta<typeof BentoGrid> = {
  title: 'Components/Marketing/BentoGrid',
  component: BentoGrid,
  tags: ['autodocs'],
  argTypes: { columns: { control: 'inline-radio', options: [2, 3, 4] } },
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof BentoGrid>;

const bars: CSSProperties = {
  display: 'flex',
  alignItems: 'end',
  gap: '0.5rem',
  height: '100%',
  minHeight: '6rem',
  padding: '1.25rem 1.25rem 0',
  boxSizing: 'border-box',
};

function Week() {
  return (
    <div style={bars} aria-hidden="true">
      {[38, 52, 47, 70, 64, 100, 86].map((height, day) => (
        <span
          key={day}
          style={{
            flex: 1,
            height: `${height}%`,
            background: 'var(--nixa-color-primary)',
            opacity: height === 100 ? 1 : 0.35,
            borderRadius: 'var(--nixa-radius-sm)',
          }}
        />
      ))}
    </div>
  );
}

export const Playground: Story = {
  render: (args) => (
    <BentoGrid {...args}>
      <BentoItem
        colSpan={2}
        media={<Week />}
        title="Saturday is the busiest"
        description="See what sold each day, and bake the right amount next week."
      />
      <BentoItem
        icon={<TableIcon />}
        title="Orders by date"
        description="Every pickup and delivery in one calendar."
      />
      <BentoItem
        icon={<MailIcon />}
        title="Reminders"
        description="Customers hear from you the evening before."
      />
      <BentoItem
        colSpan={2}
        title="Flour for nine more days"
        description="Stock goes down as orders come in."
      >
        <ProgressBar value={62} label="Flour left" />
      </BentoItem>
    </BentoGrid>
  ),
};

/** Put a link in the title and the whole box becomes clickable. Any router's link works. */
export const ClickableBoxes: Story = {
  render: () => (
    <BentoGrid columns={2} rowHeight="9rem">
      <BentoItem
        title={<Link href="#orders">Orders</Link>}
        description="Twelve to pack before noon."
      />
      <BentoItem title={<Link href="#stock">Stock</Link>} description="Two things are running low.">
        <Badge variant="warning">Butter, yeast</Badge>
      </BentoItem>
    </BentoGrid>
  ),
};

export const TallBox: Story = {
  render: () => (
    <BentoGrid rowHeight="9rem">
      <BentoItem
        rowSpan={2}
        media={<Week />}
        title="This week"
        description="Up a fifth on last week."
      />
      <BentoItem title="48 loaves" description="Baked this morning." />
      <BentoItem title="3 drivers" description="On the road now." />
      <BentoItem colSpan={2} title="Next delivery at 07:40" description="Mill Lane, two boxes." />
    </BentoGrid>
  ),
};
