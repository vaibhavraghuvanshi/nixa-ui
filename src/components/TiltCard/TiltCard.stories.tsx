import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { Heading } from '../Heading';
import { Text } from '../Text';
import { TiltCard, TiltCardLayer } from './TiltCard';

const meta: Meta<typeof TiltCard> = {
  title: 'Components/Marketing/TiltCard',
  component: TiltCard,
  tags: ['autodocs'],
  args: { maxTilt: 10, glare: true },
};

export default meta;
type Story = StoryObj<typeof TiltCard>;

export const Playground: Story = {
  render: (args) => (
    <TiltCard {...args} style={{ width: '20rem' }}>
      <TiltCardLayer depth={20}>
        <Badge variant="success">In season</Badge>
      </TiltCardLayer>
      <TiltCardLayer depth={45}>
        <Heading as="h3" size="lg" style={{ marginTop: '0.75rem' }}>
          Plum and almond tart
        </Heading>
      </TiltCardLayer>
      <Text style={{ margin: '0.25rem 0 1rem' }}>Serves eight. Order two days ahead.</Text>
      <TiltCardLayer depth={30}>
        <Button size="sm">Add to order</Button>
      </TiltCardLayer>
    </TiltCard>
  ),
};

export const WithoutGlare: Story = {
  render: () => (
    <TiltCard glare={false} maxTilt={5} style={{ width: '18rem' }}>
      <Heading as="h3" size="md">
        Gift card
      </Heading>
      <Text>Good for anything in the shop.</Text>
    </TiltCard>
  ),
};
