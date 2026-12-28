import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardHeader, CardBody, CardFooter } from './Card';
import { Badge } from '../Badge';
import { Button } from '../Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Display/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['outlined', 'elevated', 'filled', 'glass'] },
    radius: { control: 'select', options: [undefined, 'none', 'sm', 'md', 'lg', 'xl', '2xl'] },
    hoverable: { control: 'boolean' },
    border: { control: 'boolean' },
    shadow: { control: 'select', options: [false, 'sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))',
  gap: '1rem',
  width: '100%',
  maxWidth: '52rem',
};

export const Playground: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: '24rem' }}>
      <CardHeader>Deployment protection</CardHeader>
      <CardBody>
        Require approval before a production deployment is promoted to your primary domain.
      </CardBody>
      <CardFooter divided align="end">
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
        <Button size="sm">Save</Button>
      </CardFooter>
    </Card>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={grid}>
      <Card variant="outlined" padding={5}>
        <strong>Outlined</strong>
        <p style={{ margin: '0.5rem 0 0', color: 'var(--nixa-color-text-muted)' }}>
          Hairline border on the base surface.
        </p>
      </Card>
      <Card variant="elevated" padding={5}>
        <strong>Elevated</strong>
        <p style={{ margin: '0.5rem 0 0', color: 'var(--nixa-color-text-muted)' }}>
          Raised surface with a soft shadow.
        </p>
      </Card>
      <Card variant="filled" padding={5}>
        <strong>Filled</strong>
        <p style={{ margin: '0.5rem 0 0', color: 'var(--nixa-color-text-muted)' }}>
          Muted surface, no border.
        </p>
      </Card>
      <Card variant="glass" padding={5}>
        <strong>Glass</strong>
        <p style={{ margin: '0.5rem 0 0', color: 'var(--nixa-color-text-muted)' }}>
          Translucent with a backdrop blur.
        </p>
      </Card>
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const Hoverable: Story = {
  render: () => (
    <div style={grid}>
      {['Analytics', 'Storage', 'Edge Functions'].map((title) => (
        <Card key={title} variant="outlined" hoverable padding={5} tabIndex={0}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <strong>{title}</strong>
            <Badge size="sm" variant="success">
              Active
            </Badge>
          </div>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--nixa-color-text-muted)' }}>
            Lifts on hover and exposes a focus ring for keyboard users.
          </p>
        </Card>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};

export const Sections: Story = {
  render: () => (
    <Card variant="elevated" style={{ maxWidth: '26rem' }}>
      <CardHeader divided>Invoice #1024</CardHeader>
      <CardBody>
        Billed monthly on the 1st. Your next charge is scheduled for August 1, 2026.
      </CardBody>
      <CardFooter divided align="between">
        <Badge variant="warning">Pending</Badge>
        <Button size="sm" variant="outline">
          View invoice
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Radius: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
      {(['none', 'sm', 'md', 'lg', 'xl', '2xl'] as const).map((radius) => (
        <Card key={radius} radius={radius} padding={4} style={{ minWidth: '7rem' }}>
          {radius}
        </Card>
      ))}
    </div>
  ),
  parameters: { layout: 'padded' },
};
