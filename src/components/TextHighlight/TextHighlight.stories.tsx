import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { TextHighlight } from './TextHighlight';

const meta: Meta<typeof TextHighlight> = {
  title: 'Components/Marketing/TextHighlight',
  component: TextHighlight,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['marker', 'underline'] },
    color: { control: 'select', options: ['primary', 'success', 'warning', 'danger', 'info'] },
  },
  args: { children: 'by seven' },
};

export default meta;
type Story = StoryObj<typeof TextHighlight>;

export const Playground: Story = {
  render: (args) => (
    <Heading as="h2" size="2xl">
      At your door <TextHighlight {...args} /> every morning
    </Heading>
  ),
};

export const Underline: Story = {
  render: () => (
    <Heading as="h2" size="2xl">
      At your door <TextHighlight variant="underline">by seven</TextHighlight> every morning
    </Heading>
  ),
};

/** A highlight that wraps is drawn on each line. */
export const InRunningText: Story = {
  render: () => (
    <Text style={{ maxWidth: '26rem' }}>
      We start the dough at six in the evening.{' '}
      <TextHighlight color="warning">
        It rests for ten hours, which is what makes the crust dark and the inside soft.
      </TextHighlight>{' '}
      Nothing else goes in but flour, water and salt.
    </Text>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
      {(['primary', 'success', 'warning', 'danger', 'info'] as const).map((color, index) => (
        <TextHighlight key={color} color={color} delay={index * 120}>
          {color}
        </TextHighlight>
      ))}
    </div>
  ),
};
