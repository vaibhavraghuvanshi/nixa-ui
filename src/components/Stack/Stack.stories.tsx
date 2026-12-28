import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from './Stack';
import { Box } from '../Box';

const meta: Meta<typeof Stack> = {
  title: 'Components/Foundation/Stack',
  component: Stack,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Stack>;

export const Basic: Story = {
  args: {
    gap: 4,
    children: (
      <>
        <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
          First
        </Box>
        <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
          Second
        </Box>
        <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
          Third
        </Box>
      </>
    ),
  },
};

export const WithDividers: Story = {
  args: {
    dividers: true,
    children: (
      <>
        <Box p={3}>First</Box>
        <Box p={3}>Second</Box>
        <Box p={3}>Third</Box>
      </>
    ),
  },
};
