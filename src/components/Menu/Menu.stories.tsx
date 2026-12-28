import type { Meta, StoryObj } from '@storybook/react-vite';
import { Menu, MenuItem, MenuSeparator } from './Menu';

const meta: Meta<typeof Menu> = {
  title: 'Components/Navigation/Menu',
  component: Menu,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Menu>;

export const Default: Story = {
  render: () => (
    <Menu>
      <MenuItem selected>Dashboard</MenuItem>
      <MenuItem>Settings</MenuItem>
      <MenuSeparator />
      <MenuItem disabled>Disabled</MenuItem>
      <MenuItem href="#">Sign out</MenuItem>
    </Menu>
  ),
};
