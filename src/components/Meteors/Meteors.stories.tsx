import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { Meteors } from './Meteors';

const meta: Meta<typeof Meteors> = {
  title: 'Components/Marketing/Meteors',
  component: Meteors,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { count: 14, seed: 1 },
};

export default meta;
type Story = StoryObj<typeof Meteors>;

export const Playground: Story = {
  render: (args) => (
    <Meteors {...args} style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        We bake while you sleep
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Order by eight for tomorrow morning.</Text>
    </Meteors>
  ),
};
