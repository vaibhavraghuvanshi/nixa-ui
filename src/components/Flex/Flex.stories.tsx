import type { Meta, StoryObj } from '@storybook/react-vite';
import { Flex } from './Flex';
import { Box } from '../Box';

const meta: Meta<typeof Flex> = {
  title: 'Components/Foundation/Flex',
  component: Flex,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Flex>;

export const Row: Story = {
  args: {
    gap: 4,
    children: (
      <>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          Item 1
        </Box>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          Item 2
        </Box>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          Item 3
        </Box>
      </>
    ),
  },
};

export const Column: Story = {
  args: {
    direction: 'column',
    gap: 3,
    children: (
      <>
        <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
          Item 1
        </Box>
        <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
          Item 2
        </Box>
      </>
    ),
  },
};

export const Centered: Story = {
  args: {
    align: 'center',
    justify: 'center',
    gap: 4,
    style: { minHeight: '8rem' },
    children: (
      <>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          Centered
        </Box>
      </>
    ),
  },
};
