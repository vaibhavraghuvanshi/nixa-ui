import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container } from './Container';
import { Box } from '../Box';

const meta: Meta<typeof Container> = {
  title: 'Components/Foundation/Container',
  component: Container,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Container>;

export const Medium: Story = {
  args: {
    size: 'md',
    children: (
      <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
        Centered container content
      </Box>
    ),
  },
};

export const FullWidth: Story = {
  args: {
    size: 'full',
    children: (
      <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
        Full width container
      </Box>
    ),
  },
};
