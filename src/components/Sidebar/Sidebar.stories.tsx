import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomeIcon, MailIcon, SettingsIcon, UserIcon } from '../../docs/icons';
import { CalendarIcon } from '../../internal/icons';
import { Badge } from '../Badge';
import { Sidebar, SidebarGroup, SidebarItem } from './Sidebar';

const meta: Meta<typeof Sidebar> = {
  title: 'Components/Navigation/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', height: '24rem' }}>
        <Story />
        <div style={{ flex: 1, padding: '1.5rem' }}>Page content</div>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

const items = (
  <>
    <SidebarGroup label="Workspace">
      <SidebarItem href="#home" icon={<HomeIcon />} active>
        Home
      </SidebarItem>
      <SidebarItem href="#inbox" icon={<MailIcon />} badge={<Badge size="sm">4</Badge>}>
        Inbox
      </SidebarItem>
      <SidebarItem href="#calendar" icon={<CalendarIcon />}>
        Calendar
      </SidebarItem>
    </SidebarGroup>
    <SidebarGroup label="Account">
      <SidebarItem href="#profile" icon={<UserIcon />}>
        Profile
      </SidebarItem>
      <SidebarItem href="#settings" icon={<SettingsIcon />}>
        Settings
      </SidebarItem>
    </SidebarGroup>
  </>
);

export const Default: Story = {
  render: () => (
    <Sidebar header="Acme" footer="Signed in as Amara">
      {items}
    </Sidebar>
  ),
};

/** Shrinks to icons. Labels stay available to screen readers. */
export const Collapsible: Story = {
  render: () => (
    <Sidebar collapsible header="Acme">
      {items}
    </Sidebar>
  ),
};

export const Collapsed: Story = {
  render: () => (
    <Sidebar collapsible defaultOpen={false} header="Acme">
      {items}
    </Sidebar>
  ),
};
