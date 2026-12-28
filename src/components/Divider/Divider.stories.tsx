import type { Meta, StoryObj } from '@storybook/react-vite';
import { Divider } from './Divider';
import { Flex } from '../Flex';
import { Box } from '../Box';

const meta: Meta<typeof Divider> = {
  title: 'Components/Foundation/Divider',
  component: Divider,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Horizontal: Story = {
  args: {},
};

export const WithLabel: Story = {
  args: {
    label: 'or',
  },
};

export const Vertical: Story = {
  render: () => (
    <Flex align="stretch" style={{ minHeight: '4rem' }}>
      <Box p={3}>Left</Box>
      <Divider orientation="vertical" />
      <Box p={3}>Right</Box>
    </Flex>
  ),
};
