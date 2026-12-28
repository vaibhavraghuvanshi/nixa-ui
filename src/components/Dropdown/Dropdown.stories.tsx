import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Dropdown } from './Dropdown';
import { CopyIcon, StarIcon } from '../../internal/icons';
import { MenuItem, MenuLabel, MenuSeparator } from '../Menu';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Navigation/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

export const Default: Story = {
  render: () => (
    <Dropdown trigger={<Button variant="outline">Actions</Button>}>
      <MenuItem icon={<CopyIcon />} shortcut="Ctrl+D">
        Duplicate
      </MenuItem>
      <MenuItem icon={<StarIcon />}>Add to favourites</MenuItem>
      <MenuItem disabled>Move to folder</MenuItem>
      <MenuSeparator />
      <MenuItem destructive>Delete</MenuItem>
    </Dropdown>
  ),
};

export const WithSections: Story = {
  render: () => (
    <Dropdown trigger={<Button variant="outline">Account</Button>}>
      <MenuLabel>Signed in as Amara</MenuLabel>
      <MenuItem href="#profile">Profile</MenuItem>
      <MenuItem href="#settings">Settings</MenuItem>
      <MenuSeparator />
      <MenuItem>Sign out</MenuItem>
    </Dropdown>
  ),
};

/** A render function receives the open state. */
export const Controlled: Story = {
  render: function ControlledStory() {
    const [open, setOpen] = useState(false);
    return (
      <Dropdown
        open={open}
        onOpenChange={setOpen}
        placement="bottom-end"
        trigger={({ open: isOpen }) => (
          <Button variant="outline">{isOpen ? 'Close' : 'Open'} menu</Button>
        )}
      >
        <MenuItem>Edit</MenuItem>
        <MenuItem>Share</MenuItem>
      </Dropdown>
    );
  },
};
