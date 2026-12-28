import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Link } from '../Link';
import { Navbar } from './Navbar';

const meta: Meta<typeof Navbar> = {
  title: 'Components/Navigation/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Navbar>;

export const Default: Story = {
  render: () => (
    <Navbar brand="Nixa UI" bordered sticky>
      <Link href="#">Home</Link>
      <Link href="#">Docs</Link>
      <Button size="sm">Sign in</Button>
    </Navbar>
  ),
};

export const BrandOnly: Story = {
  args: {
    brand: 'Nixa UI',
    bordered: true,
  },
};
