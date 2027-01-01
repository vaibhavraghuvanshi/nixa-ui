import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '../Link';
import { PinCard } from './PinCard';

const meta: Meta<typeof PinCard> = {
  title: 'Components/Marketing/PinCard',
  component: PinCard,
  tags: ['autodocs'],
  args: {
    label: '12 Mill Lane',
    title: 'The corner bakery',
    description: 'Open from seven, closed on Mondays.',
  },
  argTypes: { label: { control: 'text' }, title: { control: 'text' } },
};

export default meta;
type Story = StoryObj<typeof PinCard>;

function Map() {
  return (
    <svg viewBox="0 0 320 140" width="100%" aria-hidden="true" style={{ display: 'block' }}>
      <rect width="320" height="140" fill="var(--nixa-color-surface-subtle)" />
      <g stroke="var(--nixa-color-border-strong)" fill="none">
        <path d="M0 96 320 40" strokeWidth="14" />
        <path d="M90 0 140 140M232 0 216 140" strokeWidth="8" />
        <path d="M0 30 320 128" strokeWidth="4" />
      </g>
      <circle cx="160" cy="68" r="7" fill="var(--nixa-color-primary)" />
    </svg>
  );
}

export const Playground: Story = {
  render: (args) => (
    <div style={{ width: '20rem' }}>
      <PinCard {...args} media={<Map />} />
    </div>
  ),
  args: { headingLevel: 'h3' },
};

/** Put a link in the title and the whole card becomes clickable. Any router's link works. */
export const ClickableCard: Story = {
  render: () => (
    <div style={{ width: '20rem' }}>
      <PinCard
        label="Get directions"
        title={<Link href="#directions">The corner bakery</Link>}
        description="Open from seven, closed on Mondays."
        media={<Map />}
      />
    </div>
  ),
};
