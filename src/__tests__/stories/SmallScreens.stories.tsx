import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Default as KanbanDefault } from '../../components/KanbanBoard/KanbanBoard.stories';
import { Default as NavbarDefault } from '../../components/Navbar/Navbar.stories';
import { StickyHeader as TableStickyHeader } from '../../components/Table/Table.stories';
import { Dashboard as DashboardPattern } from '../../docs/patterns/Dashboard.stories';
import { DataStates as DataStatesPattern } from '../../docs/patterns/DataStates.stories';
import { Settings as SettingsPattern } from '../../docs/patterns/Settings.stories';
import { SignIn as SignInPattern } from '../../docs/patterns/SignIn.stories';

/** On a small phone the page itself never scrolls sideways; wide content scrolls inside. */
const meta: Meta = {
  title: 'Tests/Small screens',
  tags: ['!autodocs', 'behaviour'],
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile1' } },
  play: async () => {
    await expect(window.innerWidth).toBeLessThan(400);
    const { scrollWidth, clientWidth } = document.documentElement;
    await expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  },
};

export default meta;
type Story = StoryObj;

/** The story's own render function, whatever props it is typed for. */
const renderOf = (story: { render?: unknown }) => story.render as NonNullable<Story['render']>;

export const Navbar: Story = { render: renderOf(NavbarDefault) };
export const Table: Story = { render: renderOf(TableStickyHeader) };
export const Kanban: Story = { render: renderOf(KanbanDefault) };
export const Dashboard: Story = { render: renderOf(DashboardPattern) };
export const DataStates: Story = { render: renderOf(DataStatesPattern) };
export const Settings: Story = { render: renderOf(SettingsPattern) };
export const SignIn: Story = { render: renderOf(SignInPattern) };
