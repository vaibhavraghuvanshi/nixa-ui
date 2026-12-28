import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from './Grid';
import { Box } from '../Box';

const meta: Meta<typeof Grid> = {
  title: 'Components/Foundation/Grid',
  component: Grid,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Grid>;

export const ThreeColumns: Story = {
  args: {
    columns: 3,
    gap: 4,
    children: (
      <>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          1
        </Box>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          2
        </Box>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          3
        </Box>
      </>
    ),
  },
};

export const TwoColumns: Story = {
  args: {
    columns: 2,
    gap: 3,
    children: (
      <>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          Left
        </Box>
        <Box p={4} bg="var(--nixa-color-surface-muted)" rounded>
          Right
        </Box>
      </>
    ),
  },
};
