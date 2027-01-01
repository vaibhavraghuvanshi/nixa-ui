import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { LampBackground } from './LampBackground';

const meta: Meta<typeof LampBackground> = {
  title: 'Components/Marketing/LampBackground',
  component: LampBackground,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof LampBackground>;

/** Opens once, when it comes into view. */
export const Playground: Story = {
  render: (args) => (
    <LampBackground {...args} style={{ padding: '7rem 1.5rem 4rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        Open from seven
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>The light is on when the bread is ready.</Text>
    </LampBackground>
  ),
};
