import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { Spotlight } from './Spotlight';

const meta: Meta<typeof Spotlight> = {
  title: 'Components/Marketing/Spotlight',
  component: Spotlight,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof Spotlight>;

export const Playground: Story = {
  render: (args) => (
    <Spotlight {...args} style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        Made by hand, every night
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Move the mouse and the light follows.</Text>
    </Spotlight>
  ),
};

export const FixedLight: Story = {
  render: () => (
    <Spotlight followPointer={false} style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        Made by hand, every night
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>This light stays where it is.</Text>
    </Spotlight>
  ),
};
