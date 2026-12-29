import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MailIcon } from '../../docs/icons';
import { CalendarIcon, MoonIcon, PlusIcon, SearchIcon } from '../../internal/icons';
import { Button } from '../Button';
import { Kbd } from '../Kbd';
import { CommandPalette } from './CommandPalette';

const meta: Meta<typeof CommandPalette> = {
  title: 'Components/Navigation/CommandPalette',
  component: CommandPalette,
  tags: ['autodocs'],
  // Acts on the whole page, so the docs show it in a frame
  parameters: { docs: { story: { inline: false, height: '28rem' } } },
};

export default meta;
type Story = StoryObj<typeof CommandPalette>;

const noop = () => {};
const items = [
  {
    id: 'inbox',
    group: 'Go to',
    label: 'Inbox',
    icon: <MailIcon />,
    shortcut: ['G', 'I'],
    onSelect: noop,
  },
  {
    id: 'calendar',
    group: 'Go to',
    label: 'Calendar',
    icon: <CalendarIcon />,
    shortcut: ['G', 'C'],
    onSelect: noop,
  },
  { id: 'search', group: 'Go to', label: 'Search', icon: <SearchIcon />, onSelect: noop },
  {
    id: 'theme',
    group: 'Actions',
    label: 'Switch to dark mode',
    icon: <MoonIcon />,
    keywords: ['theme', 'night'],
    onSelect: noop,
  },
  {
    id: 'invite',
    group: 'Actions',
    label: 'Invite a teammate',
    description: 'Needs an admin',
    icon: <PlusIcon />,
    disabled: true,
    onSelect: noop,
  },
];

export const Default: Story = {
  render: function DefaultStory() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outline" leftIcon={<SearchIcon />} onClick={() => setOpen(true)}>
          Search
        </Button>
        <CommandPalette
          items={items}
          open={open}
          onOpenChange={setOpen}
          // Storybook uses Ctrl+K itself
          hotkey="mod+j"
          footer={
            <>
              <span>
                <Kbd size="sm">Enter</Kbd> to run
              </span>
              <span>
                <Kbd size="sm">Esc</Kbd> to close
              </span>
            </>
          }
        />
      </>
    );
  },
};
