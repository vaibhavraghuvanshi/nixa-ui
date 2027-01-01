import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Heading } from '../Heading';
import { FlipWords } from './FlipWords';

const meta: Meta<typeof FlipWords> = {
  title: 'Components/Marketing/FlipWords',
  component: FlipWords,
  tags: ['autodocs'],
  args: { words: ['breakfast', 'the whole office', 'Sunday lunch'] },
};

export default meta;
type Story = StoryObj<typeof FlipWords>;

export const Playground: Story = {
  render: (args) => (
    <Heading as="h2" size="2xl">
      Bread for <FlipWords {...args} />
    </Heading>
  ),
};

/** Bring your own button when the built-in one doesn't fit the design. */
export const YourOwnButton: Story = {
  render: function Example() {
    const [paused, setPaused] = useState(false);
    return (
      <div>
        <Heading as="h2" size="2xl">
          Bread for{' '}
          <FlipWords
            words={['breakfast', 'the whole office', 'Sunday lunch']}
            paused={paused}
            pauseButton={false}
          />
        </Heading>
        <Button
          variant="outline"
          size="sm"
          style={{ marginTop: '1rem' }}
          onClick={() => setPaused(!paused)}
        >
          {paused ? 'Play' : 'Pause'} the headline
        </Button>
      </div>
    );
  },
};
