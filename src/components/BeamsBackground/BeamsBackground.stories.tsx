import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { BeamsBackground } from './BeamsBackground';

const meta: Meta<typeof BeamsBackground> = {
  title: 'Components/Marketing/BeamsBackground',
  component: BeamsBackground,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof BeamsBackground>;

export const Playground: Story = {
  render: (args) => (
    <BeamsBackground {...args} style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        One route for every order
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>From our oven to forty doors before breakfast.</Text>
    </BeamsBackground>
  ),
};
