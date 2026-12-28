import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { List, ListItem } from './List';
import { Avatar } from '../Avatar';

const meta: Meta<typeof List> = {
  title: 'Components/Data/List',
  component: List,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof List>;

export const Default: Story = {
  render: () => (
    <List variant="bordered" style={{ width: 'min(24rem, 90vw)' }}>
      <ListItem
        title="Inbox"
        description="12 unread messages"
        left={<Avatar name="Inbox" size="sm" />}
        right="12"
      />
      <ListItem
        title="Drafts"
        description="3 saved drafts"
        left={<Avatar name="Drafts" size="sm" />}
      />
      <ListItem title="Archive" description="No new items" />
    </List>
  ),
};

export const Ordered: Story = {
  args: {
    ordered: true,
    children: (
      <>
        <ListItem title="First step" description="Gather requirements" />
        <ListItem title="Second step" description="Design the solution" />
        <ListItem title="Third step" description="Ship to production" />
      </>
    ),
    style: { width: 'min(24rem, 90vw)' },
  },
};

export const Selectable: Story = {
  render: function SelectableStory() {
    const [selected, setSelected] = useState('inbox');

    return (
      <List variant="bordered" style={{ width: 'min(24rem, 90vw)' }}>
        <ListItem
          title="Inbox"
          selected={selected === 'inbox'}
          onClick={() => setSelected('inbox')}
        />
        <ListItem title="Sent" selected={selected === 'sent'} onClick={() => setSelected('sent')} />
        <ListItem
          title="Trash"
          selected={selected === 'trash'}
          onClick={() => setSelected('trash')}
        />
      </List>
    );
  },
};
