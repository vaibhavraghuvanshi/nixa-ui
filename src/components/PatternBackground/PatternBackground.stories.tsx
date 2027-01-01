import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { PatternBackground } from './PatternBackground';

const meta: Meta<typeof PatternBackground> = {
  title: 'Components/Marketing/PatternBackground',
  component: PatternBackground,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    pattern: { control: 'inline-radio', options: ['dots', 'grid', 'lines'] },
    fade: { control: 'inline-radio', options: ['none', 'edges', 'bottom'] },
  },
  args: { pattern: 'dots', size: 24, fade: 'edges' },
};

export default meta;
type Story = StoryObj<typeof PatternBackground>;

export const Playground: Story = {
  render: (args) => (
    <PatternBackground {...args} style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        Find your nearest shop
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Six of them, all within a short walk.</Text>
    </PatternBackground>
  ),
};

export const Patterns: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gap: '1rem',
        gridTemplateColumns: 'repeat(auto-fit, minmax(11rem, 1fr))',
      }}
    >
      {(['dots', 'grid', 'lines'] as const).map((pattern) => (
        <PatternBackground
          key={pattern}
          pattern={pattern}
          fade="none"
          style={{
            padding: '4rem 1rem',
            textAlign: 'center',
            border: '1px solid var(--nixa-color-border)',
          }}
        >
          <Text
            as="span"
            style={{ background: 'var(--nixa-color-surface)', padding: '0.25rem 0.5rem' }}
          >
            {pattern}
          </Text>
        </PatternBackground>
      ))}
    </div>
  ),
};

export const FadeToBottom: Story = {
  render: () => (
    <PatternBackground
      pattern="grid"
      size={32}
      fade="bottom"
      style={{ padding: '5rem 1.5rem', textAlign: 'center' }}
    >
      <Heading as="h2" size="3xl">
        Find your nearest shop
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Six of them, all within a short walk.</Text>
    </PatternBackground>
  ),
};
