import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Card } from '../Card';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { GradientBorder } from './GradientBorder';

const meta: Meta<typeof GradientBorder> = {
  title: 'Components/Marketing/GradientBorder',
  component: GradientBorder,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    animate: { control: 'inline-radio', options: ['hover', 'always', 'never'] },
    radius: { control: 'select', options: ['md', 'lg', 'xl', '2xl', 'full'] },
  },
  args: { animate: 'hover', glow: false },
};

export default meta;
type Story = StoryObj<typeof GradientBorder>;

/** Hover over the card, or tab to something in it. */
export const Playground: Story = {
  render: (args) => (
    <div style={{ maxWidth: '22rem' }}>
      <GradientBorder {...args}>
        <Card padding={5} border={false}>
          <Heading as="h3" size="lg">
            Weekly box
          </Heading>
          <Text style={{ marginTop: '0.5rem' }}>Four loaves, chosen by the baker.</Text>
        </Card>
      </GradientBorder>
    </div>
  ),
};

/** Set `inline`, and the `radius` of what is inside. */
export const AroundAButton: Story = {
  render: () => (
    <GradientBorder inline radius="md" glow>
      <Button>Start your order</Button>
    </GradientBorder>
  ),
};

/** Goes round without waiting for the mouse, so it comes with a pause button. */
export const Always: Story = {
  render: () => (
    <div style={{ maxWidth: '22rem' }}>
      <GradientBorder animate="always" glow>
        <Card padding={5} border={false}>
          <Heading as="h3" size="lg">
            Most popular
          </Heading>
          <Text style={{ marginTop: '0.5rem' }}>Two loaves and six rolls, every Friday.</Text>
        </Card>
      </GradientBorder>
    </div>
  ),
};
