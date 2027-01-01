import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { TextReveal } from './TextReveal';

const meta: Meta<typeof TextReveal> = {
  title: 'Components/Marketing/TextReveal',
  component: TextReveal,
  tags: ['autodocs'],
  argTypes: {
    by: { control: 'inline-radio', options: ['word', 'character'] },
    trigger: { control: 'inline-radio', options: ['view', 'load'] },
  },
  args: { text: 'Fresh bread, baked before you wake up.' },
};

export default meta;
type Story = StoryObj<typeof TextReveal>;

export const Playground: Story = {
  render: (args) => (
    <Heading as="h2" size="3xl">
      <TextReveal {...args} />
    </Heading>
  ),
};

/** Starts with the page, before any JavaScript. Use it for the first headline. */
export const TopOfThePage: Story = {
  render: () => (
    <div style={{ maxWidth: '30rem' }}>
      <Heading as="h2" size="3xl">
        <TextReveal trigger="load" text="Fresh bread, baked before you wake up." />
      </Heading>
      <Text style={{ marginTop: '0.75rem' }}>
        <TextReveal
          trigger="load"
          delay={500}
          stagger={20}
          text="Order by eight in the evening. We bake overnight and leave it at your door."
        />
      </Text>
    </div>
  ),
};

export const ByCharacter: Story = {
  render: () => (
    <Heading as="h2" size="3xl">
      <TextReveal by="character" text="Rye, oat and honey" />
    </Heading>
  ),
};
