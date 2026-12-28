import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spacer } from './Spacer';
import { Flex } from '../Flex';
import { Box } from '../Box';

const meta: Meta<typeof Spacer> = {
  title: 'Components/Foundation/Spacer',
  component: Spacer,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Spacer>;

export const Fixed: Story = {
  render: () => (
    <Flex align="center">
      <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
        Left
      </Box>
      <Spacer size={8} />
      <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
        Right
      </Box>
    </Flex>
  ),
};

export const Grow: Story = {
  render: () => (
    <Flex align="center">
      <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
        Left
      </Box>
      <Spacer grow />
      <Box p={3} bg="var(--nixa-color-surface-muted)" rounded>
        Right
      </Box>
    </Flex>
  ),
};
