import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { WavesBackground } from './WavesBackground';

const meta: Meta<typeof WavesBackground> = {
  title: 'Components/Marketing/WavesBackground',
  component: WavesBackground,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof WavesBackground>;

export const Playground: Story = {
  render: (args) => (
    <WavesBackground {...args} style={{ padding: '4rem 1.5rem 9rem', textAlign: 'center' }}>
      <Heading as="h2" size="3xl">
        Sea salt and nothing else
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Flour, water, salt and a day of patience.</Text>
    </WavesBackground>
  ),
};

/** Control it yourself when the page already has a pause button. */
export const PausedFromOutside: Story = {
  render: () => (
    <WavesBackground
      paused
      pauseButton={false}
      style={{ padding: '4rem 1.5rem 9rem', textAlign: 'center' }}
    >
      <Heading as="h2" size="3xl">
        Sea salt and nothing else
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>Flour, water, salt and a day of patience.</Text>
    </WavesBackground>
  ),
};
