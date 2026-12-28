import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Display/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'primary',
        'secondary',
        'success',
        'warning',
        'danger',
        'info',
        'neutral',
        'outline',
      ],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    tone: { control: 'inline-radio', options: ['soft', 'solid'] },
    pill: { control: 'boolean' },
    dot: { control: 'boolean' },
    leftIcon: { table: { disable: true } },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

const row = {
  display: 'flex',
  flexWrap: 'wrap' as const,
  alignItems: 'center',
  gap: '0.5rem',
};

export const Playground: Story = {
  args: { children: 'Stable', variant: 'primary' },
};

export const SoftTone: Story = {
  name: 'Tone: soft',
  render: () => (
    <div style={row}>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="neutral">Neutral</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const SolidTone: Story = {
  name: 'Tone: solid',
  render: () => (
    <div style={row}>
      <Badge tone="solid" variant="primary">
        Primary
      </Badge>
      <Badge tone="solid" variant="secondary">
        Secondary
      </Badge>
      <Badge tone="solid" variant="success">
        Success
      </Badge>
      <Badge tone="solid" variant="warning">
        Warning
      </Badge>
      <Badge tone="solid" variant="danger">
        Danger
      </Badge>
      <Badge tone="solid" variant="info">
        Info
      </Badge>
      <Badge tone="solid" variant="neutral">
        Neutral
      </Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={row}>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  ),
};

export const WithStatusDot: Story = {
  render: () => (
    <div style={row}>
      <Badge dot variant="success">
        Operational
      </Badge>
      <Badge dot variant="warning">
        Degraded
      </Badge>
      <Badge dot variant="danger">
        Outage
      </Badge>
      <Badge dot variant="neutral">
        Paused
      </Badge>
    </div>
  ),
};

export const Shapes: Story = {
  render: () => (
    <div style={row}>
      <Badge pill>Pill</Badge>
      <Badge pill={false}>Rounded</Badge>
    </div>
  ),
};
