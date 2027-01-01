import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { AuroraBackground } from './AuroraBackground';

const meta: Meta<typeof AuroraBackground> = {
  title: 'Components/Marketing/AuroraBackground',
  component: AuroraBackground,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof AuroraBackground>;

export const Playground: Story = {
  render: (args) => (
    <AuroraBackground {...args} style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        Good morning, Mill Lane
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Twelve kinds of bread, still warm.</Text>
    </AuroraBackground>
  ),
};
