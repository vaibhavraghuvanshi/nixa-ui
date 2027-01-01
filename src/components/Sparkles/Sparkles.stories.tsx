import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { Sparkles } from './Sparkles';

const meta: Meta<typeof Sparkles> = {
  title: 'Components/Marketing/Sparkles',
  component: Sparkles,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { count: 50, seed: 1 },
};

export default meta;
type Story = StoryObj<typeof Sparkles>;

export const Playground: Story = {
  render: (args) => (
    <Sparkles {...args} style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        Our winter stollen is back
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Until the end of January.</Text>
    </Sparkles>
  ),
};

export const YourOwnColor: Story = {
  render: () => (
    <Sparkles
      count={80}
      style={
        {
          '--nixa-sparkles-color': 'var(--nixa-color-warning)',
          padding: '5rem 1.5rem',
          textAlign: 'center',
        } as CSSProperties
      }
    >
      <Heading as="h2" size="3xl">
        Our winter stollen is back
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Until the end of January.</Text>
    </Sparkles>
  ),
};
