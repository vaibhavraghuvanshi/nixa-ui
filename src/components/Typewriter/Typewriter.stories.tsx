import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Typewriter } from './Typewriter';

const meta: Meta<typeof Typewriter> = {
  title: 'Components/Marketing/Typewriter',
  component: Typewriter,
  tags: ['autodocs'],
  args: { text: 'What would you like to bake?' },
  argTypes: { text: { control: 'text' } },
};

export default meta;
type Story = StoryObj<typeof Typewriter>;

export const Playground: Story = {
  render: (args) => (
    <Heading as="h2" size="2xl">
      <Typewriter {...args} />
    </Heading>
  ),
};

/** Each text is deleted before the next. The last one stays. */
export const SeveralTexts: Story = {
  render: () => (
    <Heading as="h2" size="2xl">
      Order <Typewriter text={['two loaves', 'a dozen rolls', 'a birthday cake']} />
    </Heading>
  ),
};

/** Goes on until someone presses pause. */
export const Loop: Story = {
  render: () => (
    <Heading as="h2" size="2xl">
      Order <Typewriter loop text={['two loaves', 'a dozen rolls', 'a birthday cake']} />
    </Heading>
  ),
};
